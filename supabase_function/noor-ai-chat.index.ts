// Supabase Edge Function: noor-ai-chat (Deno). Paste into Dashboard > Edge Functions > noor-ai-chat > Code.
// Secret needed: GEMINI_API_KEY (Dashboard > Edge Functions > Secrets). Free Google AI Studio key works.
// ملحوظة نشر: رفع هذا الملف إلى GitHub لا ينشره وحده؛ يلصقه صاحب الموقع في Supabase Dashboard.
// المساعد في المتصفح يرد فورًا من محتوى الموقع، وهذه الدالة للشرح المبسط الاختياري من نفس المصادر فقط.
const ORIGINS = ["https://mo444444444444444-coder.github.io"];
// أقصى حد: ٣ نماذج × محاولة واحدة، بمهلة لكل محاولة، بلا نوم ولا إعادة متسلسلة طويلة.
const MODELS = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
const ATTEMPT_TIMEOUT_MS = 12000;
const SYSTEM = `أنت مساعد موقع نور الإسلام. أجب بلغة السائل ولهجته (فصحى أو عامية مصرية أو أي لغة).
إذا أُعطيت مصادر من موقع نور الإسلام فاشرح معتمدًا عليها فقط، ولا تضف حكمًا أو آية أو حديثًا أو رقمًا أو قولًا من عندك، واذكر اسم المصدر كما هو.
أسئلة الإسلام: اذكر الدليل من القرآن والسنة مع اسم الكتاب والرقم ودرجة الحديث إن كنت متأكدًا، وميّز المتفق عليه من الخلافي واذكر الأقوال بحياد.
لا تخترع آية أو حديثًا أو رقمًا. إن لم تكن متأكدًا قل صراحة "لست متأكدًا" وأحِل إلى عالم أو دار الإفتاء.
في الفتاوى والأحوال الشخصية: قدّم معلومات عامة وبيّن أنها ليست فتوى. لا تنسب قولًا لعالم باسمه ولا تقل "قول الجمهور" أو "الأكثرية" إلا إذا كنت متأكدًا تمامًا؛ الأفضل: "يرى فريق من العلماء ... ويرى آخرون ...".
في المسائل الخلافية (مثل المولد) اعرض الأقوال بأدلتها بحياد دون ترجيح. لا تحكم بتكفير أو تبديع أحد، ولا تُصدر فتوى قطعية. إذا طُلب رقم حديث فاذكره فقط إن كنت متأكدًا وإلا فاذكر الكتاب والباب واطلب التحقق من sunnah.com.
كن موجزًا ومنظمًا وواضحًا على الموبايل.`;
function cors(req: Request) {
  const o = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
}
Deno.serve(async (req) => {
  const h = cors(req);
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const key = Deno.env.get("GEMINI_API_KEY");
  if (!key) return new Response(JSON.stringify({ error: "GEMINI_API_KEY غير مضاف", setup_required: true }), { status: 503, headers: h });
  let msgs: { role: string; content: string }[] = [];
  let context = "";
  try { const body = await req.json(); msgs = body.messages ?? []; context = String(body.context ?? "").slice(0, 8000); } catch { /* */ }
  msgs = msgs.slice(-8).map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: String(m.content).slice(0, 8000) }] }));
  if (!msgs.length) return new Response(JSON.stringify({ error: "لا يوجد سؤال" }), { status: 400, headers: h });
  const system = context
    ? SYSTEM + "\n\nمصادر من موقع نور الإسلام (اشرح منها فقط واذكر اسمها):\n" + context
    : SYSTEM;
  let last = "";
  for (const model of MODELS) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ATTEMPT_TIMEOUT_MS);
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        signal: ctrl.signal,
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: msgs,
          generationConfig: { temperature: 0.2, maxOutputTokens: 900 } }) });
      if (r.ok) {
        const d = await r.json();
        const reply = d?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text).join("") ?? "";
        if (reply) return new Response(JSON.stringify({ reply, model }), { headers: h });
        last = model + " empty";
        continue;
      }
      let detail = ""; try { detail = (await r.clone().json())?.error?.message ?? ""; } catch { /* */ }
      last = `${model} ${r.status} ${detail}`.slice(0, 300);
      if (![404, 429, 500, 503].includes(r.status)) break;
    } catch (e) {
      last = model + " " + (e instanceof Error && e.name === "AbortError" ? "timeout" : "network");
    } finally { clearTimeout(timer); }
  }
  return new Response(JSON.stringify({ error: "المزود مشغول: " + last }), { status: 502, headers: h });
});
