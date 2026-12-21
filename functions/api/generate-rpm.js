// Cloudflare Pages Function: GET & POST /api/generate-rpm
// Environment Variables:
//   GEMINI_API_KEY     (WAJIB) - API key dari Google AI Studio
//   GEMINI_MODEL       (opsional) - default: gemini-2.5-flash
//   SUPABASE_URL       (opsional) - jika diisi bersama SUPABASE_ANON_KEY, verifikasi login aktif
//   SUPABASE_ANON_KEY  (opsional)

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const ALLOWED_MODELS = new Set([
  'gemini-3.5-flash-lite',
  'gemini-2.5-pro',
  'gemini-2.5-flash-lite',
  'gemini-3-flash-preview',
]);

function cleanModelName(value) {
  return String(value || '')
    .trim()
    .replace(/^["']+|["']+$/g, '')
    .replace(/^models\//i, '')
    .trim();
}

function safeModelLabel(model) {
  return /^gemini-[a-z0-9._-]+$/i.test(model) ? model : '(format GEMINI_MODEL tidak valid)';
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS },
  });
}

function extractJsonSafely(raw) {
  const s = String(raw || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const i1 = s.indexOf('{');
  const i2 = s.lastIndexOf('}');
  if (i1 === -1 || i2 <= i1) return null;
  const slice = s.slice(i1, i2 + 1);
  try {
    return JSON.parse(slice);
  } catch {
    try {
      return JSON.parse(
        slice.replace(/[\u201C\u201D]/g, '"').replace(/,\s*([}\]])/g, '$1')
      );
    } catch {
      return null;
    }
  }
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

// Cek cepat di browser: https://perangkatsmp.pages.dev/api/generate-rpm
export async function onRequestGet({ env }) {
  const rawDefault = cleanModelName(env.GEMINI_MODEL) || 'gemini-3.5-flash-lite';
  return jsonResponse({
    ok: true,
    endpoint: '/api/generate-rpm',
    methodRequired: 'POST',
    defaultModel: safeModelLabel(rawDefault),
    hasCustomModelEnv: Boolean(env.GEMINI_MODEL),
    hasApiKey: Boolean(env.GEMINI_API_KEY),
    authEnabled: Boolean(env.SUPABASE_URL && env.SUPABASE_ANON_KEY),
  }, 200);
}

export async function onRequestPost({ request, env }) {
  try {
    if (!env.GEMINI_API_KEY) {
      return jsonResponse({ error: 'GEMINI_API_KEY belum diatur di Environment Variables Cloudflare Pages.' }, 500);
    }

    // Verifikasi sesi login Supabase bila SUPABASE_URL & SUPABASE_ANON_KEY diset
    if (env.SUPABASE_URL && env.SUPABASE_ANON_KEY) {
      const authHeader = request.headers.get('Authorization') || '';
      if (!authHeader.startsWith('Bearer ')) {
        return jsonResponse({ error: 'Sesi login diperlukan untuk menggunakan layanan AI sekolah.' }, 401);
      }
      const userResp = await fetch(`${env.SUPABASE_URL.replace(/\/$/, '')}/auth/v1/user`, {
        headers: {
          Authorization: authHeader,
          apikey: env.SUPABASE_ANON_KEY,
        },
      });
      if (!userResp.ok) {
        return jsonResponse({ error: 'Token sesi Supabase tidak valid atau kedaluwarsa.' }, 401);
      }
    }

    const body = await request.json().catch(() => null);
    if (!body || !body.prompt || typeof body.prompt !== 'string') {
      return jsonResponse({ error: 'Permintaan tidak memuat field "prompt" yang valid.' }, 400);
    }

    const requestedModel = cleanModelName(body.model);
    const defaultModel = cleanModelName(env.GEMINI_MODEL) || 'gemini-3.5-flash-lite';
    const model = ALLOWED_MODELS.has(requestedModel) ? requestedModel : defaultModel;

    const systemPrompt = String(
      body.systemPrompt ||
      'Berperanlah sebagai ahli kurikulum Indonesia yang menguasai Pembelajaran Mendalam BSKAP Nomor 46 Tahun 2025. Balas HANYA JSON valid.'
    );

    const isAtpParse = body.task === 'parse_atp';
    const userParts = [];
    const useInlinePdf = isAtpParse && body.pdfBase64 && typeof body.pdfBase64 === 'string';
    if (useInlinePdf) {
      userParts.push({
        inlineData: {
          mimeType: body.pdfMime || 'application/pdf',
          data: body.pdfBase64,
        },
      });
    }
    userParts.push({ text: body.prompt });

    const reqTemp = typeof body.temperature === 'number'
      ? Math.max(0, Math.min(1.5, body.temperature))
      : (isAtpParse ? 0.1 : 0.65);

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
    const gemResp = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: userParts }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: reqTemp,
          maxOutputTokens: 16384,
        },
      }),
    });

    const gemJson = await gemResp.json().catch(() => null);
    if (!gemResp.ok) {
      const gemMessage = gemJson?.error?.message || `Gemini API mengembalikan status ${gemResp.status}.`;
      const label = safeModelLabel(model);
      // Ubah 404 dari Gemini menjadi 502 agar modul.html menampilkan pesan asli Google
      const outStatus = gemResp.status === 404
        ? 502
        : (gemResp.status >= 400 && gemResp.status < 600 ? gemResp.status : 502);
      return jsonResponse(
        {
          error: `[Gemini HTTP ${gemResp.status} | model: ${label}] ${gemMessage}`,
          model: label,
          upstreamStatus: gemResp.status,
        },
        outStatus
      );
    }

    const candidate = gemJson?.candidates?.[0];
    const rawText = (candidate?.content?.parts || []).map((p) => p.text || '').join('\n');
    const parsed = extractJsonSafely(rawText);
    if (!parsed) {
      return jsonResponse(
        { error: 'Balasan AI gagal di-parse menjadi JSON valid (kemungkinan terpotong). Coba kurangi kedalaman atau regenerasi per bagian.' },
        502
      );
    }

    return jsonResponse({
      ok: true,
      model,
      task: body.task || 'full',
      usedInlinePdf: Boolean(useInlinePdf),
      data: parsed,
    }, 200);
  } catch (err) {
    return jsonResponse({ error: err?.message || 'Terjadi kesalahan internal pada server AI.' }, 500);
  }
}
