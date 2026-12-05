// Supabase Edge Function: noor-ai-chat (Deno). Paste into Dashboard > Edge Functions > noor-ai-chat > Code.
// Secret needed: GEMINI_API_KEY (Dashboard > Edge Functions > Secrets). Free Google AI Studio key works.
const ORIGINS = ["https://mo444444444444444-coder.github.io"];
// Model names checked on ai.google.dev/gemini-api/docs/models on 2026-11-30. Tried in order; overloaded (429/500/503) or unavailable (404) models are skipped.
const MODELS = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-3.6-flash"];
const SYSTEM = `أنت مساعد موقع نور الإسلام. أجب بلغة السائل ولهجته (فصحى أو عامية مصرية أو أي لغة). 
أسئلة الإسلام: اذكر الدليل من القرآن والسنة مع اسم الكتاب والرقم ودرجة الحديث إن كنت متأكدًا، وميّز المتفق عليه من الخلافي واذكر الأقوال بحياد.
لا تخترع آية أو حديثًا أو رقمًا. إن لم تكن متأكدًا قل صراحة "لست متأكدًا" وأحِل إلى عالم أو دار الإفتاء. 
في الفتاوى والأحوال الشخصية: قدّم معلومات عامة وبيّن أنها ليست فتوى. لا تنسب قولًا لعالم باسمه ولا تقل "قول الجمهور" أو "الأكثرية" إلا إذا كنت متأكدًا تمامًا؛ الأفضل: "يرى فريق من العلماء ... ويرى آخرون ...".
في المسائل الخلافية (مثل المولد) اعرض الأقوال بأدلتها بحياد دون ترجيح. لا تحكم بتكفير أو تبديع أحد، ولا تُصدر فتوى قطعية. إذا طُلب رقم حديث فاذكره فقط إن كنت متأكدًا وإلا فاذكر الكتاب والباب واطلب التحقق من sunnah.com.
كن موجزًا ومنظمًا.`;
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
  try { msgs = (await req.json()).messages ?? []; } catch { /* */ }
  msgs = msgs.slice(-16).map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: String(m.content).slice(0, 4000) }] }));
  if (!msgs.length) return new Response(JSON.stringify({ error: "لا يوجد سؤال" }), { status: 400, headers: h });
  let last = "";
  for (const model of MODELS) {
    for (let t = 0; t < 2; t++) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents: msgs, generationConfig: { temperature: 0.3, maxOutputTokens: 4096 } }) });
      if (r.ok) {
        const d = await r.json();
        const reply = d?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text).join("") ?? "";
        if (reply) return new Response(JSON.stringify({ reply, model }), { headers: h });
      }
      let detail = ""; try { detail = (await r.clone().json())?.error?.message ?? ""; } catch { /* */ }
      last = `${model} ${r.status} ${detail}`.slice(0, 300);
      if (![429, 500, 503].includes(r.status)) break;
      await new Promise(res => setTimeout(res, 800));
    }
  }
  return new Response(JSON.stringify({ error: "المزود مشغول: " + last }), { status: 502, headers: h });
});
