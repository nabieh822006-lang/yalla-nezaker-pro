/* يلا نذاكر — سيرفر الذكاء الاصطناعي (Cloudflare Worker)
   المفتاح يتخزن كـ Secret في Cloudflare:  wrangler secret put GEMINI_KEY
   الرد: { ok:true, data:{summary,questions,mindmap,flashcards,slides} } */
const ALLOW = ['https://nabieh822006-lang.github.io', 'http://localhost:8080'];
const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.6-flash'];
const API = 'https://generativelanguage.googleapis.com/v1beta/models/';

const SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'object', properties: { title: { type: 'string' }, points: { type: 'array', items: { type: 'string' } } }, required: ['title', 'points'] },
    questions: { type: 'array', items: { type: 'object', properties: { q: { type: 'string' }, options: { type: 'array', items: { type: 'string' } }, answer: { type: 'integer' }, why: { type: 'string' } }, required: ['q', 'options', 'answer'] } },
    mindmap: { type: 'object', properties: { title: { type: 'string' }, children: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' }, children: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' } }, required: ['title'] } } }, required: ['title'] } } }, required: ['title', 'children'] },
    flashcards: { type: 'array', items: { type: 'object', properties: { front: { type: 'string' }, back: { type: 'string' } }, required: ['front', 'back'] } },
    slides: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' }, bullets: { type: 'array', items: { type: 'string' } } }, required: ['title', 'bullets'] } }
  }
};

function cors(o) {
  return {
    'Access-Control-Allow-Origin': ALLOW.indexOf(o) >= 0 ? o : ALLOW[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400'
  };
}
function json(body, status, o) {
  return new Response(JSON.stringify(body), { status: status || 200, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors(o)) });
}
const AR = 'اكتب كل حاجة بالعربي الفصيح البسيط اللي يفهمه طالب صناعي. ';

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(o) });
    if (req.method !== 'POST') return json({ error: 'POST only' }, 405, o);
    if (!env.GEMINI_KEY) return json({ error: 'السيرفر مش متظبط: مفتاح Gemini ناقص' }, 500, o);
    let b;
    try { b = await req.json(); } catch (e) { return json({ error: 'طلب غير صالح' }, 400, o); }
    const model = MODELS.indexOf(b.model) >= 0 ? b.model : MODELS[0];
    if (b.ping) return json({ ok: true, model: model }, 200, o);

    const kinds = Array.isArray(b.kinds) ? b.kinds.filter(k => SCHEMA.properties[k]) : ['summary'];
    if (!kinds.length) return json({ error: 'اختار نوع واحد على الأقل' }, 400, o);
    if (!b.text && !b.file) return json({ error: 'مفيش محتوى' }, 400, o);

    const parts = [];
    const want = kinds.map(k => ({ summary: 'ملخص في نقاط', questions: '١٠ أسئلة اختيار من متعدد بأربع اختيارات مع الإجابة الصحيحة وسبب قصير', mindmap: 'خريطة ذهنية بعنوان و٤-٦ فروع وكل فرع ٢-٤ عناصر', flashcards: '١٢ كارت مراجعة (سؤال/جواب)', slides: '٨ شرائح: عنوان + ٣-٤ نقاط' }[k])).join(' و');
    parts.push({ text: AR + 'المطلوب: ' + want + '. استخرج المحتوى من الملف/النص المرفق. لو الملف صوتي، حوّله لنص أولاً ثم اشتغل عليه. لا تخترع معلومات مش موجودة.' });
    if (b.file && b.file.data) {
      if (b.file.data.length > 26 * 1024 * 1024) return json({ error: 'الملف كبير — أقصى حجم ١٩ ميجا' }, 413, o);
      parts.push({ inline_data: { mime_type: b.file.mime || 'application/octet-stream', data: b.file.data } });
    }
    if (b.text) parts.push({ text: String(b.text).slice(0, 120000) });

    const props = {};
    kinds.forEach(k => { props[k] = SCHEMA.properties[k]; });
    const body = {
      contents: [{ role: 'user', parts: parts }],
      generationConfig: { temperature: 0.4, responseMimeType: 'application/json', responseSchema: { type: 'object', properties: props, required: kinds } }
    };
    let r, t;
    try {
      r = await fetch(API + model + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
        body: JSON.stringify(body)
      });
      t = await r.text();
    } catch (e) { return json({ error: 'مشكلة في الاتصال بـ Gemini' }, 502, o); }
    if (!r.ok) {
      let msg = 'خطأ من Gemini';
      try { const j = JSON.parse(t); msg = (j.error && j.error.message) || msg; } catch (e) {}
      return json({ error: msg }, r.status === 429 ? 429 : 502, o);
    }
    let j;
    try { j = JSON.parse(t); } catch (e) { return json({ error: 'رد غير مفهوم' }, 502, o); }
    const cand = (j.candidates || [])[0] || {};
    const txt = ((cand.content || {}).parts || []).map(p => p.text || '').join('');
    if (!txt) return json({ error: 'مفيش نص في الرد (يمكن المحتوى مرفوض)' }, 502, o);
    let data;
    try { data = JSON.parse(txt); } catch (e) { return json({ error: 'الرد مش JSON' }, 502, o); }
    return json({ ok: true, model: model, data: data }, 200, o);
  }
};
