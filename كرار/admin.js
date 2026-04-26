// ═══════════════════════════════════════════════════════════
// كرار للعطور — لوحة التحكم (مطورة)
// ═══════════════════════════════════════════════════════════

export const ADMIN_HTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>كرار للعطور | لوحة التحكم</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Cormorant+Garamond:wght@300;400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{
  --gold:#C9A96E;--gold-light:#E8D5B7;--gold-dark:#8B6914;
  --cream:#FAF8F3;--cream-2:#F5F0E8;--dark:#1A1208;--dark-2:#2D2010;
  --text:#3D2C0E;--muted:#8B7355;--white:#fff;
  --red:#C0392B;--green:#1A6B3A;
  --blue:#1A4B8B;--blue-light:#E8F0FB;
  --font:'Noto Naskh Arabic',serif;
  --en:'Cormorant Garamond',serif;
  --border:rgba(201,169,110,0.2);
  --shadow:0 2px 16px rgba(139,105,20,0.08);
}
body{font-family:var(--font);background:#F5F2EC;color:var(--text);min-height:100vh}
input,select,textarea,button{font-family:var(--font)}
.inp{width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:10px;font-size:14px;background:var(--white);color:var(--text);outline:none;transition:border-color 0.2s,box-shadow 0.2s}
.inp:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,169,110,0.12)}
.inp[dir="ltr"]{text-align:left}
.label{display:block;font-size:13px;font-weight:700;color:var(--muted);margin-bottom:6px}
.btn-gold{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;background:linear-gradient(135deg,var(--gold-dark),var(--gold));color:var(--white);border-radius:10px;font-family:var(--font);font-size:14px;font-weight:700;border:none;cursor:pointer;transition:all 0.2s}
.btn-gold:hover{box-shadow:0 4px 16px rgba(139,105,20,0.35);transform:translateY(-1px)}
.btn-gold:disabled{opacity:0.6;cursor:not-allowed;transform:none}
.btn-outline{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border:1.5px solid var(--border);color:var(--muted);background:transparent;border-radius:10px;font-family:var(--font);font-size:14px;font-weight:600;cursor:pointer;transition:all 0.2s}
.btn-outline:hover{border-color:var(--gold);color:var(--gold-dark)}
.btn-danger{background:rgba(192,57,43,0.08);color:var(--red);border:none;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:13px;transition:background 0.15s}
.btn-danger:hover{background:rgba(192,57,43,0.15)}
.btn-edit{background:rgba(139,105,20,0.08);color:var(--gold-dark);border:none;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:13px;transition:background 0.15s}
.btn-edit:hover{background:rgba(139,105,20,0.15)}

/* LOGIN */
.login-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(145deg,#F5F0E8,#EDE5D4)}
.login-card{background:var(--white);padding:40px 36px;border-radius:24px;box-shadow:0 16px 48px rgba(139,105,20,0.15);width:100%;max-width:360px;text-align:center}
.login-icon{width:72px;height:72px;background:linear-gradient(145deg,var(--gold-light),var(--gold));border-radius:20px;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;box-shadow:0 8px 20px rgba(139,105,20,0.25)}
.login-icon i{font-size:30px;color:var(--white)}
.login-title{font-family:var(--en);font-size:26px;font-weight:300;color:var(--dark);margin-bottom:4px}
.login-sub{font-size:13px;color:var(--muted);margin-bottom:24px}
.login-err{color:var(--red);font-size:13px;margin-top:12px;display:none}

/* ADMIN */
.admin-wrap{display:none}
.admin-header{background:var(--white);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:50;height:60px;display:flex;align-items:center;justify-content:space-between;padding:0 24px;box-shadow:var(--shadow)}
.admin-logo{display:flex;align-items:center;gap:10px}
.admin-logo-icon{width:34px;height:34px;background:linear-gradient(145deg,var(--gold-light),var(--gold));border-radius:10px;display:flex;align-items:center;justify-content:center}
.admin-logo-icon i{color:var(--white);font-size:14px}
.admin-logo span{font-weight:700;font-size:15px;color:var(--dark)}
.header-links{display:flex;align-items:center;gap:12px}
.header-links a{font-size:13px;color:var(--gold-dark);font-weight:600;text-decoration:none;display:flex;align-items:center;gap:5px;padding:7px 14px;border-radius:8px;background:rgba(201,169,110,0.08);transition:background 0.2s}
.header-links a:hover{background:rgba(201,169,110,0.15)}
.btn-logout{background:none;border:none;cursor:pointer;color:var(--muted);font-size:18px;padding:6px;border-radius:8px;transition:color 0.2s}
.btn-logout:hover{color:var(--red)}

/* LAYOUT */
.admin-body{display:flex;min-height:calc(100vh - 60px)}
.sidebar{width:220px;background:var(--white);border-left:1px solid var(--border);padding:16px 12px;flex-shrink:0;position:sticky;top:60px;height:calc(100vh - 60px);overflow-y:auto}
.sidebar-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;cursor:pointer;font-size:14px;font-weight:600;color:var(--muted);border:none;background:none;width:100%;text-align:right;transition:all 0.18s;margin-bottom:4px}
.sidebar-item:hover{background:rgba(201,169,110,0.08);color:var(--gold-dark)}
.sidebar-item.active{background:linear-gradient(135deg,rgba(139,105,20,0.12),rgba(201,169,110,0.08));color:var(--gold-dark);font-weight:700}
.sidebar-item i{width:18px;font-size:15px}
.main-content{flex:1;padding:28px 24px;min-width:0}

/* PAGE TITLE */
.page-title{font-size:22px;font-weight:700;color:var(--dark);margin-bottom:20px;display:flex;align-items:center;gap:10px}
.page-title i{color:var(--gold)}

/* STATS */
.stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:14px;margin-bottom:24px}
.stat-card{background:var(--white);border-radius:14px;padding:18px;border:1px solid var(--border);transition:transform 0.2s}
.stat-card:hover{transform:translateY(-2px)}
.stat-card-icon{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;margin-bottom:10px;font-size:15px}
.stat-card-icon.gold{background:rgba(201,169,110,0.12);color:var(--gold-dark)}
.stat-card-icon.blue{background:rgba(26,75,139,0.1);color:var(--blue)}
.stat-card-icon.pink{background:rgba(180,100,160,0.1);color:#8E3A7A}
.stat-card-icon.green{background:rgba(26,107,58,0.1);color:var(--green)}
.stat-card-icon.red{background:rgba(192,57,43,0.08);color:var(--red)}
.stat-card-label{font-size:12px;color:var(--muted);margin-bottom:4px}
.stat-card-val{font-family:var(--en);font-size:28px;font-weight:300;color:var(--gold-dark)}

/* TABLE */
.table-card{background:var(--white);border-radius:16px;overflow:hidden;border:1px solid var(--border);box-shadow:var(--shadow)}
.table-header{padding:16px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.table-header h3{font-size:15px;font-weight:700;color:var(--dark)}
.table-search{padding:8px 14px;border:1px solid var(--border);border-radius:8px;font-size:13px;background:var(--cream);color:var(--text);outline:none;width:200px;transition:border-color 0.2s}
.table-search:focus{border-color:var(--gold)}
.products-table{width:100%;border-collapse:collapse}
.products-table th{background:#FAF8F3;padding:12px 16px;font-size:12px;font-weight:700;color:var(--muted);text-align:right;letter-spacing:0.04em;white-space:nowrap}
.products-table td{padding:14px 16px;border-top:1px solid rgba(201,169,110,0.08);font-size:14px;vertical-align:middle}
.products-table tr:hover td{background:rgba(250,248,243,0.7)}
.prod-thumb{width:40px;height:40px;border-radius:8px;object-fit:cover;background:rgba(201,169,110,0.08);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.prod-thumb img{width:100%;height:100%;object-fit:cover;border-radius:8px}
.prod-thumb i{font-size:16px;color:rgba(201,169,110,0.3)}
.prod-row-name{display:flex;align-items:center;gap:10px}
.cat-badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700}
.cat-men{background:rgba(44,62,80,0.08);color:#2C3E50}
.cat-women{background:rgba(180,100,160,0.1);color:#8E3A7A}
.cat-unisex{background:rgba(201,169,110,0.12);color:var(--gold-dark)}
.cat-identical{background:rgba(26,107,58,0.1);color:var(--green)}
.discount-tag{color:var(--red);font-weight:700}
.new-tag{color:var(--green);font-weight:700;font-size:12px}
.actions-cell{display:flex;align-items:center;gap:6px}

/* FORM CARD */
.form-card{background:var(--white);border-radius:16px;padding:24px;border:1px solid var(--border);box-shadow:var(--shadow);max-width:720px}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.form-full{grid-column:1/-1}
.size-row{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.size-row .inp{flex:1}
.size-remove{background:none;border:none;cursor:pointer;color:rgba(192,57,43,0.5);font-size:16px;padding:4px;transition:color 0.15s}
.size-remove:hover{color:var(--red)}
.add-size-btn{display:flex;align-items:center;gap:6px;background:none;border:none;cursor:pointer;color:var(--gold-dark);font-family:var(--font);font-size:13px;font-weight:700;padding:4px 0;margin-top:6px;transition:opacity 0.2s}
.add-size-btn:hover{opacity:0.7}
.upload-zone{border:2px dashed rgba(201,169,110,0.3);border-radius:14px;padding:28px;text-align:center;cursor:pointer;transition:all 0.2s;background:rgba(250,248,243,0.5)}
.upload-zone:hover{border-color:var(--gold);background:rgba(201,169,110,0.05)}
.upload-zone.dragover{border-color:var(--gold);background:rgba(201,169,110,0.1)}
.upload-icon{font-size:36px;color:rgba(201,169,110,0.35);margin-bottom:8px}
.upload-text{font-size:13px;color:var(--muted)}
.upload-hint{font-size:11px;color:rgba(139,115,85,0.6);margin-top:4px}
.progress-bar-wrap{height:4px;background:rgba(201,169,110,0.15);border-radius:4px;margin-top:12px;overflow:hidden;display:none}
.progress-bar{height:100%;background:linear-gradient(90deg,var(--gold-dark),var(--gold));border-radius:4px;width:0%;transition:width 0.3s}
.preview-box{display:none;text-align:center}
.preview-box img{max-height:160px;border-radius:10px;margin-bottom:8px;border:1px solid var(--border)}
.preview-change{font-size:12px;color:var(--gold-dark);cursor:pointer;font-weight:600}
.checkboxes{display:flex;gap:24px;flex-wrap:wrap}
.check-label{display:flex;align-items:center;gap:8px;cursor:pointer;font-size:14px;font-weight:600;color:var(--text)}
.check-label input[type=checkbox]{width:16px;height:16px;accent-color:var(--gold)}
.form-actions{display:flex;gap:10px;margin-top:6px}

/* DELETE CONFIRM MODAL */
.confirm-overlay{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,0.4);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center}
.confirm-overlay.show{display:flex}
.confirm-box{background:var(--white);border-radius:20px;padding:32px;max-width:380px;width:90%;text-align:center;box-shadow:0 24px 48px rgba(0,0,0,0.15);animation:fadeUp 0.3s}
.confirm-icon{width:56px;height:56px;background:rgba(192,57,43,0.1);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px}
.confirm-icon i{font-size:24px;color:var(--red)}
.confirm-title{font-size:18px;font-weight:700;color:var(--dark);margin-bottom:8px}
.confirm-desc{font-size:14px;color:var(--muted);margin-bottom:20px;line-height:1.6}
.confirm-actions{display:flex;gap:10px;justify-content:center}

/* SETTINGS */
.settings-card{background:var(--white);border-radius:16px;padding:24px;border:1px solid var(--border);max-width:560px;box-shadow:var(--shadow)}
.settings-card .form-grid{grid-template-columns:1fr}
.settings-section{margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid var(--border)}
.settings-section:last-child{border-bottom:none;margin-bottom:0;padding-bottom:0}
.settings-section-title{font-size:15px;font-weight:700;color:var(--dark);margin-bottom:14px;display:flex;align-items:center;gap:8px}
.settings-section-title i{color:var(--gold)}

/* TOAST */
.toast{position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;align-items:center;gap:10px;padding:14px 20px;border-radius:12px;font-size:14px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.12);animation:slideIn 0.3s ease-out}
.toast.success{background:var(--green);color:#fff}
.toast.error{background:var(--red);color:#fff}
@keyframes slideIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}

/* RESPONSIVE */
@media(max-width:768px){
  .sidebar{display:none}
  .form-grid{grid-template-columns:1fr}
  .main-content{padding:16px}
  .table-search{width:140px}
  .stats-grid{grid-template-columns:repeat(2,1fr)}
}
</style>
</head>
<body>

<!-- LOGIN -->
<div class="login-wrap" id="loginWrap">
  <div class="login-card">
    <div class="login-icon"><i class="fas fa-flask"></i></div>
    <h2 class="login-title">لوحة التحكم</h2>
    <p class="login-sub">كرار للعطور</p>
    <input type="password" class="inp" id="loginPass" placeholder="رمز الدخول السري" style="text-align:center;margin-bottom:12px" onkeydown="if(event.key==='Enter')attemptLogin()">
    <button class="btn-gold" style="width:100%;justify-content:center" onclick="attemptLogin()">
      <i class="fas fa-sign-in-alt"></i><span>دخول</span>
    </button>
    <p class="login-err" id="loginErr">رمز الدخول غير صحيح</p>
  </div>
</div>

<!-- ADMIN -->
<div class="admin-wrap" id="adminWrap">
  <header class="admin-header">
    <div class="admin-logo">
      <div class="admin-logo-icon"><i class="fas fa-flask"></i></div>
      <span>لوحة التحكم — كرار</span>
    </div>
    <div class="header-links">
      <a href="/" target="_blank"><i class="fas fa-external-link-alt"></i>عرض الموقع</a>
      <button class="btn-logout" onclick="logout()" title="تسجيل الخروج"><i class="fas fa-sign-out-alt"></i></button>
    </div>
  </header>
  <div class="admin-body">
    <aside class="sidebar">
      <button class="sidebar-item active" onclick="showTab('overview')" data-tab="overview"><i class="fas fa-chart-pie"></i>نظرة عامة</button>
      <button class="sidebar-item" onclick="showTab('products')" data-tab="products"><i class="fas fa-boxes"></i>العطور</button>
      <button class="sidebar-item" onclick="showTab('add')" data-tab="add"><i class="fas fa-plus-circle"></i>إضافة عطر</button>
      <button class="sidebar-item" onclick="showTab('settings')" data-tab="settings"><i class="fas fa-cog"></i>الإعدادات</button>
    </aside>
    <main class="main-content">

      <!-- OVERVIEW -->
      <div id="tab-overview" class="tab-pane">
        <div class="page-title"><i class="fas fa-chart-pie"></i>نظرة عامة</div>
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-card-icon gold"><i class="fas fa-boxes"></i></div><div class="stat-card-label">إجمالي العطور</div><div class="stat-card-val" id="ovTotal">0</div></div>
          <div class="stat-card"><div class="stat-card-icon blue"><i class="fas fa-mars"></i></div><div class="stat-card-label">رجالية</div><div class="stat-card-val" id="ovMen">0</div></div>
          <div class="stat-card"><div class="stat-card-icon pink"><i class="fas fa-venus"></i></div><div class="stat-card-label">نسائية</div><div class="stat-card-val" id="ovWomen">0</div></div>
          <div class="stat-card"><div class="stat-card-icon green"><i class="fas fa-copy"></i></div><div class="stat-card-label">مطابقة</div><div class="stat-card-val" id="ovIdentical">0</div></div>
          <div class="stat-card"><div class="stat-card-icon green"><i class="fas fa-bolt"></i></div><div class="stat-card-label">وصل حديثاً</div><div class="stat-card-val" id="ovNew">0</div></div>
          <div class="stat-card"><div class="stat-card-icon red"><i class="fas fa-percent"></i></div><div class="stat-card-label">لها خصم</div><div class="stat-card-val" id="ovDiscount">0</div></div>
        </div>
        <div class="table-card">
          <div class="table-header"><h3>آخر العطور المضافة</h3></div>
          <table class="products-table" id="recentTable" style="width:100%">
            <thead><tr><th>العطر</th><th>الفئة</th><th>الحالة</th></tr></thead>
            <tbody id="recentTbody"></tbody>
          </table>
        </div>
      </div>

      <!-- PRODUCTS -->
      <div id="tab-products" class="tab-pane" style="display:none">
        <div class="page-title" style="justify-content:space-between">
          <span><i class="fas fa-boxes"></i>إدارة العطور</span>
          <button class="btn-gold" onclick="showTab('add')"><i class="fas fa-plus"></i>إضافة عطر</button>
        </div>
        <div class="table-card">
          <div class="table-header">
            <h3>جميع العطور</h3>
            <input type="text" class="table-search" placeholder="بحث..." oninput="searchProducts(this.value)">
          </div>
          <table class="products-table">
            <thead><tr><th>العطر</th><th>الفئة</th><th>الخصم</th><th>الحالة</th><th style="text-align:center">إجراءات</th></tr></thead>
            <tbody id="productsTableBody"></tbody>
          </table>
        </div>
      </div>

      <!-- ADD/EDIT -->
      <div id="tab-add" class="tab-pane" style="display:none">
        <div class="page-title"><i class="fas fa-plus-circle"></i><span id="formTitle">إضافة عطر جديد</span></div>
        <input type="hidden" id="editId">
        <div class="form-card">
          <div class="form-grid">
            <div>
              <label class="label">اسم العطر *</label>
              <input type="text" id="pName" class="inp" placeholder="مثال: Bleu de Chanel">
            </div>
            <div>
              <label class="label">التصنيف *</label>
              <select id="pCat" class="inp">
                <option value="men">رجالي</option>
                <option value="women">نسائي</option>
                <option value="unisex">للجنسين</option>
                <option value="identical">مطابقة</option>
              </select>
            </div>
            <div class="form-full">
              <label class="label">الوصف</label>
              <textarea id="pDesc" class="inp" rows="3" placeholder="وصف العطر والرائحة والملاحظات..."></textarea>
            </div>
            <div class="form-full">
              <label class="label">الأحجام والأسعار *</label>
              <div id="sizesContainer"></div>
              <button type="button" class="add-size-btn" onclick="addSizeRow()"><i class="fas fa-plus"></i>إضافة حجم آخر</button>
            </div>
            <div>
              <label class="label">نسبة الخصم %</label>
              <input type="number" id="pDiscount" class="inp" value="0" min="0" max="99" placeholder="0">
            </div>
            <div>
              <label class="label">شكل الزجاجة</label>
              <select id="pShape" class="inp">
                <option value="tall">طويل</option>
                <option value="round">دائري</option>
                <option value="square">مربع</option>
              </select>
            </div>
            <div class="form-full">
              <div class="checkboxes">
                <label class="check-label"><input type="checkbox" id="pFeatured"><span>عطر مميز</span></label>
                <label class="check-label"><input type="checkbox" id="pNew"><span>وصل حديثاً</span></label>
              </div>
            </div>
            <div class="form-full">
              <label class="label">صورة العطر</label>
              <div class="upload-zone" id="uploadZone" onclick="document.getElementById('fileInput').click()">
                <input type="file" id="fileInput" accept="image/*" style="display:none" onchange="handleUpload(event)">
                <div id="uploadPlaceholder">
                  <div class="upload-icon"><i class="fas fa-cloud-upload-alt"></i></div>
                  <p class="upload-text">اضغط أو اسحب الصورة هنا</p>
                  <p class="upload-hint">PNG, JPG حتى 5MB</p>
                </div>
                <div class="preview-box" id="previewBox">
                  <img id="previewImg" src="" alt="preview">
                  <span class="preview-change">اضغط لتغيير الصورة</span>
                </div>
              </div>
              <div class="progress-bar-wrap" id="progressWrap">
                <div class="progress-bar" id="progressBar"></div>
              </div>
              <input type="hidden" id="pImg">
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px">
            <button class="btn-gold" id="saveBtn" onclick="saveProduct()"><i class="fas fa-save"></i>حفظ العطر</button>
            <button class="btn-outline" onclick="resetForm();showTab('products')"><i class="fas fa-times"></i>إلغاء</button>
          </div>
        </div>
      </div>

      <!-- SETTINGS -->
      <div id="tab-settings" class="tab-pane" style="display:none">
        <div class="page-title"><i class="fas fa-cog"></i>إعدادات المتجر</div>
        <div class="settings-card">
          <div class="settings-section">
            <div class="settings-section-title"><i class="fab fa-whatsapp"></i>إعدادات واتساب</div>
            <div class="form-grid">
              <div>
                <label class="label">رقم واتساب (مع رمز الدولة)</label>
                <input type="text" id="sWhatsapp" class="inp" dir="ltr" placeholder="9647XXXXXXXXX">
              </div>
            </div>
          </div>
          <div class="settings-section">
            <div class="settings-section-title"><i class="fas fa-money-bill-wave"></i>إعدادات الأسعار</div>
            <div class="form-grid">
              <div>
                <label class="label">سعر التوصيل</label>
                <input type="number" id="sDelivery" class="inp" dir="ltr" value="5000">
              </div>
              <div>
                <label class="label">العملة</label>
                <input type="text" id="sCurrency" class="inp" value="د.ع">
              </div>
            </div>
          </div>
          <div style="margin-top:20px">
            <button class="btn-gold" id="saveSettingsBtn" onclick="saveSettings()"><i class="fas fa-save"></i>حفظ الإعدادات</button>
          </div>
        </div>
      </div>

    </main>
  </div>
</div>

<!-- DELETE CONFIRM MODAL -->
<div class="confirm-overlay" id="confirmOverlay">
  <div class="confirm-box">
    <div class="confirm-icon"><i class="fas fa-trash-alt"></i></div>
    <div class="confirm-title">حذف العطر</div>
    <div class="confirm-desc">هل أنت متأكد من حذف هذا العطر؟ لا يمكن التراجع عن هذا الإجراء.</div>
    <div class="confirm-actions">
      <button class="btn-gold" onclick="confirmDelete()" style="background:var(--red)"><i class="fas fa-trash"></i>حذف</button>
      <button class="btn-outline" onclick="closeConfirm()"><i class="fas fa-times"></i>إلغاء</button>
    </div>
  </div>
</div>

<script>
let products=[],settings={whatsapp:'',deliveryFee:5000,currency:'د.ع'};
let authToken=sessionStorage.getItem('kerrar_auth')||'';
let deleteTargetId=null;
let tableSearchQuery='';

function attemptLogin(){
  const p=document.getElementById('loginPass').value.trim();
  if(!p)return;
  fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:p})})
    .then(r=>r.json())
    .then(d=>{
      if(d.success){
        authToken=d.token;
        sessionStorage.setItem('kerrar_auth',authToken);
        enterAdmin();
      }else{
        const err=document.getElementById('loginErr');
        err.style.display='block';
        setTimeout(()=>err.style.display='none',3000);
      }
    })
    .catch(()=>toast('فشل الاتصال بالخادم','error'));
}

function logout(){sessionStorage.removeItem('kerrar_auth');location.reload()}

function checkAuth(){
  if(!authToken)return;
  fetch('/api/verify',{headers:{'Authorization':'Bearer '+authToken}})
    .then(r=>r.json())
    .then(d=>{if(d.success)enterAdmin()})
    .catch(()=>{});
}

function enterAdmin(){
  document.getElementById('loginWrap').style.display='none';
  document.getElementById('adminWrap').style.display='block';
  initAdmin();
}

async function initAdmin(){
  await loadData();
  renderTable();
  renderOverview();
  addSizeRow();
  loadSettingsUI();
  setupDragDrop();
}

async function loadData(){
  try{
    const r=await fetch('/api/get-products');
    const d=await r.json();
    products=d.products||[];
    settings={...settings,...(d.settings||{})};
  }catch(e){}
}

function showTab(t){
  document.querySelectorAll('.tab-pane').forEach(p=>p.style.display='none');
  document.getElementById('tab-'+t).style.display='block';
  document.querySelectorAll('.sidebar-item').forEach(b=>{
    b.classList.toggle('active',b.dataset.tab===t);
  });
  if(t==='products')renderTable();
  if(t==='overview')renderOverview();
  if(t==='add'&&!document.getElementById('editId').value)resetForm();
}

function renderOverview(){
  document.getElementById('ovTotal').textContent=products.length;
  document.getElementById('ovMen').textContent=products.filter(p=>p.cat==='men').length;
  document.getElementById('ovWomen').textContent=products.filter(p=>p.cat==='women').length;
  document.getElementById('ovIdentical').textContent=products.filter(p=>p.cat==='identical').length;
  document.getElementById('ovNew').textContent=products.filter(p=>p.newArrival).length;
  document.getElementById('ovDiscount').textContent=products.filter(p=>p.discount>0).length;
  const tbody=document.getElementById('recentTbody');
  const recent=products.slice(0,5);
  const catLabel={men:'رجالي',women:'نسائي',unisex:'للجنسين',identical:'مطابقة'};
  const catCls={men:'cat-men',women:'cat-women',unisex:'cat-unisex',identical:'cat-identical'};
  tbody.innerHTML=recent.map(function(p){
    return '<tr><td><div class="prod-row-name"><div class="prod-thumb">'+(p.img?'<img src="'+p.img+'" alt="">':'<i class="fas fa-flask"></i>')+'</div><span style="font-weight:600">'+p.name+'</span></div></td><td><span class="cat-badge '+(catCls[p.cat]||'cat-unisex')+'">'+(catLabel[p.cat]||p.cat)+'</span></td><td>'+(p.newArrival?'<span class="new-tag"><i class="fas fa-bolt"></i> جديد</span>':'—')+'</td></tr>';
  }).join('')||'<tr><td colspan="3" style="text-align:center;padding:24px;color:var(--muted)">لا توجد عطور بعد</td></tr>';
}

function searchProducts(q){
  tableSearchQuery=q.trim().toLowerCase();
  renderTable();
}

function renderTable(){
  const tbody=document.getElementById('productsTableBody');
  const catLabel={men:'رجالي',women:'نسائي',unisex:'للجنسين',identical:'مطابقة'};
  const catCls={men:'cat-men',women:'cat-women',unisex:'cat-unisex',identical:'cat-identical'};
  let filtered=products;
  if(tableSearchQuery){
    filtered=products.filter(p=>p.name.toLowerCase().includes(tableSearchQuery));
  }
  tbody.innerHTML=filtered.map(function(p){
    return '<tr><td><div class="prod-row-name"><div class="prod-thumb">'+(p.img?'<img src="'+p.img+'" alt="">':'<i class="fas fa-flask"></i>')+'</div><span style="font-weight:600">'+p.name+'</span></div></td><td><span class="cat-badge '+(catCls[p.cat]||'cat-unisex')+'">'+(catLabel[p.cat]||p.cat)+'</span></td><td>'+(p.discount>0?'<span class="discount-tag">-'+p.discount+'%</span>':'—')+'</td><td>'+(p.newArrival?'<span class="new-tag"><i class="fas fa-bolt"></i> جديد</span>':'—')+'</td><td style="text-align:center"><div class="actions-cell" style="justify-content:center"><button class="btn-edit" onclick="editProduct(\\''+p.id+'\\')"><i class="fas fa-edit"></i></button><button class="btn-danger" onclick="requestDelete(\\''+p.id+'\\')"><i class="fas fa-trash"></i></button></div></td></tr>';
  }).join('')||'<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--muted)">لا توجد عطور. <button onclick="showTab(\\'add\\')" style="background:none;border:none;cursor:pointer;color:var(--gold-dark);font-weight:700;font-family:var(--font)">اضف اول عطر</button></td></tr>';
}

function addSizeRow(ml='',price=''){
  const c=document.getElementById('sizesContainer');
  const r=document.createElement('div');
  r.className='size-row';
  r.innerHTML='<input type="number" placeholder="الحجم (مل)" value="'+ml+'" class="inp" dir="ltr" style="max-width:130px"><input type="number" placeholder="السعر بالدينار" value="'+price+'" class="inp" dir="ltr"><button type="button" class="size-remove" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>';
  c.appendChild(r);
}

function setupDragDrop(){
  const zone=document.getElementById('uploadZone');
  zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('dragover')});
  zone.addEventListener('dragleave',()=>{zone.classList.remove('dragover')});
  zone.addEventListener('drop',e=>{
    e.preventDefault();zone.classList.remove('dragover');
    const f=e.dataTransfer.files[0];
    if(f&&f.type.startsWith('image/')){
      const dt=new DataTransfer();dt.items.add(f);
      document.getElementById('fileInput').files=dt.files;
      handleUpload({target:{files:[f]}});
    }
  });
}

function handleUpload(e){
  const f=e.target.files?.[0];
  if(!f)return;
  document.getElementById('uploadPlaceholder').style.display='none';
  document.getElementById('previewBox').style.display='none';
  document.getElementById('progressWrap').style.display='block';
  const fd=new FormData();fd.append('file',f);
  const xhr=new XMLHttpRequest();
  xhr.open('POST','/api/upload');
  xhr.setRequestHeader('Authorization','Bearer '+authToken);
  xhr.upload.onprogress=ev=>{if(ev.lengthComputable)document.getElementById('progressBar').style.width=Math.round(ev.loaded/ev.total*100)+'%'};
  xhr.onload=()=>{
    document.getElementById('progressWrap').style.display='none';
    if(xhr.status===200){
      const d=JSON.parse(xhr.responseText);
      document.getElementById('pImg').value=d.url;
      document.getElementById('previewImg').src=d.url;
      document.getElementById('previewBox').style.display='block';
    }else{
      let msg='فشل رفع الصورة';
      try{const err=JSON.parse(xhr.responseText);msg=err.error||msg;}catch(e){}
      toast(msg,'error');
      document.getElementById('uploadPlaceholder').style.display='block';
    }
  };
  xhr.onerror=()=>{document.getElementById('progressWrap').style.display='none';document.getElementById('uploadPlaceholder').style.display='block';toast('خطأ في الشبكة','error')};
  xhr.send(fd);
}

async function saveProduct(){
  const name=document.getElementById('pName').value.trim();
  if(!name)return toast('أدخل اسم العطر','error');
  const rows=document.querySelectorAll('#sizesContainer .size-row');
  const sizes=[];
  rows.forEach(r=>{
    const inputs=r.querySelectorAll('input');
    const ml=parseInt(inputs[0].value),pr=parseInt(inputs[1].value);
    if(ml&&pr)sizes.push({ml,price:pr});
  });
  if(!sizes.length)return toast('أضف حجم وسعر واحد على الأقل','error');
  const eId=document.getElementById('editId').value;
  const prod={
    id:eId||'p_'+Date.now(),
    name,
    price:sizes[0].price,
    cat:document.getElementById('pCat').value,
    sizes,
    shape:document.getElementById('pShape').value,
    desc:document.getElementById('pDesc').value.trim(),
    featured:document.getElementById('pFeatured').checked,
    newArrival:document.getElementById('pNew').checked,
    discount:parseInt(document.getElementById('pDiscount').value)||0,
    img:document.getElementById('pImg').value
  };
  const backup=[...products];
  if(eId){const i=products.findIndex(p=>p.id===eId);if(i>=0)products[i]=prod;else products.unshift(prod);}
  else products.unshift(prod);
  const ok=await saveData();
  if(ok){toast('تم حفظ العطر بنجاح');resetForm();showTab('products');}
  else{products=backup;}
}

function editProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  document.getElementById('editId').value=p.id;
  document.getElementById('formTitle').textContent='تعديل: '+p.name;
  document.getElementById('pName').value=p.name;
  document.getElementById('pCat').value=p.cat||'men';
  document.getElementById('pDesc').value=p.desc||'';
  document.getElementById('pDiscount').value=p.discount||0;
  document.getElementById('pShape').value=p.shape||'tall';
  document.getElementById('pFeatured').checked=!!p.featured;
  document.getElementById('pNew').checked=!!p.newArrival;
  document.getElementById('pImg').value=p.img||'';
  document.getElementById('sizesContainer').innerHTML='';
  (p.sizes||[{ml:'',price:p.price||''}]).forEach(s=>addSizeRow(s.ml,s.price));
  if(p.img){
    document.getElementById('previewImg').src=p.img;
    document.getElementById('previewBox').style.display='block';
    document.getElementById('uploadPlaceholder').style.display='none';
  }
  showTab('add');
}

function requestDelete(id){
  deleteTargetId=id;
  document.getElementById('confirmOverlay').classList.add('show');
}

function closeConfirm(){
  deleteTargetId=null;
  document.getElementById('confirmOverlay').classList.remove('show');
}

async function confirmDelete(){
  if(!deleteTargetId)return;
  const id=deleteTargetId;
  closeConfirm();
  const backup=[...products];
  products=products.filter(x=>x.id!==id);
  const ok=await saveData();
  if(!ok){products=backup;toast('فشل الحذف','error');}
  else{toast('تم الحذف');}
  renderTable();renderOverview();
}

function resetForm(){
  document.getElementById('editId').value='';
  document.getElementById('formTitle').textContent='إضافة عطر جديد';
  document.getElementById('pName').value='';
  document.getElementById('pDesc').value='';
  document.getElementById('pDiscount').value=0;
  document.getElementById('pImg').value='';
  document.getElementById('pFeatured').checked=false;
  document.getElementById('pNew').checked=false;
  document.getElementById('pShape').value='tall';
  document.getElementById('pCat').value='men';
  document.getElementById('sizesContainer').innerHTML='';
  addSizeRow();
  document.getElementById('uploadPlaceholder').style.display='block';
  document.getElementById('previewBox').style.display='none';
  document.getElementById('progressWrap').style.display='none';
  document.getElementById('progressBar').style.width='0%';
  document.getElementById('fileInput').value='';
}

function loadSettingsUI(){
  document.getElementById('sWhatsapp').value=settings.whatsapp||'';
  document.getElementById('sDelivery').value=settings.deliveryFee||5000;
  document.getElementById('sCurrency').value=settings.currency||'د.ع';
}

async function saveSettings(){
  const btn=document.getElementById('saveSettingsBtn');
  btn.disabled=true;
  const backup={...settings};
  settings.whatsapp=document.getElementById('sWhatsapp').value.trim();
  settings.deliveryFee=parseInt(document.getElementById('sDelivery').value)||5000;
  settings.currency=document.getElementById('sCurrency').value.trim()||'د.ع';
  const r=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+authToken},body:JSON.stringify({products,settings})});
  if(r.ok)toast('تم حفظ الإعدادات');
  else{settings=backup;loadSettingsUI();toast('فشل الحفظ — تأكد من GH_TOKEN','error');}
  btn.disabled=false;
}

async function saveData(){
  const btn=document.getElementById('saveBtn');
  if(btn){btn.disabled=true;btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';}
  try{
    const r=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+authToken},body:JSON.stringify({products,settings})});
    if(!r.ok){
      let msg='فشل الحفظ';
      try{
        const err=await r.json();
        msg=err.error||msg;
        if(err.details?.message)msg+='\\n'+err.details.message;
      }catch(e){}
      toast(msg,'error');
      return false;
    }
    return true;
  }catch(e){toast('خطأ في الشبكة: '+e.message,'error');return false;}
  finally{if(btn){btn.disabled=false;btn.innerHTML='<i class="fas fa-save"></i>حفظ العطر';}}
}

function toast(msg,type='success'){
  const t=document.createElement('div');
  t.className='toast '+type;
  t.innerHTML='<i class="fas fa-'+(type==='success'?'check-circle':'exclamation-circle')+'"></i><span>'+msg+'</span>';
  document.body.appendChild(t);
  setTimeout(()=>t.remove(),4000);
}

checkAuth();
</script>
</body>
</html>`;