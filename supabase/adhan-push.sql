-- نور الإسلام — إشعارات الأذان (Web Push) على Supabase
-- يُشغَّل مرة واحدة في SQL Editor بمشروع Supabase الخاص بالموقع.
-- الصفحة تنادي rpc/adhan_subscribe بالحمولة {p:{endpoint,p256dh,auth,lat,lon,city,method,school,prayers,lead,tz}}
-- فالدالة هنا بنفس الاسم والتوقيع بالحرف. لا مفاتيح سرية في هذا الملف.

create table if not exists public.adhan_subscriptions (
  endpoint   text primary key,
  p256dh     text not null,
  auth       text not null,
  lat        double precision not null,
  lon        double precision not null,
  city       text,
  method     int  not null default 5,
  school     int  not null default 0,
  prayers    text[] not null default array['Fajr','Dhuhr','Asr','Maghrib','Isha'],
  lead       int  not null default 0,
  tz         text not null default 'Africa/Cairo',
  updated_at timestamptz not null default now()
);

-- منع إرسال نفس الحدث مرتين لنفس الجهاز
create table if not exists public.adhan_sent (
  endpoint text not null,
  event_id text not null,
  sent_at  timestamptz not null default now(),
  primary key (endpoint, event_id)
);

alter table public.adhan_subscriptions enable row level security;
alter table public.adhan_sent enable row level security;
-- لا سياسات قراءة/كتابة مباشرة للزوار: الوصول فقط عبر الدالة أدناه
-- وعبر service_role من دالة الإرسال (Edge Function).

create or replace function public.adhan_subscribe(p jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if coalesce(p->>'endpoint','') = '' or coalesce(p->>'p256dh','') = ''
     or coalesce(p->>'auth','') = '' then
    raise exception 'missing subscription keys';
  end if;
  insert into public.adhan_subscriptions
    (endpoint, p256dh, auth, lat, lon, city, method, school, prayers, lead, tz, updated_at)
  values (
    p->>'endpoint', p->>'p256dh', p->>'auth',
    (p->>'lat')::double precision, (p->>'lon')::double precision,
    p->>'city',
    coalesce((p->>'method')::int, 5),
    coalesce((p->>'school')::int, 0),
    coalesce(array(select jsonb_array_elements_text(p->'prayers')),
             array['Fajr','Dhuhr','Asr','Maghrib','Isha']),
    coalesce((p->>'lead')::int, 0),
    coalesce(p->>'tz', 'Africa/Cairo'),
    now()
  )
  on conflict (endpoint) do update set
    p256dh = excluded.p256dh, auth = excluded.auth,
    lat = excluded.lat, lon = excluded.lon, city = excluded.city,
    method = excluded.method, school = excluded.school,
    prayers = excluded.prayers, lead = excluded.lead, tz = excluded.tz,
    updated_at = now();
  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.adhan_subscribe(jsonb) from public;
grant execute on function public.adhan_subscribe(jsonb) to anon, authenticated;

-- تنظيف سجل الإرسال القديم (اختياري، مرة أسبوعيًا يدويًا أو بجدولة)
-- delete from public.adhan_sent where sent_at < now() - interval '7 days';

-- الجدولة كل دقيقة (بعد نشر Edge Function باسم adhan-push وضبط أسرارها):
-- فعّل إضافتَي pg_cron و pg_net من Database > Extensions، ثم شغّل ما يلي
-- بعد استبدال PROJECT_REF و CRON_SECRET بقيم المشروع الحقيقية (لا تُحفظ في GitHub):
--
-- select cron.schedule('adhan-push-every-minute', '* * * * *', $$
--   select net.http_post(
--     url := 'https://PROJECT_REF.supabase.co/functions/v1/adhan-push',
--     headers := jsonb_build_object('Content-Type','application/json',
--                                   'x-cron-secret','CRON_SECRET'),
--     body := '{}'::jsonb
--   );
-- $$);
