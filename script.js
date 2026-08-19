:root{
  --bg:#f5f7fb; --card:#fff; --ink:#152238; --muted:#718096; --line:#e7ebf2;
  --primary:#5b5ce2; --primary-dark:#4546c7; --soft:#f0f0ff; --success:#27ae72;
  --shadow:0 18px 55px rgba(24,34,57,.08);
}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;font-family:Inter,system-ui,sans-serif;color:var(--ink);background:var(--bg)}
button,textarea{font:inherit}
button{cursor:pointer}
.app-shell{min-height:100vh;display:flex}
.sidebar{width:270px;background:#101827;color:#dce5f5;padding:26px 18px 18px;display:flex;flex-direction:column;position:fixed;inset:0 auto 0 0;z-index:10}
.brand{display:flex;align-items:center;gap:11px;padding:2px 10px 30px}
.brand-icon{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,#7778ff,#4b4cd2);font-weight:800;font-size:20px;color:white;box-shadow:0 8px 22px rgba(91,92,226,.3)}
.brand strong{display:block;color:#fff;font-size:15px}.brand span{display:block;color:#8390a5;font-size:10px;margin-top:3px}
.new-chat{border:1px solid #2b374b;background:#182234;color:#fff;border-radius:11px;padding:12px;text-align:left;font-weight:600;margin-bottom:22px}
.new-chat:hover{background:#202c40}
.nav{display:grid;gap:6px}
.nav-item{border:0;background:transparent;color:#8997ad;text-align:left;padding:12px 13px;border-radius:10px;display:flex;gap:12px;align-items:center;font-weight:600}
.nav-item:hover,.nav-item.active{background:#202b3e;color:#fff}
.sidebar-card{margin-top:28px;border:1px solid #27344a;background:#151f30;border-radius:13px;padding:15px}
.mini-status{font-size:11px;color:#cbd7e8;font-weight:700}.mini-status span,.online-pill span{display:inline-block;width:7px;height:7px;background:#31c77a;border-radius:50%;margin-right:6px}
.sidebar-card p{font-size:11px;line-height:1.7;color:#7f8da3;margin:10px 0 0}
.sidebar-footer{margin-top:auto;border-top:1px solid #273246;padding:17px 5px 2px;display:flex;align-items:center;gap:10px}
.avatar{width:34px;height:34px;border-radius:50%;background:#f0b77b;color:#3e2b19;display:grid;place-items:center;font-weight:800}
.sidebar-footer strong{display:block;font-size:12px;color:#fff}.sidebar-footer small{color:#718096;font-size:10px}.sidebar-footer .icon-btn{margin-left:auto}
.main{margin-left:270px;width:calc(100% - 270px);min-height:100vh;padding:0 30px 25px}
.topbar{height:96px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);max-width:1400px;margin:auto}
.eyebrow{font-size:9px;font-weight:800;letter-spacing:1.5px;color:var(--primary);margin:0 0 4px}
h1{font-size:23px;margin:0;letter-spacing:-.5px}.top-actions{display:flex;align-items:center;gap:12px}.online-pill{font-size:11px;font-weight:700;background:#eaf9f2;color:#248c5f;border-radius:30px;padding:8px 12px}
.icon-btn,.mobile-menu{border:0;background:transparent;color:var(--muted);padding:8px;border-radius:8px}.icon-btn:hover{background:#eef1f7}
.mobile-menu{display:none}
.view{display:none;max-width:1400px;margin:0 auto}.view.active{display:block}
.chat-layout{display:grid;grid-template-columns:minmax(0,1fr) 285px;gap:22px;padding-top:22px}
.chat-card{background:var(--card);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);min-height:690px;display:flex;flex-direction:column;overflow:hidden}
.chat-header{height:72px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:11px;padding:0 20px}
.bot-avatar{width:38px;height:38px;background:var(--soft);color:var(--primary);display:grid;place-items:center;border-radius:11px;font-size:19px;font-weight:800}
.chat-header strong{display:block;font-size:13px}.chat-header span{display:block;font-size:10px;color:#8b95a7;margin-top:3px}.header-spacer{flex:1}.chat-header .secure{font-size:9px;color:#31a46f;background:#edf9f4;border-radius:20px;padding:6px 9px}
.messages{flex:1;padding:28px 35px;overflow:auto}
.welcome{text-align:center;max-width:680px;margin:30px auto}.welcome-icon{margin:auto;width:54px;height:54px;border-radius:16px;background:var(--soft);color:var(--primary);display:grid;place-items:center;font-size:25px}
.welcome h2{font-size:22px;margin:18px 0 8px}.welcome p{font-size:12px;color:var(--muted);line-height:1.7;margin:0 auto 24px;max-width:480px}
.quick-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:left}.quick{background:#fbfcff;border:1px solid var(--line);border-radius:12px;padding:14px;display:grid;grid-template-columns:32px 1fr;column-gap:10px;align-items:center;color:var(--ink);transition:.2s}.quick:hover{border-color:#c9caf7;transform:translateY(-1px)}.quick b{grid-row:1/3;width:32px;height:32px;border-radius:9px;background:var(--soft);color:var(--primary);display:grid;place-items:center}.quick span{font-size:11px;font-weight:700}.quick small{font-size:9px;color:#9099a9;margin-top:3px}
.message-row{display:flex;gap:10px;margin:0 0 18px}.message-row.user{justify-content:flex-end}.message-row.user .bubble{background:var(--primary);color:#fff;border-radius:16px 16px 4px 16px}.message-row.bot .bubble{background:#f4f6fa;border-radius:16px 16px 16px 4px}.message-row .bubble{max-width:75%;padding:12px 14px;font-size:12px;line-height:1.6}.msg-avatar{width:28px;height:28px;border-radius:9px;background:var(--soft);color:var(--primary);display:grid;place-items:center;font-size:12px;flex:none}
.typing{display:none;align-items:center;gap:4px;padding:0 35px 12px;color:#9aa3b3;font-size:10px}.typing.show{display:flex}.typing span{width:5px;height:5px;background:#a9b0bf;border-radius:50%;animation:bounce 1s infinite}.typing span:nth-child(2){animation-delay:.15s}.typing span:nth-child(3){animation-delay:.3s}.typing em{font-style:normal;margin-left:4px}
@keyframes bounce{50%{transform:translateY(-3px);opacity:.5}}
.composer-wrap{border-top:1px solid var(--line);padding:12px 20px 15px}.suggestions{display:flex;gap:7px;overflow:auto;margin-bottom:9px}.suggestions button{white-space:nowrap;border:1px solid var(--line);background:#fff;border-radius:20px;padding:6px 10px;font-size:9px;color:#68758a}.suggestions button:hover{background:#f7f7ff;color:var(--primary)}
.composer{border:1px solid #dfe4ed;border-radius:12px;display:flex;align-items:end;padding:6px 7px 6px 12px;background:#fff}.composer:focus-within{border-color:#a8a9ee;box-shadow:0 0 0 3px #f0f0ff}.composer textarea{resize:none;border:0;outline:0;flex:1;min-height:30px;max-height:90px;font-size:12px;padding:7px 0;color:var(--ink)}.send{border:0;width:34px;height:34px;border-radius:9px;background:var(--primary);color:#fff;font-size:14px}.send:hover{background:var(--primary-dark)}.disclaimer{text-align:center;color:#a0a8b6;font-size:8px;margin:8px 0 0}
.info-panel{display:flex;flex-direction:column;gap:12px}.info-head{display:flex;justify-content:space-between;align-items:center;padding:7px 2px}.info-head span{font-size:9px;font-weight:800;letter-spacing:1px;color:#8993a4}.info-head button{border:0;background:none;color:var(--primary);font-size:10px}
.topic-list,.stats-card,.tip-card{background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}
.topic-list button{width:100%;border:0;border-bottom:1px solid var(--line);background:#fff;padding:14px 13px;display:flex;align-items:center;gap:10px;color:#45536a;font-size:11px;text-align:left}.topic-list button:last-child{border-bottom:0}.topic-list button:hover{background:#fafaff;color:var(--primary)}.topic-list button span{color:var(--primary);width:20px}.topic-list button b{margin-left:auto;color:#adb4c0}
.stats-card{padding:17px}.stats-card>span{font-size:8px;letter-spacing:1px;color:#929aaa;font-weight:800}.stats-card strong{display:block;font-size:13px;margin:8px 0}.progress{height:5px;background:#edf0f5;border-radius:10px;overflow:hidden}.progress i{display:block;width:88%;height:100%;background:var(--success);border-radius:10px}.stats-card small{font-size:9px;color:#9ba4b2;display:block;margin-top:8px}
.tip-card{padding:15px;background:linear-gradient(135deg,#f8f8ff,#fff)}.tip-card b{font-size:11px}.tip-card p{font-size:10px;line-height:1.6;color:#778397;margin:7px 0 0}
.content-page{padding:55px 4px}.page-hero{max-width:720px;margin-bottom:30px}.hero-label{font-size:9px;letter-spacing:1.5px;font-weight:800;color:var(--primary)}.page-hero h2{font-size:34px;letter-spacing:-1px;margin:10px 0}.page-hero p{font-size:13px;color:var(--muted);line-height:1.7}
.faq-grid,.about-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:15px}.faq-grid article,.about-card{background:#fff;border:1px solid var(--line);border-radius:15px;padding:25px;box-shadow:0 8px 30px rgba(20,30,50,.04)}.faq-grid span,.about-card span{font-size:10px;color:var(--primary);font-weight:800}.faq-grid h3,.about-card h3{font-size:16px;margin:12px 0 8px}.faq-grid p,.about-card p{font-size:11px;color:var(--muted);line-height:1.7;margin:0}
.footer{text-align:center;color:#a4adba;font-size:9px;padding:25px 0 0}
@media(max-width:1000px){.chat-layout{grid-template-columns:1fr}.info-panel{display:none}}
@media(max-width:720px){.sidebar{transform:translateX(-100%);transition:.25s;width:250px}.sidebar.open{transform:translateX(0)}.main{margin-left:0;width:100%;padding:0 14px}.mobile-menu{display:block}.topbar{height:80px}.topbar>div:first-of-type{margin-right:auto;margin-left:7px}h1{font-size:18px}.online-pill{display:none}.chat-card{min-height:calc(100vh - 115px)}.messages{padding:20px 16px}.quick-grid,.faq-grid,.about-grid{grid-template-columns:1fr}.welcome{margin:12px auto}.welcome h2{font-size:19px}.chat-header{padding:0 14px}.chat-header .secure{display:none}.composer-wrap{padding:10px 12px 12px}}
