// ═══════════════════════════════════════════════════════════
// كرار للعطور — واجهة المتجر (مطورة)
// ═══════════════════════════════════════════════════════════

export const STORE_HTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>كرار للعطور | وجهتك الرئيسة للعطور المطابقة</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Cormorant+Garamond:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<style>
*{margin:0;padding:0;box-sizing:border-box;scroll-behavior:smooth}
:root{
  --gold:#C9A96E;--gold-light:#E8D5B7;--gold-dark:#8B6914;
  --cream:#FAF8F3;--cream-2:#F5F0E8;--dark:#1A1208;--dark-2:#2D2010;
  --text:#3D2C0E;--muted:#8B7355;--white:#FFFFFF;
  --red:#C0392B;--green:#1A6B3A;
  --font-ar:'Noto Naskh Arabic',serif;
  --font-en:'Cormorant Garamond',serif;
  --shadow:0 4px 24px rgba(139,105,20,0.12);
  --shadow-lg:0 12px 48px rgba(139,105,20,0.2);
  --radius:16px;
}
body{font-family:var(--font-ar);background:var(--cream);color:var(--text);overflow-x:hidden}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:var(--cream-2)}
::-webkit-scrollbar-thumb{background:var(--gold);border-radius:4px}

/* CANVAS */
#bgCanvas{position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0.6}
.z1{position:relative;z-index:1}

/* HEADER */
.header{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(250,248,243,0.92);backdrop-filter:blur(16px);border-bottom:1px solid rgba(201,169,110,0.2);transition:all 0.3s}
.header.scrolled{box-shadow:0 2px 20px rgba(139,105,20,0.1)}
.header-inner{max-width:1280px;margin:0 auto;padding:0 24px;height:72px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.logo{display:flex;align-items:center;gap:14px;text-decoration:none}
.logo-icon{width:48px;height:48px;background:linear-gradient(145deg,var(--gold-light),var(--gold));border-radius:14px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(201,169,110,0.35)}
.logo-icon i{color:var(--dark);font-size:20px}
.logo-text h1{font-family:var(--font-en);font-size:22px;font-weight:600;color:var(--gold-dark);letter-spacing:0.05em;line-height:1.1}
.logo-text p{font-size:10px;color:var(--muted);letter-spacing:0.15em;margin-top:1px}
nav{display:flex;align-items:center;gap:4px}
.nav-btn{padding:8px 18px;border-radius:40px;border:none;background:transparent;font-family:var(--font-ar);font-size:13px;font-weight:600;color:var(--muted);cursor:pointer;transition:all 0.2s}
.nav-btn:hover,.nav-btn.active{background:rgba(201,169,110,0.15);color:var(--gold-dark)}
.header-actions{display:flex;align-items:center;gap:6px}
.search-toggle{width:42px;height:42px;border-radius:12px;border:none;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.2s;color:var(--gold-dark)}
.search-toggle:hover{background:rgba(201,169,110,0.1)}
.search-toggle i{font-size:16px}
.cart-btn{position:relative;width:42px;height:42px;border-radius:12px;border:none;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.2s}
.cart-btn:hover{background:rgba(201,169,110,0.1)}
.cart-btn i{font-size:17px;color:var(--gold-dark)}
.cart-count{position:absolute;top:-2px;right:-2px;background:var(--red);color:#fff;font-size:9px;font-weight:700;width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;display:none;font-family:sans-serif;animation:popIn 0.3s cubic-bezier(0.16,1,0.3,1)}
.mob-menu-btn{display:none;width:42px;height:42px;border-radius:12px;border:none;background:transparent;cursor:pointer;align-items:center;justify-content:center}
.mob-menu-btn i{font-size:17px;color:var(--gold-dark)}
.mob-nav{display:none;border-top:1px solid rgba(201,169,110,0.15);background:rgba(250,248,243,0.97);padding:12px 16px;flex-wrap:wrap;gap:8px}
.mob-nav .nav-btn{padding:8px 16px;background:rgba(201,169,110,0.1);border-radius:24px;color:var(--text)}

/* SEARCH BAR */
.search-bar{max-width:1280px;margin:0 auto;padding:0 24px;max-height:0;overflow:hidden;transition:max-height 0.35s cubic-bezier(0.16,1,0.3,1),padding 0.35s}
.search-bar.open{max-height:60px;padding:0 24px 12px}
.search-inner{position:relative}
.search-inner input{width:100%;padding:12px 44px 12px 16px;border:1.5px solid rgba(201,169,110,0.25);border-radius:12px;font-family:var(--font-ar);font-size:14px;background:var(--white);color:var(--text);outline:none;transition:border-color 0.2s,box-shadow 0.2s}
.search-inner input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,169,110,0.1)}
.search-inner i{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:14px}
.search-clear{position:absolute;left:14px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;color:var(--muted);font-size:14px;display:none;padding:4px;transition:color 0.15s}
.search-clear:hover{color:var(--red)}

/* HERO */
.hero{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:90px 24px 60px;position:relative;overflow:hidden}
.hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,169,110,0.08) 0%, transparent 70%)}
.hero-content{text-align:center;max-width:720px;position:relative;z-index:1}
.hero-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 20px;border:1px solid rgba(201,169,110,0.4);border-radius:40px;font-size:12px;color:var(--muted);margin-bottom:32px;background:rgba(201,169,110,0.05);animation:fadeUp 0.6s 0.2s both}
.hero-badge i{color:var(--gold);font-size:10px}
.hero-icon{width:96px;height:96px;margin:0 auto 28px;background:linear-gradient(145deg,rgba(232,213,183,0.6),rgba(201,169,110,0.3));border-radius:28px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 32px rgba(201,169,110,0.25),inset 0 1px 0 rgba(255,255,255,0.6);animation:float 5s ease-in-out infinite}
.hero-icon i{font-size:42px;background:linear-gradient(135deg,var(--gold-dark),var(--gold));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero h1{font-family:var(--font-en);font-size:clamp(52px,8vw,90px);font-weight:300;color:var(--dark);line-height:0.9;margin-bottom:8px;letter-spacing:-0.01em;animation:fadeUp 0.6s 0.3s both}
.hero h1 span{background:linear-gradient(135deg,var(--gold-dark),var(--gold));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;font-weight:500}
.hero-sub{font-size:20px;color:var(--gold-dark);font-weight:600;margin:12px 0 16px;animation:fadeUp 0.6s 0.4s both}
.hero-desc{font-size:15px;color:var(--muted);line-height:1.8;max-width:480px;margin:0 auto 40px;animation:fadeUp 0.6s 0.5s both}
.hero-cta{display:inline-flex;align-items:center;gap:12px;padding:16px 36px;background:linear-gradient(135deg,var(--gold-dark),var(--gold));color:var(--white);border-radius:50px;border:none;font-family:var(--font-ar);font-size:16px;font-weight:700;cursor:pointer;transition:all 0.3s;box-shadow:0 8px 24px rgba(139,105,20,0.35);animation:fadeUp 0.6s 0.6s both}
.hero-cta:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(139,105,20,0.45)}
.hero-cta i{animation:bounce 2s infinite}
.hero-stats{display:flex;justify-content:center;gap:48px;margin-top:56px;padding-top:40px;border-top:1px solid rgba(201,169,110,0.2);animation:fadeUp 0.6s 0.7s both}
.stat{text-align:center}
.stat-num{font-family:var(--font-en);font-size:28px;font-weight:300;color:var(--gold-dark)}
.stat-label{font-size:11px;color:var(--muted);margin-top:2px}

/* SECTION */
.section{padding:80px 24px}
.section-inner{max-width:1280px;margin:0 auto}
.section-head{text-align:center;margin-bottom:56px}
.section-head h2{font-family:var(--font-en);font-size:clamp(32px,4vw,48px);font-weight:300;color:var(--dark);margin-bottom:12px}
.section-head h2 span{background:linear-gradient(135deg,var(--gold-dark),var(--gold));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;font-weight:500}
.section-line{width:60px;height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent);margin:0 auto;border-radius:2px}

/* FILTERS */
.filter-bar{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin-bottom:40px}
.filter-btn{padding:9px 22px;border-radius:40px;border:1.5px solid rgba(201,169,110,0.3);background:transparent;font-family:var(--font-ar);font-size:13px;font-weight:600;color:var(--muted);cursor:pointer;transition:all 0.2s}
.filter-btn:hover{border-color:var(--gold);color:var(--gold-dark)}
.filter-btn.active{background:linear-gradient(135deg,var(--gold-dark),var(--gold));border-color:transparent;color:var(--white);box-shadow:0 4px 16px rgba(139,105,20,0.3)}

/* PRODUCTS GRID */
.products-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px}

/* PRODUCT CARD */
.product-card{background:var(--white);border-radius:20px;overflow:hidden;border:1px solid rgba(201,169,110,0.12);box-shadow:var(--shadow);transition:all 0.4s cubic-bezier(0.16,1,0.3,1);cursor:pointer}
.product-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-lg);border-color:rgba(201,169,110,0.3)}
.card-img{position:relative;height:240px;overflow:hidden;background:linear-gradient(145deg,var(--cream-2),rgba(201,169,110,0.06))}
.card-img img{width:100%;height:100%;object-fit:cover;transition:transform 0.6s cubic-bezier(0.16,1,0.3,1)}
.product-card:hover .card-img img{transform:scale(1.08)}
.card-img-placeholder{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
.card-img-placeholder i{font-size:52px;color:rgba(201,169,110,0.25)}
.card-img-placeholder span{font-size:11px;color:var(--muted);letter-spacing:0.08em}
.card-overlay{position:absolute;inset:0;background:rgba(26,18,8,0.4);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity 0.3s}
.product-card:hover .card-overlay{opacity:1}
.card-overlay-btn{padding:10px 22px;background:var(--white);color:var(--gold-dark);border-radius:10px;font-family:var(--font-ar);font-size:13px;font-weight:700;border:none;cursor:pointer;display:flex;align-items:center;gap:6px;transform:translateY(10px);transition:transform 0.3s}
.product-card:hover .card-overlay-btn{transform:translateY(0)}
.badge-discount{position:absolute;top:12px;right:12px;background:linear-gradient(135deg,#C0392B,#E74C3C);color:#fff;padding:4px 12px;border-radius:20px;font-size:11px;font-weight:700;box-shadow:0 2px 8px rgba(192,57,43,0.4)}
.badge-new{position:absolute;top:12px;left:12px;background:linear-gradient(135deg,var(--green),#27AE60);color:#fff;padding:4px 12px;border-radius:20px;font-size:11px;font-weight:700}
.card-body{padding:18px 20px 20px}
.card-cat{display:inline-flex;align-items:center;gap:5px;padding:4px 12px;border-radius:20px;font-size:11px;font-weight:700;margin-bottom:10px}
.cat-men{background:rgba(44,62,80,0.08);color:#2C3E50}
.cat-women{background:rgba(180,100,160,0.1);color:#8E3A7A}
.cat-unisex{background:rgba(201,169,110,0.12);color:var(--gold-dark)}
.cat-identical{background:rgba(26,107,58,0.1);color:var(--green)}
.card-name{font-size:16px;font-weight:700;color:var(--dark);line-height:1.4;margin-bottom:12px;min-height:44px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card-desc{font-size:12px;color:var(--muted);line-height:1.6;margin-bottom:10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sizes-row{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.size-chip{padding:5px 12px;border-radius:8px;border:1.5px solid rgba(201,169,110,0.25);background:transparent;font-family:var(--font-ar);font-size:12px;font-weight:600;color:var(--muted);cursor:pointer;transition:all 0.15s}
.size-chip.active,.size-chip:hover{background:linear-gradient(135deg,var(--gold-dark),var(--gold));border-color:transparent;color:#fff}
.card-price{display:flex;align-items:baseline;gap:8px;margin-bottom:14px}
.price-old{font-size:13px;color:var(--muted);text-decoration:line-through;font-family:var(--font-en)}
.price-cur{font-family:var(--font-en);font-size:26px;font-weight:300;color:var(--gold-dark)}
.price-cur.discounted{color:var(--red)}
.price-unit{font-size:11px;color:var(--muted)}
.add-btn{width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(135deg,var(--gold-dark),var(--gold));color:var(--white);font-family:var(--font-ar);font-size:14px;font-weight:700;cursor:pointer;transition:all 0.2s;display:flex;align-items:center;justify-content:center;gap:8px}
.add-btn:hover{box-shadow:0 4px 16px rgba(139,105,20,0.4);transform:translateY(-1px)}
.add-btn:active{transform:scale(0.98)}
.add-btn.added{background:linear-gradient(135deg,var(--green),#27AE60)}
.add-btn i{font-size:13px}

/* PRODUCT DETAIL MODAL */
.modal-overlay{position:fixed;inset:0;z-index:250;background:rgba(0,0,0,0.5);backdrop-filter:blur(6px);display:none;opacity:0;transition:opacity 0.3s}
.modal-overlay.show{opacity:1}
.modal-content{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) scale(0.9);z-index:251;background:var(--white);border-radius:24px;width:min(600px,92vw);max-height:85vh;overflow-y:auto;box-shadow:0 24px 64px rgba(0,0,0,0.2);opacity:0;transition:all 0.35s cubic-bezier(0.16,1,0.3,1)}
.modal-content.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
.modal-close{position:absolute;top:16px;left:16px;width:36px;height:36px;border-radius:10px;border:none;background:rgba(201,169,110,0.1);cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:5;transition:background 0.2s}
.modal-close:hover{background:rgba(201,169,110,0.2)}
.modal-close i{color:var(--muted)}
.modal-img{width:100%;height:300px;overflow:hidden;border-radius:24px 24px 0 0;background:linear-gradient(145deg,var(--cream-2),rgba(201,169,110,0.06));display:flex;align-items:center;justify-content:center}
.modal-img img{width:100%;height:100%;object-fit:cover}
.modal-img i{font-size:80px;color:rgba(201,169,110,0.2)}
.modal-body{padding:28px}
.modal-cat{display:inline-flex;align-items:center;gap:5px;padding:5px 14px;border-radius:20px;font-size:12px;font-weight:700;margin-bottom:12px}
.modal-name{font-size:24px;font-weight:700;color:var(--dark);line-height:1.4;margin-bottom:8px}
.modal-desc{font-size:14px;color:var(--muted);line-height:1.8;margin-bottom:20px}
.modal-sizes{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.modal-size-chip{padding:8px 18px;border-radius:10px;border:1.5px solid rgba(201,169,110,0.25);background:transparent;font-family:var(--font-ar);font-size:14px;font-weight:600;color:var(--muted);cursor:pointer;transition:all 0.15s}
.modal-size-chip.active{background:linear-gradient(135deg,var(--gold-dark),var(--gold));border-color:transparent;color:#fff}
.modal-price-row{display:flex;align-items:baseline;gap:10px;margin-bottom:20px}
.modal-price-old{font-size:16px;color:var(--muted);text-decoration:line-through;font-family:var(--font-en)}
.modal-price-cur{font-family:var(--font-en);font-size:36px;font-weight:300;color:var(--gold-dark)}
.modal-price-cur.discounted{color:var(--red)}
.modal-price-unit{font-size:13px;color:var(--muted)}
.modal-add-btn{width:100%;padding:16px;border-radius:14px;border:none;background:linear-gradient(135deg,var(--gold-dark),var(--gold));color:var(--white);font-family:var(--font-ar);font-size:16px;font-weight:700;cursor:pointer;transition:all 0.2s;display:flex;align-items:center;justify-content:center;gap:10px}
.modal-add-btn:hover{box-shadow:0 6px 20px rgba(139,105,20,0.4);transform:translateY(-1px)}

/* EMPTY */
.empty-state{grid-column:1/-1;text-align:center;padding:80px 20px}
.empty-state i{font-size:64px;color:rgba(201,169,110,0.2);margin-bottom:16px;display:block}
.empty-state p{font-size:18px;color:var(--muted)}

/* CART */
.cart-overlay{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,0.35);backdrop-filter:blur(4px);display:none}
.cart-sidebar{position:fixed;top:0;right:-100%;height:100%;width:min(420px,100vw);background:var(--white);z-index:201;box-shadow:-8px 0 32px rgba(0,0,0,0.12);display:flex;flex-direction:column;transition:right 0.45s cubic-bezier(0.16,1,0.3,1)}
.cart-sidebar.open{right:0}
.cart-header{padding:20px 24px;border-bottom:1px solid rgba(201,169,110,0.15);display:flex;align-items:center;justify-content:space-between}
.cart-title{font-size:20px;font-weight:700;color:var(--dark);display:flex;align-items:center;gap:10px}
.cart-title i{color:var(--gold)}
.cart-close{width:36px;height:36px;border-radius:10px;border:none;background:rgba(201,169,110,0.1);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.2s}
.cart-close:hover{background:rgba(201,169,110,0.2)}
.cart-close i{color:var(--muted)}
.cart-items{flex:1;overflow-y:auto;padding:16px 20px}
.cart-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center}
.cart-empty i{font-size:56px;color:rgba(201,169,110,0.2);margin-bottom:12px}
.cart-empty p{color:var(--muted);font-size:16px}
.cart-item{display:flex;gap:12px;padding:14px;background:var(--cream);border-radius:14px;margin-bottom:10px;border:1px solid rgba(201,169,110,0.1);animation:slideIn 0.3s ease-out}
.ci-img{width:60px;height:60px;border-radius:10px;overflow:hidden;flex-shrink:0;background:rgba(201,169,110,0.08);display:flex;align-items:center;justify-content:center}
.ci-img img{width:100%;height:100%;object-fit:cover}
.ci-img i{font-size:22px;color:rgba(201,169,110,0.3)}
.ci-body{flex:1;min-width:0}
.ci-name{font-size:14px;font-weight:700;color:var(--dark);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci-size{font-size:12px;color:var(--muted);margin-top:2px}
.ci-row{display:flex;align-items:center;justify-content:space-between;margin-top:8px}
.qty-ctrl{display:flex;align-items:center;gap:0;background:var(--white);border-radius:8px;border:1px solid rgba(201,169,110,0.2)}
.qty-btn{width:28px;height:28px;border:none;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--gold-dark);font-weight:700;font-size:15px;transition:background 0.15s}
.qty-btn:hover{background:rgba(201,169,110,0.1);border-radius:7px}
.qty-num{font-size:13px;font-weight:700;color:var(--dark);min-width:24px;text-align:center}
.ci-price{font-family:var(--font-en);font-size:15px;font-weight:500;color:var(--gold-dark)}
.ci-del{background:none;border:none;cursor:pointer;color:rgba(201,169,110,0.4);padding:4px;transition:color 0.15s;align-self:flex-start}
.ci-del:hover{color:var(--red)}
.cart-footer{border-top:1px solid rgba(201,169,110,0.15);padding:20px 24px;background:rgba(250,248,243,0.8)}
.cart-row{display:flex;justify-content:space-between;font-size:14px;color:var(--muted);margin-bottom:8px}
.cart-total{display:flex;justify-content:space-between;font-size:20px;font-weight:700;color:var(--dark);padding-top:12px;border-top:1px solid rgba(201,169,110,0.2)}
.cart-total span:last-child{font-family:var(--font-en);color:var(--gold-dark)}
.wa-btn{width:100%;margin-top:16px;padding:15px;border-radius:14px;border:none;background:#25D366;color:#fff;font-family:var(--font-ar);font-size:16px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;transition:all 0.2s;box-shadow:0 4px 16px rgba(37,211,102,0.35)}
.wa-btn:hover{background:#1ebe5d;box-shadow:0 6px 20px rgba(37,211,102,0.45)}
.wa-btn i{font-size:22px}

/* FLOATING WHATSAPP */
.wa-float{position:fixed;bottom:24px;left:24px;z-index:90;width:56px;height:56px;border-radius:50%;background:#25D366;color:#fff;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(37,211,102,0.4);transition:all 0.3s;font-size:26px}
.wa-float:hover{transform:scale(1.1);box-shadow:0 6px 24px rgba(37,211,102,0.5)}
.wa-float-tooltip{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:var(--dark);color:#fff;font-size:12px;padding:6px 12px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity 0.2s}
.wa-float:hover .wa-float-tooltip{opacity:1}

/* SCROLL TOP */
.scroll-top{position:fixed;bottom:24px;right:24px;z-index:90;width:44px;height:44px;border-radius:50%;background:var(--white);color:var(--gold-dark);border:1.5px solid rgba(201,169,110,0.3);cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow);transition:all 0.3s;opacity:0;pointer-events:none;transform:translateY(10px)}
.scroll-top.show{opacity:1;pointer-events:auto;transform:translateY(0)}
.scroll-top:hover{background:var(--gold);color:#fff;border-color:var(--gold)}

/* TOAST */
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:300;display:flex;align-items:center;gap:10px;padding:14px 24px;border-radius:14px;background:var(--green);color:#fff;font-size:14px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.15);animation:slideUp 0.35s cubic-bezier(0.16,1,0.3,1);white-space:nowrap}
.toast i{font-size:16px}

/* FOOTER */
footer{background:var(--dark);color:rgba(255,255,255,0.6);padding:60px 24px 32px;text-align:center}
.footer-logo{display:inline-flex;align-items:center;gap:12px;margin-bottom:16px}
.footer-logo-icon{width:44px;height:44px;background:rgba(201,169,110,0.15);border-radius:12px;display:flex;align-items:center;justify-content:center}
.footer-logo-icon i{color:var(--gold);font-size:18px}
.footer-logo h3{font-family:var(--font-en);font-size:20px;font-weight:300;color:var(--gold-light);letter-spacing:0.08em}
.footer-desc{font-size:13px;color:rgba(255,255,255,0.35);margin-bottom:24px}
.footer-links{display:flex;justify-content:center;gap:20px;margin-bottom:24px;flex-wrap:wrap}
.footer-links a{color:rgba(255,255,255,0.5);text-decoration:none;font-size:13px;transition:color 0.2s;display:flex;align-items:center;gap:6px}
.footer-links a:hover{color:var(--gold)}
.footer-divider{border:none;border-top:1px solid rgba(255,255,255,0.06);margin-bottom:20px}
.footer-credit{font-size:12px;color:rgba(255,255,255,0.25)}
.footer-credit a{color:var(--gold);text-decoration:none;font-weight:700}
.footer-credit a:hover{text-decoration:underline}

/* ANIMATIONS */
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}}
@keyframes slideUp{from{opacity:0;transform:translate(-50%,20px)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
@keyframes popIn{from{transform:scale(0)}to{transform:scale(1)}}
.fade-up{animation:fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both}

/* RESPONSIVE */
@media(max-width:768px){
  nav{display:none}
  .mob-menu-btn{display:flex}
  .hero-stats{gap:24px}
  .hero h1{font-size:52px}
  .products-grid{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}
  .section{padding:60px 16px}
  .modal-content{width:95vw;max-height:90vh}
  .modal-img{height:220px}
}
@media(max-width:480px){
  .products-grid{grid-template-columns:1fr}
  .hero-stats{gap:16px}
  .modal-body{padding:20px}
  .modal-name{font-size:20px}
}
</style>
</head>
<body>
<canvas id="bgCanvas"></canvas>
<div class="z1">

<!-- HEADER -->
<header class="header" id="header">
  <div class="header-inner">
    <a href="/" class="logo">
      <div class="logo-icon"><i class="fas fa-flask"></i></div>
      <div class="logo-text">
        <h1>Karrar Perfumes</h1>
        <p>كرار للعطور المطابقة</p>
      </div>
    </a>
    <nav id="mainNav">
      <button class="nav-btn active" onclick="filterProducts('all');setNavActive(this)" data-cat="all">الكل</button>
      <button class="nav-btn" onclick="filterProducts('men');setNavActive(this)" data-cat="men">رجالية</button>
      <button class="nav-btn" onclick="filterProducts('women');setNavActive(this)" data-cat="women">نسائية</button>
      <button class="nav-btn" onclick="filterProducts('identical');setNavActive(this)" data-cat="identical">مطابقة</button>
      <button class="nav-btn" onclick="filterProducts('new');setNavActive(this)" data-cat="new">جديد</button>
    </nav>
    <div class="header-actions">
      <button class="search-toggle" onclick="toggleSearch()" aria-label="بحث">
        <i class="fas fa-search"></i>
      </button>
      <button class="cart-btn" onclick="toggleCart()" aria-label="السلة">
        <i class="fas fa-shopping-bag"></i>
        <span class="cart-count" id="cartCount">0</span>
      </button>
      <button class="mob-menu-btn" onclick="document.getElementById('mobNav').style.display=document.getElementById('mobNav').style.display==='flex'?'none':'flex'" aria-label="القائمة">
        <i class="fas fa-bars"></i>
      </button>
    </div>
  </div>
  <div class="search-bar" id="searchBar">
    <div class="search-inner">
      <i class="fas fa-search"></i>
      <input type="text" id="searchInput" placeholder="ابحث عن عطر..." oninput="handleSearch(this.value)">
      <button class="search-clear" id="searchClear" onclick="clearSearch()"><i class="fas fa-times"></i></button>
    </div>
  </div>
  <div class="mob-nav" id="mobNav" style="display:none">
    <button class="nav-btn" onclick="filterProducts('all');closeMobNav()">الكل</button>
    <button class="nav-btn" onclick="filterProducts('men');closeMobNav()">رجالية</button>
    <button class="nav-btn" onclick="filterProducts('women');closeMobNav()">نسائية</button>
    <button class="nav-btn" onclick="filterProducts('identical');closeMobNav()">مطابقة</button>
    <button class="nav-btn" onclick="filterProducts('new');closeMobNav()">جديد</button>
  </div>
</header>

<!-- HERO -->
<section class="hero">
  <div class="hero-bg"></div>
  <div class="hero-content">
    <div class="hero-badge"><i class="fas fa-star"></i><span>عطور مطابقة لأشهر الماركات العالمية</span></div>
    <div class="hero-icon"><i class="fas fa-flask"></i></div>
    <h1>كرار<br><span>للعطور</span></h1>
    <p class="hero-sub">وجهتك الرئيسة للعطور المطابقة</p>
    <p class="hero-desc">نقدم لك تجربة فاخرة بروائح مطابقة لأشهر العطور العالمية بجودة استثنائية وأسعار تنافسية</p>
    <button class="hero-cta" onclick="document.getElementById('productsSection').scrollIntoView({behavior:'smooth'})">
      <span>تسوق الآن</span><i class="fas fa-chevron-down"></i>
    </button>
    <div class="hero-stats">
      <div class="stat"><div class="stat-num" id="statCount">0</div><div class="stat-label">عطر متوفر</div></div>
      <div class="stat"><div class="stat-num">100%</div><div class="stat-label">جودة مضمونة</div></div>
      <div class="stat"><div class="stat-num">★ 5</div><div class="stat-label">تقييم الزبائن</div></div>
    </div>
  </div>
</section>

<!-- PRODUCTS -->
<section id="productsSection" class="section">
  <div class="section-inner">
    <div class="section-head">
      <h2>مجموعتنا <span>المميزة</span></h2>
      <div class="section-line"></div>
    </div>
    <div class="filter-bar">
      <button class="filter-btn active" onclick="filterProducts('all');setFilterActive(this)">الجميع</button>
      <button class="filter-btn" onclick="filterProducts('men');setFilterActive(this)">رجالية</button>
      <button class="filter-btn" onclick="filterProducts('women');setFilterActive(this)">نسائية</button>
      <button class="filter-btn" onclick="filterProducts('unisex');setFilterActive(this)">للجنسين</button>
      <button class="filter-btn" onclick="filterProducts('identical');setFilterActive(this)">مطابقة</button>
      <button class="filter-btn" onclick="filterProducts('new');setFilterActive(this)">وصل حديثاً</button>
    </div>
    <div class="products-grid" id="productsGrid"></div>
  </div>
</section>

<!-- PRODUCT DETAIL MODAL -->
<div class="modal-overlay" id="modalOverlay" onclick="closeModal()"></div>
<div class="modal-content" id="modalContent">
  <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
  <div class="modal-img" id="modalImg"></div>
  <div class="modal-body" id="modalBody"></div>
</div>

<!-- CART OVERLAY & SIDEBAR -->
<div class="cart-overlay" id="cartOverlay" onclick="toggleCart()"></div>
<aside class="cart-sidebar" id="cartSidebar">
  <div class="cart-header">
    <div class="cart-title"><i class="fas fa-shopping-bag"></i>سلة التسوق</div>
    <button class="cart-close" onclick="toggleCart()"><i class="fas fa-times"></i></button>
  </div>
  <div class="cart-items" id="cartItemsWrapper" style="display:none"></div>
  <div class="cart-empty" id="cartEmptyState">
    <i class="fas fa-shopping-bag"></i>
    <p>السلة فارغة</p>
  </div>
  <div class="cart-footer" id="cartFooter" style="display:none">
    <div class="cart-row"><span>المجموع الفرعي</span><span id="cartSubtotal" style="font-family:var(--font-en)">0</span></div>
    <div class="cart-row"><span>التوصيل</span><span id="cartDelivery" style="font-family:var(--font-en)">5,000 د.ع</span></div>
    <div class="cart-total"><span>الإجمالي</span><span id="cartTotal">5,000 د.ع</span></div>
    <button class="wa-btn" onclick="checkoutWhatsApp()">
      <i class="fab fa-whatsapp"></i><span>اطلب عبر واتساب</span>
    </button>
  </div>
</aside>

<!-- FOOTER -->
<footer>
  <div class="footer-logo">
    <div class="footer-logo-icon"><i class="fas fa-flask"></i></div>
    <h3>Karrar Perfumes</h3>
  </div>
  <p class="footer-desc">أرقى العطور المطابقة بجودة عالية وأسعار تنافسية</p>
  <div class="footer-links">
    <a href="#productsSection"><i class="fas fa-boxes"></i>المنتجات</a>
    <a href="https://wa.me/" target="_blank"><i class="fab fa-whatsapp"></i>واتساب</a>
    <a href="https://www.instagram.com/_444k/?hl=ar" target="_blank"><i class="fab fa-instagram"></i>انستغرام</a>
  </div>
  <hr class="footer-divider">
  <p class="footer-credit">صنع بـ ♥ بواسطة <a href="https://www.instagram.com/_444k/?hl=ar" target="_blank">_444k</a></p>
</footer>
</div>

<!-- FLOATING WHATSAPP -->
<button class="wa-float" id="waFloat" onclick="openWhatsApp()" style="display:none">
  <i class="fab fa-whatsapp"></i>
  <span class="wa-float-tooltip">تواصل معنا</span>
</button>

<!-- SCROLL TOP -->
<button class="scroll-top" id="scrollTop" onclick="window.scrollTo({top:0,behavior:'smooth'})">
  <i class="fas fa-chevron-up"></i>
</button>

<script>
const DELIVERY=5000;
let allProducts=[],storeSettings={whatsapp:'',deliveryFee:DELIVERY,currency:'د.ع'};
let cart=[];let selectedSizes={};let currentFilter='all';let searchQuery='';let modalSelectedSize={};

try{cart=JSON.parse(localStorage.getItem('kerrar_cart')||'[]')}catch(e){cart=[]}

// Canvas BG
const canvas=document.getElementById('bgCanvas'),ctx=canvas.getContext('2d');
const drops=[];
const symbols=['✦','◈','◉','◌','❋','✿','⬡','⟡'];
function resizeCanvas(){canvas.width=innerWidth;canvas.height=innerHeight}
class Drop{
  constructor(init){
    this.x=Math.random()*canvas.width;
    this.y=init?Math.random()*canvas.height:-50;
    this.speed=0.12+Math.random()*0.3;
    this.drift=(Math.random()-0.5)*0.15;
    this.sym=symbols[Math.floor(Math.random()*symbols.length)];
    this.size=10+Math.random()*16;
    this.op=0.02+Math.random()*0.06;
    this.rot=Math.random()*Math.PI*2;
    this.rotS=(Math.random()-0.5)*0.004;
  }
  update(){this.y+=this.speed;this.x+=this.drift;this.rot+=this.rotS;if(this.y>canvas.height+60)this.reset()}
  reset(){this.x=Math.random()*canvas.width;this.y=-50}
  draw(){ctx.save();ctx.translate(this.x,this.y);ctx.rotate(this.rot);ctx.font=this.size+'px serif';ctx.fillStyle='rgba(201,169,110,'+this.op+')';ctx.textAlign='center';ctx.fillText(this.sym,0,0);ctx.restore()}
}
resizeCanvas();
for(let i=0;i<35;i++)drops.push(new Drop(true));
function animBG(){ctx.clearRect(0,0,canvas.width,canvas.height);drops.forEach(d=>{d.update();d.draw()});requestAnimationFrame(animBG)}
window.addEventListener('resize',resizeCanvas);
animBG();

// Scroll effects
window.addEventListener('scroll',function(){
  const h=document.getElementById('header');
  const st=document.getElementById('scrollTop');
  const wf=document.getElementById('waFloat');
  if(window.scrollY>80)h.classList.add('scrolled');else h.classList.remove('scrolled');
  if(window.scrollY>400){st.classList.add('show');wf.style.display='flex';}else{st.classList.remove('show');wf.style.display='none';}
});

async function loadProducts(){
  try{
    const r=await fetch('/api/get-products');
    if(!r.ok)throw 0;
    const d=await r.json();
    allProducts=d.products||[];
    if(d.settings)storeSettings={...storeSettings,...d.settings};
    document.getElementById('statCount').textContent=allProducts.length;
    renderProducts();
  }catch(e){
    renderProducts();
  }
}

function getFiltered(){
  let list=allProducts;
  if(currentFilter==='new')list=list.filter(p=>p.newArrival);
  else if(currentFilter!=='all')list=list.filter(p=>p.cat===currentFilter);
  if(searchQuery){
    const q=searchQuery.toLowerCase();
    list=list.filter(p=>p.name.toLowerCase().includes(q)||(p.desc&&p.desc.toLowerCase().includes(q)));
  }
  return list;
}

const catLabel={men:'رجالي',women:'نسائي',unisex:'للجنسين',identical:'مطابقة'};
const catClass={men:'cat-men',women:'cat-women',unisex:'cat-unisex',identical:'cat-identical'};
const catIcon={men:'fas fa-mars',women:'fas fa-venus',unisex:'fas fa-venus-mars',identical:'fas fa-copy'};

function renderProducts(){
  const list=getFiltered(),grid=document.getElementById('productsGrid');
  if(!list.length){
    grid.innerHTML='<div class="empty-state"><i class="fas fa-flask"></i><p>'+(searchQuery?'لا توجد نتائج لـ"'+searchQuery+'"':'سيتم إضافة عطور قريباً')+'</p></div>';
    return;
  }
  grid.innerHTML=list.map(function(p,i){
    const si=selectedSizes[p.id]||0;
    const sz=(p.sizes&&p.sizes[si])||{price:p.price||0,ml:0};
    const hasDiscount=p.discount>0;
    const finalPrice=hasDiscount?Math.round(sz.price*(1-p.discount/100)):sz.price;
    const sizesHTML=p.sizes&&p.sizes.length>1
      ?'<div class="sizes-row">'+p.sizes.map(function(s,si2){return '<button class="size-chip '+(si2===si?'active':'')+'" onclick="event.stopPropagation();selectSize(\\''+p.id+'\\','+si2+')">'+s.ml+' مل</button>';}).join('')+'</div>'
      :'';
    return '<div class="product-card fade-up" style="animation-delay:'+i*0.06+'s" onclick="openModal(\\''+p.id+'\\')">'
      +'<div class="card-img">'
      +(hasDiscount?'<span class="badge-discount">-'+p.discount+'%</span>':'')
      +(p.newArrival?'<span class="badge-new"><i class="fas fa-bolt" style="margin-left:4px"></i>جديد</span>':'')
      +(p.img?'<img src="'+p.img+'" alt="'+p.name+'" loading="lazy">':'<div class="card-img-placeholder"><i class="fas fa-flask"></i><span>KARRAR</span></div>')
      +'<div class="card-overlay"><button class="card-overlay-btn" onclick="event.stopPropagation();openModal(\\''+p.id+'\\')"><i class="fas fa-eye"></i> عرض التفاصيل</button></div>'
      +'</div>'
      +'<div class="card-body">'
      +'<span class="card-cat '+(catClass[p.cat]||'cat-unisex')+'">'
      +'<i class="'+(catIcon[p.cat]||'fas fa-circle')+'" style="font-size:10px"></i>'
      +(catLabel[p.cat]||p.cat)
      +'</span>'
      +'<div class="card-name">'+p.name+'</div>'
      +(p.desc?'<div class="card-desc">'+p.desc+'</div>':'')
      +sizesHTML
      +'<div class="card-price" id="price-'+p.id+'">'
      +(hasDiscount?'<span class="price-old">'+fmt(sz.price)+'</span>':'')
      +'<span class="price-cur '+(hasDiscount?'discounted':'')+'">'+fmt(finalPrice)+'</span>'
      +'<span class="price-unit">'+(storeSettings.currency||'د.ع')+'</span>'
      +'</div>'
      +'<button class="add-btn" id="addBtn-'+p.id+'" onclick="event.stopPropagation();addToCart(\\''+p.id+'\\')">'
      +'<i class="fas fa-plus"></i><span>أضف للسلة</span>'
      +'</button>'
      +'</div></div>';
  }).join('');
}

function selectSize(pid,si){
  selectedSizes[pid]=si;
  const p=allProducts.find(x=>x.id===pid);
  if(!p?.sizes?.[si])return;
  const sz=p.sizes[si],hasD=p.discount>0,fp=hasD?Math.round(sz.price*(1-p.discount/100)):sz.price;
  const el=document.getElementById('price-'+pid);
  if(el)el.innerHTML=(hasD?'<span class="price-old">'+fmt(sz.price)+'</span>':'')+
    '<span class="price-cur '+(hasD?'discounted':'')+'" >'+fmt(fp)+'</span>'+
    '<span class="price-unit">'+(storeSettings.currency||'د.ع')+'</span>';
  renderProducts();
}

function openModal(pid){
  const p=allProducts.find(x=>x.id===pid);if(!p)return;
  modalSelectedSize[pid]=modalSelectedSize[pid]||0;
  const si=modalSelectedSize[pid];
  const sz=(p.sizes&&p.sizes[si])||{price:p.price||0,ml:0};
  const hasD=p.discount>0,fp=hasD?Math.round(sz.price*(1-p.discount/100)):sz.price;
  const cur=storeSettings.currency||'د.ع';
  // Image
  document.getElementById('modalImg').innerHTML=p.img?'<img src="'+p.img+'" alt="'+p.name+'">':'<i class="fas fa-flask"></i>';
  // Body
  const sizesHTML=p.sizes&&p.sizes.length>1
    ?'<div class="modal-sizes">'+p.sizes.map(function(s,si2){return '<button class="modal-size-chip '+(si2===si?'active':'')+'" onclick="selectModalSize(\\''+p.id+'\\','+si2+')">'+s.ml+' مل</button>';}).join('')+'</div>'
    :'';
  document.getElementById('modalBody').innerHTML=
    '<span class="modal-cat '+(catClass[p.cat]||'cat-unisex')+'"><i class="'+(catIcon[p.cat]||'')+'" style="font-size:11px"></i>'+(catLabel[p.cat]||p.cat)+'</span>'
    +'<div class="modal-name">'+p.name+'</div>'
    +(p.desc?'<div class="modal-desc">'+p.desc+'</div>':'')
    +sizesHTML
    +'<div class="modal-price-row" id="modalPrice-'+p.id+'">'
    +(hasD?'<span class="modal-price-old">'+fmt(sz.price)+'</span>':'')
    +'<span class="modal-price-cur '+(hasD?'discounted':'')+'">'+fmt(fp)+'</span>'
    +'<span class="modal-price-unit">'+cur+'</span>'
    +'</div>'
    +'<button class="modal-add-btn" onclick="addToCartFromModal(\\''+p.id+'\\')"><i class="fas fa-shopping-bag"></i><span>أضف للسلة</span></button>';
  // Show
  const ov=document.getElementById('modalOverlay');
  const mc=document.getElementById('modalContent');
  ov.style.display='block';mc.style.display='block';
  requestAnimationFrame(()=>{ov.classList.add('show');mc.classList.add('show');});
  document.body.style.overflow='hidden';
}

function closeModal(){
  const ov=document.getElementById('modalOverlay');
  const mc=document.getElementById('modalContent');
  ov.classList.remove('show');mc.classList.remove('show');
  setTimeout(()=>{ov.style.display='none';mc.style.display='none';document.body.style.overflow='';},300);
}

function selectModalSize(pid,si){
  modalSelectedSize[pid]=si;
  const p=allProducts.find(x=>x.id===pid);if(!p)return;
  openModal(pid);
}

function addToCartFromModal(pid){
  const si=modalSelectedSize[pid]||0;
  selectedSizes[pid]=si;
  addToCart(pid);
  closeModal();
}

function addToCart(pid){
  const p=allProducts.find(x=>x.id===pid);
  if(!p)return;
  const si=selectedSizes[pid]||0;
  const sz=p.sizes?.[si]||{ml:0,price:p.price||0};
  const hasD=p.discount>0,fp=hasD?Math.round(sz.price*(1-p.discount/100)):sz.price;
  const item={productId:p.id,name:p.name,size:sz.ml||0,price:fp,quantity:1,img:p.img||''};
  const idx=cart.findIndex(c=>c.productId===item.productId&&c.size===item.size);
  if(idx>=0)cart[idx].quantity++;else cart.push(item);
  saveCart();renderCart();
  // Button feedback
  const btn=document.getElementById('addBtn-'+pid);
  if(btn){btn.classList.add('added');btn.innerHTML='<i class="fas fa-check"></i><span>تمت الإضافة</span>';setTimeout(()=>{btn.classList.remove('added');btn.innerHTML='<i class="fas fa-plus"></i><span>أضف للسلة</span>';},1500);}
  showToast('تمت إضافة "'+p.name+'"');
}

function removeFromCart(i){cart.splice(i,1);saveCart();renderCart()}
function updateQty(i,d){
  cart[i].quantity+=d;
  if(cart[i].quantity<=0)cart.splice(i,1);
  saveCart();renderCart();
}
function saveCart(){try{localStorage.setItem('kerrar_cart',JSON.stringify(cart))}catch(e){}}

function renderCart(){
  const wrap=document.getElementById('cartItemsWrapper');
  const empty=document.getElementById('cartEmptyState');
  const foot=document.getElementById('cartFooter');
  const cnt=document.getElementById('cartCount');
  const tq=cart.reduce((s,i)=>s+i.quantity,0);
  const sub=cart.reduce((s,i)=>s+i.price*i.quantity,0);
  const del=cart.length?storeSettings.deliveryFee||DELIVERY:0;
  const cur=storeSettings.currency||'د.ع';
  tq>0?(cnt.style.display='flex',cnt.textContent=tq):(cnt.style.display='none');
  if(!cart.length){wrap.style.display='none';empty.style.display='flex';foot.style.display='none';return}
  empty.style.display='none';wrap.style.display='block';foot.style.display='block';
  wrap.innerHTML=cart.map(function(it,i){
    return '<div class="cart-item">'
      +'<div class="ci-img">'+(it.img?'<img src="'+it.img+'" alt="">':'<i class="fas fa-flask"></i>')+'</div>'
      +'<div class="ci-body">'
      +'<div class="ci-name">'+it.name+'</div>'
      +(it.size?'<div class="ci-size">'+it.size+' مل</div>':'')
      +'<div class="ci-row">'
      +'<div class="qty-ctrl">'
      +'<button class="qty-btn" onclick="updateQty('+i+',-1)">−</button>'
      +'<span class="qty-num">'+it.quantity+'</span>'
      +'<button class="qty-btn" onclick="updateQty('+i+',1)">+</button>'
      +'</div>'
      +'<span class="ci-price">'+fmt(it.price*it.quantity)+' '+cur+'</span>'
      +'</div></div>'
      +'<button class="ci-del" onclick="removeFromCart('+i+')" title="حذف"><i class="fas fa-trash-alt"></i></button>'
      +'</div>';
  }).join('');
  document.getElementById('cartSubtotal').textContent=fmt(sub)+' '+cur;
  document.getElementById('cartDelivery').textContent=fmt(del)+' '+cur;
  document.getElementById('cartTotal').textContent=fmt(sub+del)+' '+cur;
}

function toggleCart(){
  const sb=document.getElementById('cartSidebar'),ov=document.getElementById('cartOverlay');
  const open=sb.classList.contains('open');
  if(open){sb.classList.remove('open');ov.style.display='none';document.body.style.overflow=''}
  else{sb.classList.add('open');ov.style.display='block';document.body.style.overflow='hidden'}
}

function checkoutWhatsApp(){
  if(!cart.length)return;
  const sub=cart.reduce((s,i)=>s+i.price*i.quantity,0);
  const del=storeSettings.deliveryFee||DELIVERY;
  const cur=storeSettings.currency||'د.ع';
  let msg='*طلب جديد — كرار للعطور*\\n\\n';
  cart.forEach(function(it,i){msg+=(i+1)+'. '+it.name+(it.size?' ('+it.size+' مل)':'')+' × '+it.quantity+' = '+fmt(it.price*it.quantity)+' '+cur+'\\n';});
  msg+='\\n━━━━━━━━━━━━━\\nالمجموع: '+fmt(sub)+' '+cur+'\\nالتوصيل: '+fmt(del)+' '+cur+'\\nالإجمالي: '+fmt(sub+del)+' '+cur;
  const num=storeSettings.whatsapp||'';
  window.open(num?'https://wa.me/'+num+'?text='+encodeURIComponent(msg):'https://wa.me/?text='+encodeURIComponent(msg),'_blank');
}

function openWhatsApp(){
  const num=storeSettings.whatsapp||'';
  window.open(num?'https://wa.me/'+num:'https://wa.me/','_blank');
}

function filterProducts(cat){
  currentFilter=cat;
  renderProducts();
  setTimeout(()=>document.getElementById('productsSection').scrollIntoView({behavior:'smooth'}),50);
}
function setNavActive(btn){document.querySelectorAll('#mainNav .nav-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active')}
function setFilterActive(btn){document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active')}
function closeMobNav(){document.getElementById('mobNav').style.display='none'}

function toggleSearch(){
  const sb=document.getElementById('searchBar');
  sb.classList.toggle('open');
  if(sb.classList.contains('open'))document.getElementById('searchInput').focus();
  else{clearSearch();}
}

function handleSearch(val){
  searchQuery=val.trim();
  document.getElementById('searchClear').style.display=searchQuery?'block':'none';
  renderProducts();
}

function clearSearch(){
  document.getElementById('searchInput').value='';
  searchQuery='';
  document.getElementById('searchClear').style.display='none';
  renderProducts();
}

function fmt(n){return Number(n||0).toLocaleString('ar-IQ')}

function showToast(msg){
  const t=document.createElement('div');
  t.className='toast';
  t.innerHTML='<i class="fas fa-check-circle"></i><span>'+msg+'</span>';
  document.body.appendChild(t);
  setTimeout(()=>t.remove(),3000);
}

loadProducts();renderCart();
</script>
</body>
</html>`;