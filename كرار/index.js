// ═══════════════════════════════════════════════════════════
// كرار للعطور — Cloudflare Worker (النسخة المطورة)
// ═══════════════════════════════════════════════════════════

import { STORE_HTML } from './store.js';
import { ADMIN_HTML } from './admin.js';

// ═══════════ CORS Headers ═══════════
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'X-Content-Type-Options': 'nosniff',
};

// ═══════════ JSON Response Helper ═══════════
function jsonResponse(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders, ...extra },
  });
}

// ═══════════ Auth Helper ═══════════
function verifyAuth(request, adminPass) {
  const auth = request.headers.get('Authorization');
  if (!auth || !auth.startsWith('Bearer ')) return false;
  try {
    const token = auth.split(' ')[1];
    const decoded = decodeURIComponent(escape(atob(token)));
    return decoded.startsWith(adminPass + '_kerrar_');
  } catch (e) {
    return false;
  }
}

// ═══════════ Rate Limiting (simple in-memory) ═══════════
const rateLimitMap = new Map();
function checkRateLimit(ip, limit = 30, windowMs = 60000) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.start > windowMs) {
    rateLimitMap.set(ip, { count: 1, start: now });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count++;
  return true;
}

// ═══════════ Route Handlers ═══════════

// GET / — Store page
function handleStore() {
  return new Response(STORE_HTML, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', ...corsHeaders },
  });
}

// GET /admin — Admin page
function handleAdmin() {
  return new Response(ADMIN_HTML, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', ...corsHeaders },
  });
}

// GET /api/get-products — Fetch products from GitHub Gist
async function handleGetProducts(env) {
  try {
    const r = await fetch(`https://api.github.com/gists/${env.GIST_ID}`, {
      headers: { 'User-Agent': 'KarrarPerfumes/1.0' },
    });
    if (!r.ok) throw new Error('GitHub API error: ' + r.status);
    const d = await r.json();
    const fileName = env.GIST_FILE || 'saif.json';
    const fileData = d.files?.[fileName];
    if (!fileData?.content?.trim()) {
      return jsonResponse({ products: [], settings: {} });
    }
    const content = JSON.parse(fileData.content);
    return jsonResponse(content);
  } catch (e) {
    return jsonResponse({ products: [], settings: {}, error: e.message });
  }
}

// POST /api/login — Admin login
async function handleLogin(request, env) {
  try {
    const { password } = await request.json();
    if (!password) {
      return jsonResponse({ success: false, error: 'كلمة المرور مطلوبة' }, 400);
    }
    if (password === env.ADMIN_PASS) {
      const token = btoa(unescape(encodeURIComponent(password + '_kerrar_' + Date.now())));
      return jsonResponse({ success: true, token });
    }
    return jsonResponse({ success: false }, 401);
  } catch (e) {
    return jsonResponse({ success: false, error: 'Invalid request' }, 400);
  }
}

// GET /api/verify — Verify auth token
function handleVerify(request, env) {
  return jsonResponse({ success: verifyAuth(request, env.ADMIN_PASS) });
}

// POST /api/save — Save products & settings to GitHub Gist
async function handleSave(request, env) {
  if (!verifyAuth(request, env.ADMIN_PASS)) {
    return jsonResponse({ error: 'غير مصرح' }, 401);
  }
  if (!env.GH_TOKEN) {
    return jsonResponse({ error: 'متغير GH_TOKEN غير موجود في إعدادات الـ Worker' }, 500);
  }
  if (!env.GIST_ID) {
    return jsonResponse({ error: 'متغير GIST_ID غير موجود في إعدادات الـ Worker' }, 500);
  }
  try {
    const data = await request.json();
    const fileName = env.GIST_FILE || 'saif.json';
    const gistRes = await fetch(`https://api.github.com/gists/${env.GIST_ID}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `token ${env.GH_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'KarrarPerfumes/1.0',
      },
      body: JSON.stringify({
        files: { [fileName]: { content: JSON.stringify(data, null, 2) } },
      }),
    });
    if (!gistRes.ok) {
      const errData = await gistRes.json().catch(() => ({}));
      return jsonResponse(
        {
          error: 'فشل حفظ GitHub — تأكد من صلاحيات GH_TOKEN وصحة GIST_ID',
          details: errData,
          status: gistRes.status,
        },
        500
      );
    }
    return jsonResponse({ success: true });
  } catch (e) {
    return jsonResponse({ error: e.message }, 500);
  }
}

// POST /api/upload — Upload image to Cloudinary
async function handleUpload(request, env) {
  if (!verifyAuth(request, env.ADMIN_PASS)) {
    return jsonResponse({ error: 'غير مصرح' }, 401);
  }
  if (!env.CLOUD_NAME || !env.UPLOAD_PRESET) {
    return jsonResponse(
      { error: 'إعدادات Cloudinary غير مكتملة (CLOUD_NAME أو UPLOAD_PRESET)' },
      500
    );
  }
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!file) {
      return jsonResponse({ error: 'لم يتم إرسال ملف' }, 400);
    }
    const cloudFormData = new FormData();
    cloudFormData.append('file', file);
    cloudFormData.append('upload_preset', env.UPLOAD_PRESET);
    const r = await fetch(`https://api.cloudinary.com/v1_1/${env.CLOUD_NAME}/image/upload`, {
      method: 'POST',
      body: cloudFormData,
    });
    const data = await r.json();
    if (!r.ok) {
      return jsonResponse(
        { error: 'فشل رفع الصورة إلى Cloudinary', details: data },
        500
      );
    }
    return jsonResponse({ url: data.secure_url });
  } catch (e) {
    return jsonResponse({ error: e.message }, 500);
  }
}

// ═══════════ Main Router ═══════════
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Simple rate limiting for API routes
    if (path.startsWith('/api/')) {
      const clientIP = request.headers.get('CF-Connecting-IP') || 'unknown';
      if (!checkRateLimit(clientIP)) {
        return jsonResponse({ error: 'طلبات كثيرة جداً، حاول لاحقاً' }, 429);
      }
    }

    // Route mapping
    const routes = {
      '/': () => handleStore(),
      '/index.html': () => handleStore(),
      '/admin': () => handleAdmin(),
      '/admin/': () => handleAdmin(),
    };

    // Static routes
    if (routes[path]) {
      return routes[path]();
    }

    // API routes
    if (path === '/api/get-products' && request.method === 'GET') {
      return handleGetProducts(env);
    }

    if (path === '/api/login' && request.method === 'POST') {
      return handleLogin(request, env);
    }

    if (path === '/api/verify') {
      return handleVerify(request, env);
    }

    if (path === '/api/save' && request.method === 'POST') {
      return handleSave(request, env);
    }

    if (path === '/api/upload' && request.method === 'POST') {
      return handleUpload(request, env);
    }

    // 404
    return jsonResponse({ error: 'Not Found' }, 404);
  },
};
