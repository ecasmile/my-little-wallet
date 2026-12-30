/* Dashboard Section 1 — safe layout layer.
   Keeps the existing data model and transaction handlers intact. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  let recentShowAll = false;

  function installStyles() {
    if ($('dashboardSection1Styles')) return;
    const style = document.createElement('style');
    style.id = 'dashboardSection1Styles';
    style.textContent = `
      #home.wallet-dashboard-v1{display:flex!important;flex-direction:column!important;gap:12px!important;width:100%}
      .dashboard-topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 2px 8px}
      .dashboard-topbar h1{margin:0;color:#9d3979;font-size:clamp(21px,5.5vw,27px);letter-spacing:-.5px;text-shadow:0 1px #fff}
      .dashboard-topbar .dashboard-settings-button{width:40px;height:40px;flex:0 0 40px;padding:0!important;display:grid;place-items:center;border-radius:50%!important;border:1px solid #ffffff!important;color:#855b9e!important;font-size:19px!important;background:linear-gradient(145deg,#ffffffed,#eee2ffcc)!important;box-shadow:inset 0 2px 5px #fff,0 5px 14px #8e60a42e!important}
      .dashboard-topbar-actions{display:flex;align-items:center;gap:6px;flex:0 0 auto;margin-left:auto}
      .dashboard-topbar .dashboard-backup-button{position:relative;isolation:isolate;overflow:hidden;width:32px;height:32px;flex:0 0 32px;padding:4px!important;display:grid;place-items:center;border-radius:50%!important;border:1.5px solid rgba(255,255,255,.98)!important;background:radial-gradient(ellipse at 27% 14%,rgba(255,255,255,.98),rgba(255,255,255,.42) 25%,transparent 48%),linear-gradient(145deg,rgba(255,255,255,.78),rgba(255,190,224,.36) 52%,rgba(202,185,255,.42))!important;box-shadow:inset 0 2px 6px rgba(255,255,255,1),inset 0 -4px 8px rgba(173,137,204,.18),0 5px 13px rgba(142,96,164,.20),0 0 17px rgba(255,172,216,.22)!important;backdrop-filter:blur(9px) saturate(1.5);-webkit-backdrop-filter:blur(9px) saturate(1.5)}
      .dashboard-topbar .dashboard-backup-button::before,.dashboard-topbar .dashboard-settings-button::before{content:"";position:absolute;z-index:0;pointer-events:none;inset:3px 6px auto;height:30%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(255,255,255,.28),transparent)}
      .dashboard-topbar .dashboard-backup-button img{position:relative;z-index:1;display:block;width:20px;height:20px;object-fit:contain}
      .dashboard-topbar .dashboard-settings-button{position:relative;isolation:isolate;overflow:hidden;width:32px;height:32px;flex:0 0 32px;padding:0!important;font-size:16px!important;border:1.5px solid rgba(255,255,255,.98)!important;background:radial-gradient(ellipse at 27% 14%,rgba(255,255,255,.98),rgba(255,255,255,.42) 25%,transparent 48%),linear-gradient(145deg,rgba(255,255,255,.78),rgba(255,190,224,.36) 52%,rgba(202,185,255,.42))!important;box-shadow:inset 0 2px 6px rgba(255,255,255,1),inset 0 -4px 8px rgba(173,137,204,.18),0 5px 13px rgba(142,96,164,.20),0 0 17px rgba(255,172,216,.22)!important;backdrop-filter:blur(9px) saturate(1.5);-webkit-backdrop-filter:blur(9px) saturate(1.5);z-index:0}
      .dashboard-topbar .dashboard-settings-button{color:#855b9e!important}
      .dashboard-topbar .dashboard-settings-button:focus-visible,.dashboard-topbar .dashboard-backup-button:focus-visible{outline:2px solid #bd8dc5;outline-offset:3px}
      @media(hover:hover){.dashboard-topbar .dashboard-settings-button:hover,.dashboard-topbar .dashboard-backup-button:hover{transform:translateY(-2px);box-shadow:inset 0 2px 6px #fff,0 8px 17px rgba(142,96,164,.24),0 0 20px rgba(255,172,216,.3)!important}}
      .dashboard-topbar .dashboard-settings-button:active,.dashboard-topbar .dashboard-backup-button:active{transform:scale(.96)!important}
      .dashboard-settings-button{width:40px;height:40px;flex:0 0 40px;padding:0!important;display:grid;place-items:center;border-radius:50%!important;border:1px solid #ffffff!important;color:#855b9e!important;font-size:19px!important;background:linear-gradient(145deg,#ffffffed,#eee2ffcc)!important;box-shadow:inset 0 2px 5px #fff,0 5px 14px #8e60a42e!important}
      #centralAddTransaction{order:1;margin:0!important;padding:10px!important;border:1px solid #ffffff!important;border-radius:23px!important;background:linear-gradient(135deg,#ffffffd1,#ffe2f2b8,#e7deffb8)!important;box-shadow:0 9px 24px #b1689e24,inset 0 2px 8px #ffffff!important;backdrop-filter:blur(14px)}
      .central-add-entry-button{width:100%;min-height:66px;display:flex!important;align-items:center;gap:12px;padding:11px 14px!important;border:1px solid #ffffff!important;border-radius:18px!important;color:#873d78!important;text-align:left;background:linear-gradient(135deg,#fffaff,#ffe8f4 55%,#eee5ff)!important;box-shadow:inset 0 2px 5px #fff,0 5px 14px #b5679d29!important}
      .central-add-entry-button strong{display:block;font-size:16px;line-height:1.25}.central-add-entry-button small{display:block;margin-top:3px;color:#936e91;font-size:11px}
      .central-add-entry-plus{width:38px;height:38px;display:grid;place-items:center;flex:0 0 38px;border-radius:50%;font-size:25px;color:#fff;background:linear-gradient(145deg,#ed91c1,#a98be3);box-shadow:inset 0 2px 4px #ffffff88,0 4px 10px #a66a9d66}
      .central-add-entry-chevron{margin-left:auto;font-size:19px}.central-add-entry-choices{padding:8px 4px 4px}
      .central-add-entry-grid{display:block!important}
      .central-add-primary-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .central-add-primary-grid button.central-add-category-bubble{min-width:0;min-height:84px!important;padding:9px 5px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:6px!important;border:1px solid #ffffff!important;border-radius:23px!important;background:linear-gradient(145deg,#ffffffed,#f9e6f2d9)!important;box-shadow:inset 0 2px 6px #fff,0 6px 13px #a068a02b!important;color:#80547f!important}
      .central-add-primary-grid button:nth-child(1){background:linear-gradient(145deg,#fff,#ffe2ef,#f8d8eb)!important}
      .central-add-primary-grid button:nth-child(2){background:linear-gradient(145deg,#fff,#ffe8d8,#fbe3ed)!important}
      .central-add-primary-grid button:nth-child(3){background:linear-gradient(145deg,#fff,#e1f6ed,#d8eee8)!important}
      .central-add-primary-grid button:nth-child(4){background:linear-gradient(145deg,#fff,#e7e0ff,#dcd5f8)!important}
      .central-add-primary-grid button:nth-child(5){background:linear-gradient(145deg,#fff,#e0f0ff,#d9e7f9)!important}
      .central-add-primary-grid button:nth-child(6){background:linear-gradient(145deg,#fff,#fff3d7,#f8e8c6)!important}
      .central-add-choice-icon{font-size:22px;line-height:1}
      .central-add-primary-grid button b{font-size:11px!important;line-height:1.2!important;text-align:center}
      .central-add-advanced-fold{margin-top:9px;padding:8px 10px;border:1px solid #ffffff;border-radius:15px;background:#ffffff72;color:#8a668a}
      .central-add-advanced-fold>summary{cursor:pointer;list-style:none;font-size:11px;font-weight:800}
      .central-add-advanced-fold>summary::-webkit-details-marker{display:none}
      .central-add-advanced-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:8px}
      .central-add-advanced-grid button{min-height:42px!important;padding:8px!important;border:1px solid #fff!important;border-radius:14px!important;background:linear-gradient(145deg,#fff,#f3eaff)!important;color:#80547f!important;font-size:11px!important}
      .central-add-attach-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:9px}
      .central-add-attach-label{grid-column:1/-1;color:#987c99;font-size:10px;font-weight:750}
      .central-add-attach-button{min-height:38px!important;padding:7px 8px!important;border:1px solid #fff!important;border-radius:13px!important;background:linear-gradient(145deg,#fff,#f2e8ff,#ffeaf5)!important;color:#8b668d!important;font-size:10px!important;font-weight:750!important;box-shadow:inset 0 2px 4px #fff,0 3px 8px #a77ab022!important}

      #receiptScannerModal .receipt-scan-card{display:grid!important;grid-template-columns:minmax(98px,34%) minmax(0,1fr)!important;gap:9px!important;align-content:start}
      #receiptScannerModal .receipt-scan-heading,#receiptScannerModal>.receipt-scan-card>p,#receiptScannerModal .panda-organizer-restored-actions{grid-column:1/-1}
      #receiptScannerModal .receipt-scan-preview{grid-column:1;grid-row:4;align-self:start;min-width:0}
      #receiptScannerModal .receipt-scan-preview img{width:100%;max-height:260px;object-fit:contain}
      #receiptScannerModal .receipt-scan-status{grid-column:1;grid-row:5;min-width:0;font-size:10px;line-height:1.4}
      #receiptScannerModal .receipt-scan-review{grid-column:2;grid-row:4/span 2;min-width:0;margin:0;padding:9px;border-radius:15px;background:#ffffff9c}
      #receiptScannerModal .receipt-scan-review h3{font-size:13px}
      #receiptScannerModal .panda-organizer-record-top,#receiptScannerModal .panda-organizer-record-fields{grid-template-columns:1fr!important}
      @media(max-width:350px){#receiptScannerModal .receipt-scan-card{grid-template-columns:minmax(82px,30%) minmax(0,1fr)!important;gap:6px!important}#receiptScannerModal .receipt-scan-review{padding:6px}}      @media(max-width:340px){.central-add-primary-grid{gap:5px}.central-add-primary-grid button.central-add-category-bubble{min-height:76px!important}}
      .central-add-entry-grid button{min-height:56px!important;border-radius:17px!important;border:1px solid #ffffff!important;color:#80547f!important;font-weight:750!important;background:linear-gradient(145deg,#fffffff2,#f5e8ffd6,#ffe7f4dc)!important;box-shadow:inset 0 2px 5px #fff,0 5px 12px #a068a026!important}
      #homeReminders{order:3;margin:0!important;padding:12px!important;overflow:hidden;border:1px solid #ffffff!important;border-radius:24px!important;background:linear-gradient(135deg,#fff4fade,#efe8ffd1,#e1f5f4c2)!important;box-shadow:0 8px 22px #a970a621,inset 0 2px 7px #fff!important;backdrop-filter:blur(13px)}
      #homeReminders .penny-orbit-stage{margin:0 0 10px!important}
      #homeReminders .penny-hero{display:flex!important;flex-direction:row!important;align-items:center!important;text-align:left!important;gap:12px!important;margin:0!important;padding:8px!important;border:0!important;border-radius:18px!important;background:#ffffff61!important;box-shadow:none!important}
      #homeReminders .penny-hero{flex-direction:column!important;align-items:center!important;text-align:center!important;gap:6px!important}
      #homeReminders .penny-welcome-picture{width:100%!important;min-height:92px!important;flex:0 0 auto!important}
      #homeReminders .penny-welcome-message{width:100%!important;text-align:center!important}
      .penny-cloud-nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:8px 2px 4px}
      .penny-cloud-button{min-width:0;min-height:54px!important;padding:6px 3px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;border:1px solid #ffffffed!important;border-radius:22px 22px 18px 18px!important;background:linear-gradient(145deg,#ffffffed,#f7eaffc9,#ffeaf5d1)!important;color:#80547f!important;box-shadow:inset 0 2px 5px #fff,0 4px 10px #a77ab02b!important}
      .penny-cloud-button span{font-size:17px;line-height:1}
      .penny-cloud-button b{font-size:9px!important;line-height:1.15!important;text-align:center!important}
      .penny-cloud-button:active{transform:translateY(2px) scale(.97)!important}
      @media(max-width:350px){.penny-cloud-nav{gap:5px}.penny-cloud-button{min-height:49px!important}.penny-cloud-button b{font-size:8px!important}}
      #homeReminders .penny-welcome-picture{width:90px;min-height:90px;flex:0 0 90px}
      #homeReminders .penny-welcome-picture img{width:88px!important;height:88px!important;max-width:100%!important}
      #homeReminders .penny-welcome-message{min-width:0;flex:1}
      #homeReminders .penny-welcome-message h2{font-size:clamp(14px,3.8vw,17px)!important;line-height:1.3;margin:0 0 4px!important}
      #homeReminders .penny-welcome-message p{font-size:11px!important;line-height:1.4}
      #homeReminders .home-section-heading h2{font-size:16px;margin:2px 0 4px}#homeReminders .home-section-heading p{margin:0 0 8px}
      #homeReminders .money-overview-watchlist{padding:8px 10px;border-radius:16px;background:#ffffff7a;border:1px solid #ffffffd1}
      #homeReminders .home-penny-tip,#homeReminders .penny-home-cheer{margin-top:9px}
      #homeLauncher{order:3;margin:0!important;padding:4px 0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important}
      #homeLauncher .home-launcher-heading{display:none!important}
      #homeLauncher .home-backup-shortcut{display:grid!important;place-items:center;flex:0 0 38px;width:38px;height:38px;min-height:38px!important;padding:3px!important;border:1px solid #ffffff!important;border-radius:50%!important;background:linear-gradient(145deg,#fff,#f5e8ff,#ffe8f4)!important;box-shadow:inset 0 2px 5px #fff,0 4px 10px #a068a033!important}
      #homeLauncher .home-backup-shortcut img{width:29px;height:29px;object-fit:contain;filter:drop-shadow(0 3px 3px #76508045)}
      #homeLauncher .home-launcher-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;max-width:100%}
      #homeLauncher .home-launcher-grid>button{min-height:112px!important}
      #homeLauncher .home-launcher-grid>button .launcher-art{width:68px;height:68px}
      .dashboard-more-tools-content .dashboard-family-shortcut{display:block;width:100%;min-height:48px;margin:8px 0;padding:10px 14px;border:1px solid #ffffff;border-radius:15px;color:#80517f;font-weight:750;background:linear-gradient(145deg,#fff,#f3e9ff,#ffe8f4);box-shadow:inset 0 2px 5px #fff,0 4px 10px #a068a022}
      #homeLauncher .home-launcher-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;margin-top:10px}
      #homeLauncher .home-launcher-grid>button{min-width:0;min-height:0!important;padding:5px 2px!important;border-radius:0!important;border:0!important;background:transparent!important;box-shadow:none!important;color:#80517f!important}
      #homeLauncher .home-launcher-grid>button .menu-icon{display:grid;place-items:center}
      #homeLauncher .home-launcher-grid>button .launcher-art{width:76px;height:76px;object-fit:contain;filter:drop-shadow(0 7px 8px #754b832e)}
      /* Crystal-glass depth: layered highlights, bevels, and dimensional icon shadows. */
      #homeLauncher .home-launcher-grid>button{position:relative;isolation:isolate;overflow:hidden;transform:perspective(700px) translateZ(0);transition:transform .2s ease,box-shadow .2s ease}
      #homeLauncher .home-launcher-grid>button:before{content:"";position:absolute;inset:2px 2px 48% 2px;border-radius:21px 21px 48% 48%;background:linear-gradient(155deg,#ffffffc9,#ffffff38 58%,transparent);pointer-events:none;z-index:0}
      #homeLauncher .home-launcher-grid>button:after{content:"";position:absolute;inset:5px;border-radius:19px;border:1px solid #ffffffa8;box-shadow:inset 0 1px 5px #fff9,inset 0 -5px 12px #a783bd12;pointer-events:none;z-index:0}
      #homeLauncher .home-launcher-grid>button .menu-icon,#homeLauncher .home-launcher-grid>button b{position:relative;z-index:1}
      #homeLauncher .home-launcher-grid>button .launcher-art{transform:perspective(420px) translateZ(15px) rotateX(2deg);filter:drop-shadow(0 3px 1px #ffffffb8) drop-shadow(0 8px 7px #74508055) drop-shadow(0 1px 0 #fff);transition:transform .2s ease,filter .2s ease}
      #homeLauncher .home-launcher-grid>button:active{transform:perspective(700px) translateY(2px) scale(.985);box-shadow:inset 0 3px 9px #a77ab044,0 2px 6px #9f679f20!important}
      #homeLauncher .home-launcher-grid>button:active .launcher-art{transform:perspective(420px) translateZ(5px) scale(.96);filter:drop-shadow(0 2px 3px #74508044)}
      #moneyOverview .money-overview-tile{background:radial-gradient(ellipse at 18% 8%,#fffffffa 0%,#ffffff8c 24%,transparent 54%),linear-gradient(145deg,#ffffffed 0%,#eee5ffd6 48%,#ffe6f4df 100%)!important;box-shadow:inset 0 2px 0 #fff,inset 0 -5px 12px #a77ab01c,0 7px 16px #91639c2e!important}
      #moneyOverview .money-overview-tile:before{inset:4px;border:1px solid #ffffffc9;box-shadow:inset 0 1px 5px #fff9,inset 0 -4px 8px #a783bd12}
      #moneyOverview .money-overview-tile .overview-tile-icon{filter:drop-shadow(0 2px 1px #ffffffd9) drop-shadow(0 5px 4px #79548a44);transform:translateZ(12px)}
      #moneyOverview .money-overview-tile:active{box-shadow:inset 0 3px 10px #a77ab044,0 2px 5px #91639c20!important}
      #homeLauncher .home-launcher-grid>button b{font-size:13px;line-height:1.25}
      #moneyOverview{order:5;margin:0!important;padding:13px!important;border:1px solid #ffffff!important;border-radius:24px!important;background:linear-gradient(135deg,#ffffffd6,#eee7ffc5,#ffebf5c7)!important;box-shadow:0 8px 22px #a970a61f,inset 0 2px 8px #fff!important;backdrop-filter:blur(14px)}
      #moneyOverview .money-overview-heading{display:flex;align-items:center;gap:8px}
      #moneyOverview .money-overview-heading h2{font-size:17px;margin:2px 0}#moneyOverview .money-overview-heading p{font-size:11px;margin:0}
      #moneyOverview .money-overview-heading img{width:54px;height:54px;object-fit:contain}
      #moneyOverview .money-overview-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;margin-top:12px}
      #moneyOverview .money-overview-tile{position:relative;min-width:0;min-height:116px;padding:12px 10px!important;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px;overflow:hidden;cursor:pointer;transform-style:preserve-3d;transition:transform .32s ease,opacity .25s ease,box-shadow .25s ease;border:1px solid #ffffff!important;border-radius:22px!important;background:linear-gradient(145deg,#ffffffe8,#f4e9ffbf,#ffe6f5c2)!important;box-shadow:inset 0 2px 8px #fff,0 6px 15px #9f679f24!important;-webkit-tap-highlight-color:transparent}
      #moneyOverview .money-overview-tile:before{content:"";position:absolute;inset:5px;border-radius:17px;border:1px solid #ffffff9e;pointer-events:none}
      #moneyOverview .money-overview-tile>*{backface-visibility:hidden}
      #moneyOverview .money-overview-tile .overview-tile-icon{width:31px;height:31px;object-fit:contain}
      #moneyOverview .money-overview-tile small{font-size:11px;line-height:1.25;color:#875f85}
      #moneyOverview .money-overview-tile strong{font-size:clamp(15px,4vw,19px);line-height:1.2;overflow-wrap:anywhere;color:#9b397b}
      #moneyOverview .money-overview-tile>strong{opacity:0;transition:opacity .2s ease}
      #moneyOverview .money-overview-tile.spotlight>strong{opacity:1}
      #moneyOverview .money-overview-tile span{font-size:10px;line-height:1.25;color:#977c99}
      #moneyOverview .money-overview-tile:after{content:attr(data-back);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;text-align:center;white-space:normal;line-height:1.45;font-size:11px;font-weight:700;color:#80547f;border-radius:22px;background:linear-gradient(145deg,#fffffff7,#ece0fff5,#ffe5f3f5);border:1px solid #fff;box-shadow:inset 0 2px 8px #fff;transform:rotateY(180deg);backface-visibility:hidden}
      #moneyOverview .money-overview-tile{perspective:900px;transform:perspective(900px) rotateY(0deg) translateZ(0);transition:transform .38s cubic-bezier(.2,.75,.25,1),opacity .28s ease,box-shadow .28s ease}
      #moneyOverview .money-overview-tile.is-flipped{transform:perspective(900px) rotateY(180deg) translateZ(0)}
      #moneyOverview .money-overview-tile.spotlight{grid-column:1/-1;min-height:150px;transform:perspective(900px) scale(1.015) translateZ(12px);z-index:2;box-shadow:inset 0 2px 9px #fff,0 12px 25px #9f679f40!important}
      #moneyOverview.spotlight-mode .money-overview-tile:not(.spotlight){transform:perspective(900px) scale(.88) translateZ(-8px);opacity:.58}
      @media(prefers-reduced-motion:reduce){#moneyOverview .money-overview-tile{transition:none!important}}
      #moneyOverview .money-overview-detail,#moneyOverview .money-overview-progress,#moneyOverview .money-overview-actions{margin-top:10px}
      #homeRecent{order:2;margin:0!important;padding:12px!important;border:1px solid #ffffff!important;border-radius:22px!important;background:linear-gradient(135deg,#ffffffdc,#efe7ffc7,#ffebf5c7)!important;box-shadow:0 7px 19px #a970a61f,inset 0 2px 7px #fff!important;backdrop-filter:blur(12px)}
      #homeRecent .home-recent-collapse>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;list-style:none}
      #homeRecent .home-recent-collapse>summary::-webkit-details-marker{display:none}
      #homeRecent .home-recent-summary-copy strong{display:block;color:#9d3979;font-size:15px}
      #homeRecent .home-recent-summary-copy small{display:block;color:#987c96;font-size:10px}
      #homeRecent #recent{margin-top:10px}
      .dashboard-more-tools{order:6;margin:0 0 10px;padding:10px 12px;border:1px solid #ffffffd9;border-radius:18px;background:#ffffff75;color:#865b80}
      .dashboard-more-tools>summary{cursor:pointer;font-weight:750;list-style:none}
      .dashboard-more-tools>summary::-webkit-details-marker{display:none}
      .dashboard-more-tools[open]>summary{padding-bottom:8px;border-bottom:1px solid #efd9e9}
      .dashboard-more-tools-content>*{margin-top:10px}
      .dashboard-settings-popover{position:fixed;inset:0;z-index:1000000;display:flex;align-items:flex-start;justify-content:flex-end;padding:68px 14px 14px;background:#472c4b2e}
      .dashboard-settings-menu{width:min(260px,90vw);padding:14px;border:1px solid #fff;border-radius:20px;background:linear-gradient(145deg,#fffaff,#f0e7ff,#ffeaf4);box-shadow:0 12px 35px #53355c38}
      .dashboard-settings-menu h3{margin:0 0 10px;color:#934477}.dashboard-settings-menu button{width:100%;margin:5px 0!important;border-radius:14px!important}
      @media(max-width:390px){#homeReminders .penny-welcome-picture{width:76px;min-height:76px;flex-basis:76px}#homeReminders .penny-welcome-picture img{width:74px!important;height:74px!important}#homeLauncher .home-launcher-grid>button{min-height:112px!important}#homeLauncher .home-launcher-grid>button .launcher-art{width:66px;height:66px}#moneyOverview .money-overview-tile{min-height:108px;padding:9px 7px!important}}
      @media(prefers-reduced-motion:reduce){#moneyOverview .money-overview-tile{transition:none!important}}
      /* Approved Dashboard sequence: Add, Penny reminders, two shortcuts, overview, activity. */
      #home>.dashboard-topbar{order:0!important}
      #home>#centralAddTransaction{order:1!important}
      #home>#homeReminders{order:2!important}
      #home>#homeLauncher{order:3!important}
      #home>#moneyOverview{order:4!important}
      #home>#homeRecent{order:6!important}
      #home>.dashboard-more-tools{order:5!important}
      /* Final cascade guard: circular crystal-glass holders around the original launcher artwork. */
      #home #homeLauncher .home-launcher-grid>button .menu-icon{
        box-sizing:border-box!important;display:grid!important;place-items:center!important;
        width:76px!important;height:76px!important;min-width:76px!important;min-height:76px!important;flex:0 0 76px!important;
        border-radius:50%!important;border:1px solid rgba(255,255,255,.98)!important;
        background:radial-gradient(circle at 28% 18%,#fff 0%,#ffffffed 22%,#fbe5f4dc 57%,#e5dcffed 100%)!important;
        box-shadow:inset 0 3px 7px #fff,inset 0 -5px 10px rgba(167,126,184,.16),0 7px 16px rgba(155,105,166,.22)!important;
        overflow:hidden!important;
      }
      #home #homeLauncher .home-launcher-grid>button .menu-icon img.launcher-art{
        position:relative!important;z-index:1!important;width:58px!important;height:58px!important;
        min-width:58px!important;min-height:58px!important;max-width:58px!important;max-height:58px!important;
        object-fit:contain!important;background:transparent!important;border:0!important;border-radius:0!important;
        filter:drop-shadow(0 3px 2px #ffffffc9) drop-shadow(0 6px 6px rgba(91,58,104,.34))!important;
      }
      @media(max-width:390px){
        #home #homeLauncher .home-launcher-grid>button .menu-icon{width:68px!important;height:68px!important;min-width:68px!important;min-height:68px!important;flex-basis:68px!important}
        #home #homeLauncher .home-launcher-grid>button .menu-icon img.launcher-art{width:52px!important;height:52px!important;min-width:52px!important;min-height:52px!important;max-width:52px!important;max-height:52px!important}
      }
      /* AUTHORITATIVE ICON BUBBLES — remove square tile surfaces and keep the original PNG art. */
      #home #homeLauncher .home-launcher-grid>button,
      #home #homeLauncher .home-launcher-grid>button:hover,
      #home #homeLauncher .home-launcher-grid>button:focus,
      #home #homeLauncher .home-launcher-grid>button:active{
        position:relative!important;display:flex!important;flex-direction:column!important;
        align-items:center!important;justify-content:center!important;gap:7px!important;
        min-height:0!important;padding:5px 2px!important;overflow:visible!important;
        background:transparent!important;border:0!important;border-radius:0!important;
        box-shadow:none!important;transform:none!important;
      }
      #home #homeLauncher .home-launcher-grid>button:before,
      #home #homeLauncher .home-launcher-grid>button:after{display:none!important;content:none!important}
      #home #homeLauncher .home-launcher-grid>button .menu-icon{
        box-sizing:border-box!important;display:grid!important;place-items:center!important;
        width:84px!important;height:84px!important;min-width:84px!important;min-height:84px!important;
        flex:0 0 84px!important;border-radius:50%!important;overflow:hidden!important;
        border:1px solid rgba(255,255,255,.99)!important;
        background:
          radial-gradient(circle at 29% 17%,rgba(255,255,255,1) 0%,rgba(255,255,255,.76) 20%,rgba(255,255,255,.20) 43%,transparent 58%),
          linear-gradient(145deg,rgba(255,255,255,.84),rgba(250,216,241,.72) 54%,rgba(218,207,255,.78))!important;
        box-shadow:inset 0 3px 8px rgba(255,255,255,.99),inset 0 -5px 10px rgba(147,105,177,.15),
          0 7px 17px rgba(153,104,169,.22),0 0 13px rgba(247,184,221,.30)!important;
      }
      #home #homeLauncher .home-launcher-grid>button .menu-icon img.launcher-art{
        display:block!important;width:62px!important;height:62px!important;min-width:62px!important;min-height:62px!important;
        max-width:62px!important;max-height:62px!important;object-fit:contain!important;
        background:transparent!important;border:0!important;border-radius:0!important;
        filter:drop-shadow(0 3px 2px rgba(255,255,255,.9)) drop-shadow(0 6px 6px rgba(91,58,104,.28))!important;
      }
      #home #homeLauncher .home-launcher-grid>button>b{
        display:block!important;position:static!important;width:100%!important;
        color:#805078!important;font-size:12px!important;font-weight:750!important;text-align:center!important;
      }
      @media(max-width:390px){
        #home #homeLauncher .home-launcher-grid>button .menu-icon{width:76px!important;height:76px!important;min-width:76px!important;min-height:76px!important;flex-basis:76px!important}
        #home #homeLauncher .home-launcher-grid>button .menu-icon img.launcher-art{width:56px!important;height:56px!important;min-width:56px!important;min-height:56px!important;max-width:56px!important;max-height:56px!important}
      }
      /* Penny's Reminders: centered greeting and always-visible glass panel. */
      #homeReminders .penny-orbit-stage{display:flex!important;justify-content:center!important;width:100%!important;margin:0 auto 12px!important;padding:5px 4px 8px!important}
      #homeReminders .penny-hero{width:100%!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important;gap:5px!important;padding:10px 8px!important;background:radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.96),rgba(255,255,255,.42) 56%,transparent 100%)!important}
      #homeReminders .penny-welcome-picture{width:112px!important;height:112px!important;min-height:112px!important;flex:0 0 112px!important;margin:0 auto!important}
      #homeReminders .penny-welcome-picture img{display:block!important;width:108px!important;height:108px!important;max-width:108px!important;margin:0 auto!important}
      #homeReminders .penny-welcome-message{width:100%!important;max-width:360px!important;flex:0 1 auto!important;text-align:center!important;margin:0 auto!important}
      #homeReminders .penny-welcome-message h2{margin:2px auto 5px!important;text-align:center!important}
      #homeReminders .penny-welcome-message p{margin:0 auto!important;text-align:center!important}
      #homeReminders .home-section-heading{text-align:left!important}
      #homeReminders .home-section-heading h2{font-size:17px!important}
      #homeReminders .money-overview-watchlist{display:flex!important;flex-direction:column!important;gap:7px!important}
      #homeOtherReminders{margin-top:11px;padding:10px 11px;border:1px solid rgba(255,255,255,.96);border-radius:17px;background:linear-gradient(135deg,rgba(255,255,255,.72),rgba(240,231,255,.58),rgba(255,231,244,.62));box-shadow:inset 0 2px 5px rgba(255,255,255,.9)}
      #homeOtherReminders .home-other-reminders-heading strong{display:block;color:#91517f;font-size:13px}
      #homeOtherReminders .home-other-reminders-heading small{display:block;margin:3px 0 8px;color:#927b93;font-size:10px;line-height:1.4}
      #homeOtherDatesList{display:flex;flex-direction:column;gap:6px}
      #homeOtherDatesList .home-other-date-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 9px;border-radius:12px;background:rgba(255,255,255,.68);color:#80547f;font-size:11px}
      #homeOtherDatesList .home-other-date-row small{display:block;color:#987e99;font-size:10px}
      #homeOtherDatesList .home-other-date-row button{flex:0 0 26px;width:26px;height:26px;min-height:26px;padding:0!important;border:0!important;border-radius:50%!important;background:#ffffffaa!important;color:#9b6b91!important;font-size:18px!important}
      .home-important-date-form{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:6px;margin-top:9px;align-items:center}
      .home-important-date-form input{box-sizing:border-box;width:100%;min-width:0;height:36px;padding:7px 8px;border:1px solid #ffffff;border-radius:11px;background:#ffffffb8;color:#80547f;font:inherit;font-size:11px}
      .home-important-date-form button{min-height:36px;padding:6px 9px!important;border:1px solid #fff!important;border-radius:12px!important;background:linear-gradient(145deg,#fff,#f5e5f6,#fce8f3)!important;color:#865b86!important;font-size:11px!important;font-weight:750!important;white-space:nowrap}
      #homeRecent .recent-activity-row{display:grid!important;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:7px}
      .recent-category-icon{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:linear-gradient(145deg,#fff,#f6e7f4);box-shadow:inset 0 2px 4px #fff,0 3px 7px #a77ab022;font-size:14px}
      .recent-activity-copy{min-width:0}.recent-activity-copy>b{display:block;overflow-wrap:anywhere}
      .recent-activity-amount{white-space:nowrap}
      .recent-activity-actions{grid-column:2/-1;display:flex;gap:6px;align-items:center}
      .recent-activity-actions button{min-height:26px;padding:3px 9px!important;border:1px solid #fff!important;border-radius:10px!important;background:#ffffffa8!important;color:#8c668c!important;font-size:10px!important}
      .recent-activity-actions small{font-size:9px;color:#9a829a}
      .recent-show-more{display:block;width:100%;min-height:34px;margin-top:8px!important;border:1px solid #fff!important;border-radius:13px!important;background:linear-gradient(145deg,#fff,#f2e7ff,#ffeaf5)!important;color:#8c668c!important;font-size:11px!important;font-weight:750!important}
      .home-recent-search-bubble{display:grid;place-items:center;flex:0 0 30px;width:30px;height:30px;min-height:30px;padding:0!important;border:1px solid #fff!important;border-radius:50%!important;background:linear-gradient(145deg,#fff,#f3e7ff,#ffeaf5)!important;color:#98669a!important;box-shadow:inset 0 2px 4px #fff,0 3px 8px #a77ab033!important;font-size:21px!important}
      #homeRecentSearchInput{box-sizing:border-box;width:100%;height:36px;margin:8px 0;padding:8px 11px;border:1px solid #fff;border-radius:13px;background:#ffffffbd;color:#80547f;font:inherit;font-size:12px}
      #homeRecentSearchInput[hidden]{display:none!important}
      #homeRecent .recent-day-group{padding:6px 0;border-top:1px solid #f1dfed}
      #homeRecent .recent-day-heading{display:block;padding:4px 2px;color:#a16f98;font-size:11px}
      #homeRecent .recent-activity-row{display:flex;justify-content:space-between;gap:10px;padding:8px 4px;border:0!important;background:transparent!important}
      #homeRecent .recent-activity-row[hidden],#homeRecent .recent-day-group[hidden]{display:none!important}
      @media(max-width:420px){.home-important-date-form{grid-template-columns:1fr 1fr}.home-important-date-form button{grid-column:1/-1}}
      #homeRecent{order:5!important}
      #homeLauncher{order:3!important}
      #homeReminders{order:2!important}

      /* Override legacy index.html rules with matching specificity.
         The two main shortcuts must be floating circular glass bubbles, not square cards. */
      #home #homeLauncher .home-launcher-grid>button{
        display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;
        gap:7px!important;min-height:0!important;padding:5px 2px!important;
        border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;
      }
      #home #homeLauncher .home-launcher-grid>button:before,
      #home #homeLauncher .home-launcher-grid>button:after{content:none!important;display:none!important}
      #home #homeLauncher .home-launcher-grid>button .menu-icon{
        display:grid!important;place-items:center!important;position:relative!important;isolation:isolate!important;
        width:94px!important;height:94px!important;min-width:94px!important;min-height:94px!important;
        border:1px solid #ffffffed!important;border-radius:50%!important;overflow:hidden!important;
        background:radial-gradient(circle at 28% 18%,#fffffffa 0%,#ffffff9c 23%,#f8e9ffd9 58%,#f9dff0d9 100%)!important;
        box-shadow:inset 0 3px 8px #ffffffed,inset 0 -5px 12px #9c75b52b,0 8px 18px #92669c36!important;
      }
      #home #homeLauncher .home-launcher-grid>button .menu-icon:after{
        content:"";position:absolute;inset:5px;border:1px solid #ffffffa8;border-radius:50%;
        background:linear-gradient(145deg,#ffffff52,transparent 48%);pointer-events:none;
      }
      #home #homeLauncher .home-launcher-grid>button .menu-icon img.launcher-art{
        width:82px!important;height:82px!important;min-width:82px!important;min-height:82px!important;
        max-width:82px!important;max-height:82px!important;object-fit:contain!important;
        border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;
        filter:drop-shadow(0 4px 5px #74508038)!important;
      }
      #home #homeLauncher .home-launcher-grid>button b{
        display:block!important;padding:0!important;border:0!important;border-radius:0!important;
        background:transparent!important;box-shadow:none!important;color:#805078!important;
        font-size:13px!important;font-weight:750!important;text-align:center!important;
      }
      #home #homeLauncher{
        display:block!important;order:3!important;width:100%!important;min-width:0!important;
        margin:0!important;padding:2px 0 8px!important;border:0!important;border-radius:0!important;
        background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;
      }
      #home #homeLauncher .home-launcher-heading{display:none!important}
      #home #homeLauncher .home-launcher-grid{
        display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;
        align-items:start!important;justify-items:center!important;gap:16px!important;
        width:100%!important;margin:0!important;padding:4px 0!important;
      }
      #home #homeLauncher .home-launcher-grid>button,
      #home #homeLauncher .home-launcher-grid>button:hover,
      #home #homeLauncher .home-launcher-grid>button:focus,
      #home #homeLauncher .home-launcher-grid>button:active{
        box-sizing:border-box!important;display:flex!important;flex-direction:column!important;
        align-items:center!important;justify-content:flex-start!important;gap:8px!important;
        width:100%!important;min-width:0!important;min-height:0!important;height:auto!important;
        margin:0!important;padding:5px 2px 8px!important;border:0!important;border-radius:0!important;
        background:transparent!important;box-shadow:none!important;outline-offset:4px!important;
        transform:none!important;overflow:visible!important;
      }
      #home #homeLauncher .home-launcher-grid>button:before,
      #home #homeLauncher .home-launcher-grid>button:after{display:none!important;content:none!important}
      #home #homeLauncher .home-launcher-grid>button .menu-icon{
        box-sizing:border-box!important;position:relative!important;isolation:isolate!important;
        display:grid!important;place-items:center!important;flex:0 0 92px!important;
        width:92px!important;height:92px!important;min-width:92px!important;min-height:92px!important;
        margin:0 auto!important;padding:5px!important;overflow:hidden!important;
        border:1px solid rgba(255,255,255,.98)!important;border-radius:50%!important;
        background:radial-gradient(circle at 28% 17%,#fff 0%,#ffffffef 20%,#f9e7f8e8 57%,#e8e1ffed 100%)!important;
        box-shadow:inset 0 3px 8px #fff,inset 0 -6px 12px #a98ac52b,
          0 8px 19px #9364a33b,0 0 13px #f4c8e4a1!important;
        transition:transform .18s ease,box-shadow .18s ease!important;
      }
      #home #homeLauncher .home-launcher-grid>button .menu-icon:before{
        content:"";position:absolute;inset:5px;border:1px solid #ffffffc9;border-radius:50%;
        background:linear-gradient(145deg,#ffffff70,transparent 48%);pointer-events:none;z-index:0;
      }
      #home #homeLauncher .home-launcher-grid>button .menu-icon img.launcher-art{
        position:relative!important;z-index:1!important;display:block!important;
        width:68px!important;height:68px!important;min-width:68px!important;min-height:68px!important;
        max-width:68px!important;max-height:68px!important;object-fit:contain!important;
        margin:0!important;padding:0!important;border:0!important;border-radius:0!important;
        background:transparent!important;box-shadow:none!important;
        filter:drop-shadow(0 3px 2px #fff) drop-shadow(0 6px 7px #76508055)!important;
      }
      #home #homeLauncher .home-launcher-grid>button>b{
        display:block!important;width:100%!important;margin:0!important;padding:0!important;
        color:#805078!important;font-size:13px!important;font-weight:750!important;
        line-height:1.25!important;text-align:center!important;
        border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;
      }
      #home #homeLauncher .home-launcher-grid>button:active .menu-icon{
        transform:translateY(2px) scale(.96)!important;
        box-shadow:inset 0 4px 10px #a98ac544,0 3px 8px #9364a322!important;
      }
      @media(max-width:390px){
        #home #homeLauncher .home-launcher-grid>button .menu-icon{
          flex-basis:82px!important;width:82px!important;height:82px!important;min-width:82px!important;min-height:82px!important
        }
        #home #homeLauncher .home-launcher-grid>button .menu-icon img.launcher-art{
          width:60px!important;height:60px!important;min-width:60px!important;min-height:60px!important;
          max-width:60px!important;max-height:60px!important
        }
      }
    `;
    document.head.appendChild(style);
  }

  function settingsMenu() {
    const old = $('dashboardSettingsPopover');
    if (old) { old.remove(); return; }
    const overlay = document.createElement('div');
    overlay.id = 'dashboardSettingsPopover';
    overlay.className = 'dashboard-settings-popover';
    overlay.innerHTML = '<div class="dashboard-settings-menu" role="dialog" aria-label="Dashboard settings"><h3>Settings</h3><section class="dashboard-notification-settings"><h4>Phone reminders</h4><p class="muted">Optional alerts for dated debts when they become due while your wallet is open.</p><button type="button" class="soft" id="walletDebtNotificationsButton" onclick="walletEnableDebtNotifications()">Enable phone reminders</button><small id="walletDebtNotificationsStatus" class="muted" aria-live="polite">Checking notification availability…</small></section><button type="button" data-settings-backup>Backup &amp; Trash</button><button type="button" data-settings-close>Close</button></div>';
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target.closest('[data-settings-close]')) overlay.remove();
      if (event.target.closest('[data-settings-backup]')) {
        overlay.remove();
        if (typeof window.walletGo === 'function') window.walletGo('backup');
      }
    });
    document.body.appendChild(overlay);
    if (typeof window.walletDebtNotificationStatus === 'function') window.walletDebtNotificationStatus();
  }

  function refreshOverviewBacks() {
    const overview=$('moneyOverview');
    if(!overview)return;
    const copy=[
      'Personal available balance from tracked Salary and Extra Money funds.',
      'Current total across tracked savings accounts.',
      'Outstanding bills and debts, with repayment progress and reminders below.',
      'Apartment rent still due for the current month. Open Apartment for the full rent tracker.'
    ];
    [...overview.querySelectorAll('.money-overview-tile')].forEach((tile,index)=>{
      const amount=tile.querySelector('strong')?.textContent?.trim()||'';
      tile.dataset.back=(amount?amount+' · ':'')+(copy[index]||'Open this section for more details.');
    });
  }

  function addOverviewInteractions() {
    const overview = $('moneyOverview');
    if (!overview || overview.dataset.dashboardInteractions === 'yes') return;
    overview.dataset.dashboardInteractions = 'yes';
    const tiles = [...overview.querySelectorAll('.money-overview-tile')];
    const copy = [
      'Personal available balance from tracked Salary and Extra Money funds.',
      'Current total across tracked savings accounts.',
      'Outstanding bills and debts, with repayment progress and reminders below.',
      'Apartment rent still due for the current month. Open Apartment for the full rent tracker.'
    ];
    tiles.forEach((tile, index) => {
      const amount=tile.querySelector('strong')?.textContent?.trim()||'';
      tile.dataset.back = (amount ? amount+' · ' : '')+(copy[index] || 'Open this section for more details.');
      const amountNode=tile.querySelector('strong');
      if(amountNode)amountNode.setAttribute('aria-label','Amount revealed when card is flipped');
      tile.setAttribute('role', 'button');
      tile.setAttribute('tabindex', '0');
      tile.setAttribute('aria-label', 'Show details for ' + (tile.querySelector('small')?.textContent || 'financial category'));
      let lastTap = 0;
      let pending = null;
      const enterSpotlight = () => {
        const alreadySelected = overview.classList.contains('spotlight-mode') && tile.classList.contains('spotlight');
        overview.classList.add('spotlight-mode');
        tiles.forEach(item => {
          item.classList.remove('spotlight');
          item.classList.remove('is-flipped');
        });
        if (alreadySelected) {
          overview.classList.remove('spotlight-mode');
        } else {
          tile.classList.add('spotlight');
        }
      };
      tile.addEventListener('click', event => {
        // Keyboard-generated clicks should act immediately, not be interpreted as double taps.
        if (event.detail === 0) {
          if (overview.classList.contains('spotlight-mode')) {
            overview.classList.remove('spotlight-mode');
            tiles.forEach(item => item.classList.remove('spotlight'));
          } else {
            tile.classList.toggle('is-flipped');
          }
          return;
        }
        const now = Date.now();
        if (lastTap && now - lastTap <= 340) {
          clearTimeout(pending);
          pending = null;
          lastTap = 0;
          enterSpotlight();
          return;
        }
        lastTap = now;
        pending = setTimeout(() => {
          pending = null;
          lastTap = 0;
          if (overview.classList.contains('spotlight-mode')) {
            overview.classList.remove('spotlight-mode');
            tiles.forEach(item => item.classList.remove('spotlight'));
          } else {
            tile.classList.toggle('is-flipped');
          }
        }, 350);
      });
    });
  }

  function isolateMoneyHub() {
    const home = $('home');
    const panel = $('moneyhub');
    if (!home || !panel) return;
    if (home.contains(panel) && home.parentNode) {
      home.parentNode.insertBefore(panel, home.nextSibling);
    }
    // The full Money Hub is a separate screen, never Dashboard content.
    if (home.contains(panel)) panel.remove();
    panel.classList.add('hidden');
    panel.style.setProperty('display', 'none', 'important');
  }

  function applyDashboard() {
    const home = $('home');
    if (!home) return;
    isolateMoneyHub();
    if (home.dataset.dashboardSection1 === 'yes') return;
    home.classList.add('wallet-dashboard-v1');
    installStyles();

    // Reconcile any stale/duplicated Dashboard header before creating the single approved header.
    home.querySelectorAll('.dashboard-topbar').forEach(node => node.remove());
    home.querySelectorAll('.dashboard-settings-button').forEach(node => node.remove());
    const header = document.createElement('div');
    header.className = 'dashboard-topbar';
    header.innerHTML = '<h1>My Little Wallet 🐼</h1><div class="dashboard-topbar-actions"><button type="button" class="dashboard-backup-button" aria-label="Backup and Trash" title="Backup &amp; Trash" onclick="walletGo(\'backup\')"><img src="./backup-trash.png" alt="" aria-hidden="true"></button><button type="button" class="dashboard-settings-button" aria-label="Settings" title="Settings" onclick="walletOpenDashboardSettings()">⚙</button></div>';

    const add = $('centralAddTransaction');
    const reminders = $('homeReminders');
    const reminderHeading = reminders?.querySelector('.home-section-heading h2');
    if (reminderHeading) reminderHeading.textContent = "Penny's Reminders";
    if (reminders && !$('homeOtherReminders')) {
      const other = document.createElement('section');
      other.id = 'homeOtherReminders';
      other.className = 'home-other-reminders';
      other.innerHTML = '<div class="home-other-reminders-heading"><strong>Other Reminders &amp; Important Dates</strong><small>Keep important dates and savings goals in view.</small></div><div id="homeOtherDatesList" aria-live="polite"><p class="money-overview-note">No upcoming dates yet.</p></div><form id="homeImportantDateForm" class="home-important-date-form"><input id="homeImportantDateName" type="text" maxlength="80" placeholder="Reminder or important date" aria-label="Reminder name" required><input id="homeImportantDateDate" type="date" aria-label="Reminder date" required><button type="submit" aria-label="Add important date">＋ Add date</button></form>';
      reminders.appendChild(other);
    }
    const launcher = $('homeLauncher');
    const overview = $('moneyOverview');
    const recent = $('homeRecent');
    const pennyStage = home.querySelector('.penny-orbit-stage');
    const pennyTip = home.querySelector('.home-penny-tip');
    const pennyCheer = home.querySelector('.penny-home-cheer');

    if (reminders && pennyStage) reminders.insertBefore(pennyStage, reminders.firstChild);
    installRecentSearch();
    installImportantDateForm();
    renderOtherReminderDates();
    renderRecentPersonalOnly();
    installPennyClouds(pennyStage);
    if (reminders && pennyTip) reminders.appendChild(pennyTip);
    if (reminders && pennyCheer) reminders.appendChild(pennyCheer);

    // Preserve legacy dashboard tools off-screen without creating a visible or clickable "More" control.
    let legacyArchive = $('dashboardLegacyArchive');
    if (!legacyArchive) {
      legacyArchive = document.createElement('div');
      legacyArchive.id = 'dashboardLegacyArchive';
      legacyArchive.hidden = true;
      legacyArchive.setAttribute('aria-hidden', 'true');
      legacyArchive.setAttribute('inert', '');
      legacyArchive.style.setProperty('display', 'none', 'important');
    }
    const moreContent = legacyArchive;
    // Family Money is available from Add Transaction, not as a third main shortcut.
    launcher?.querySelector('button[aria-label="Family &amp; Managed Money"]')?.remove();
    launcher?.querySelector('button[onclick*="family"]')?.remove();
    // Backup & Trash belongs inside Settings only.
    launcher?.querySelector('.home-backup-shortcut')?.remove();
    const keep = new Set([header, add, reminders, launcher, overview, recent, legacyArchive]);
    [...home.children].filter(node => !keep.has(node)).forEach(node => moreContent.appendChild(node));

    if (add) home.appendChild(add);
    if (reminders) home.appendChild(reminders);
    if (launcher) home.appendChild(launcher);
    if (overview) home.appendChild(overview);
    home.appendChild(legacyArchive);
    // Recent Activity is the final visible Dashboard section, below every other tool.
    if (recent) home.appendChild(recent);
    home.insertBefore(header, home.firstChild);

    // Set authoritative flex order inline so older stylesheet rules cannot reorder sections.
    [
      [header, 0],
      [add, 1],
      [reminders, 2],
      [launcher, 3],
      [overview, 4],
      [legacyArchive, 5],
      [recent, 6]
    ].forEach(([node, order]) => {
      if (node) node.style.setProperty('order', String(order), 'important');
    });

    // Keep exactly one Family Money choice in the existing Add Transaction grid.
    // The HTML already defines this choice; reuse it instead of appending a duplicate.
    const choices = $('centralAddChoices');
    const choiceGrid = choices?.querySelector('.central-add-entry-grid');
    if (choiceGrid) {
      let familyChoice = [...choiceGrid.querySelectorAll('button')].find(button =>
        button.dataset.walletFamilyChoice === 'yes' ||
        /walletStartTransaction\(['"]family['"]\)/.test(button.getAttribute('onclick') || '')
      );
      if (!familyChoice) {
        familyChoice = document.createElement('button');
        familyChoice.type = 'button';
        familyChoice.textContent = 'Family Money';
        familyChoice.addEventListener('click', () => {
          if (typeof window.walletStartTransaction === 'function') window.walletStartTransaction('family');
        });
      }
      familyChoice.dataset.walletFamilyChoice = 'yes';
      const scanChoice = choiceGrid.querySelector('.central-scan-receipt-choice');
      if (scanChoice && familyChoice !== scanChoice.previousElementSibling) {
        choiceGrid.insertBefore(familyChoice, scanChoice);
      } else if (!familyChoice.parentNode) {
        choiceGrid.appendChild(familyChoice);
      }
    }

    // Arrange the six everyday transaction categories as the primary glass bubbles.
    // Keep the less-frequent transaction types available in a secondary disclosure.
    if(choiceGrid&&!choiceGrid.dataset.organized){
      choiceGrid.dataset.organized='yes';
      const buttons=[...choiceGrid.querySelectorAll(':scope > button')];
      const primaryTypes=['income','expense','savings','transfer','lending','family'];
      const icons={income:'💗',expense:'🍓',savings:'🌸',transfer:'🔄',lending:'🤝',family:'🌻'};
      const primary=document.createElement('div');primary.className='central-add-primary-grid';
      const advanced=document.createElement('div');advanced.className='central-add-advanced-grid';
      const more=document.createElement('details');more.className='central-add-advanced-fold';
      more.innerHTML='<summary>More transaction types</summary>';
      more.appendChild(advanced);
      const attach=document.createElement('div');attach.className='central-add-attach-actions';
      buttons.forEach(button=>{
        const handler=button.getAttribute('onclick')||'';
        const type=button.dataset.walletFamilyChoice==='yes'?'family':(handler.match(/walletStartTransaction\(['"]([^'"]+)['"]\)/)||[])[1];
        if(button.classList.contains('central-scan-receipt-choice')){button.remove();return;}
        const label=button.textContent.trim();
        if(primaryTypes.includes(type)){
          button.classList.add('central-add-category-bubble');
          button.innerHTML='<span class="central-add-choice-icon" aria-hidden="true">'+icons[type]+'</span><b>'+label+'</b>';
          primary.appendChild(button);
        }else advanced.appendChild(button);
      });
      const camera=document.createElement('button');camera.type='button';camera.className='central-add-attach-button';camera.textContent='📸 Take Photo';
      camera.addEventListener('click',()=>window.walletOpenReceiptPicker('camera'));
      const gallery=document.createElement('button');gallery.type='button';gallery.className='central-add-attach-button';gallery.textContent='🖼 Upload Picture';
      gallery.addEventListener('click',()=>window.walletOpenReceiptPicker('gallery'));
      attach.innerHTML='<span class="central-add-attach-label">Attach a receipt</span>';
      attach.append(camera,gallery);
      choiceGrid.replaceChildren(primary,more,attach);
    }
    window.walletOpenReceiptPicker=function(source){
      if(typeof window.receiptScannerOpen!=='function'){alert('Penny’s receipt scanner is still loading. Please try again.');return;}
      const picker=document.getElementById(source==='camera'?'receiptScanCamera':'receiptScanFile');
      if(!picker){alert('The selected receipt attachment control is unavailable.');return;}
      window.receiptScannerOpen();
      // Open the native camera/gallery picker synchronously inside the user's tap.
      picker.click();
    };

    // The approved Financial Overview order is Personal, Savings, Debt, Apartment.
    if (overview) {
      const heading = overview.querySelector('.money-overview-heading h2');
      const description = overview.querySelector('.money-overview-heading p');
      if (heading) heading.textContent = 'Financial Overview';
      if (description) description.textContent = 'A quick view of your four main areas.';
      overview.querySelectorAll('.money-overview-tile span').forEach(node=>node.textContent='Tap to reveal amount · double tap to focus');
      const tiles = [...overview.querySelectorAll('.money-overview-tile')];
      const funds = tiles.find(tile => tile.querySelector('#moFunds'));
      const savings = tiles.find(tile => tile.querySelector('#moSavings'));
      const debt = tiles.find(tile => tile.querySelector('#moDebt'));
      const lent = tiles.find(tile => tile.querySelector('#moLent'));
      if (funds) {
        const small = funds.querySelector('small'); if (small) small.textContent = 'Personal available balance';
        const span = funds.querySelector('span'); if (span) span.textContent = 'Salary + Extra Money';
      }
      if (savings) {
        const small = savings.querySelector('small'); if (small) small.textContent = 'Total savings';
        const span = savings.querySelector('span'); if (span) span.textContent = 'Across tracked accounts';
      }
      if (debt) {
        const small = debt.querySelector('small'); if (small) small.textContent = 'Debt remaining';
        const span = debt.querySelector('span'); if (span) span.textContent = 'Bills and debts still unpaid';
      }
      if (lent) {
        const small = lent.querySelector('small'); if (small) small.textContent = 'Apartment rent due';
        const amount = lent.querySelector('#moLent'); if (amount) amount.id = 'moRentDue';
        const span = lent.querySelector('span'); if (span) span.textContent = 'Outstanding this month';
        lent.classList.remove('lent'); lent.classList.add('apartment');
      }
      const detailRent = overview.querySelector('.money-overview-detail #moRentDue');
      if (detailRent) detailRent.id = 'moRentDueDetail';
      const grid = overview.querySelector('.money-overview-grid');
      if (grid) [funds, savings, debt, lent].filter(Boolean).forEach(tile => grid.appendChild(tile));
      addOverviewInteractions();
      refreshOverviewBacks();
    }
    // Mark complete only after every Dashboard move and control has been installed.
    home.dataset.dashboardSection1 = 'yes';
  }

  function renderOtherReminderDates() {
    const host = $('homeOtherDatesList');
    if (!host || typeof db === 'undefined') return;
    if (!Array.isArray(db.importantDates)) db.importantDates = [];
    const today = new Date(); today.setHours(0,0,0,0);
    const goals = (db.goals || []).filter(goal => goal && /^\d{4}-\d{2}-\d{2}$/.test(String(goal.deadline || '')))
      .map(goal => ({id:'goal-'+String(goal.name||''),name:goal.name||'Savings goal',date:String(goal.deadline),kind:'goal',target:Number(goal.target)||0,saved:typeof goalAmount==='function'?Number(goalAmount(goal.name))||0:0}));
    const personalDates = db.importantDates.filter(item => item && item.name && /^\d{4}-\d{2}-\d{2}$/.test(String(item.date||'')))
      .map(item => ({id:String(item.id||''),name:String(item.name),date:String(item.date),kind:'date',category:String(item.category||'Important date')}));
    const dates = [...personalDates,...goals]
      .filter(item => !Number.isNaN(new Date(item.date+'T00:00:00').getTime()))
      .sort((a,b) => a.date.localeCompare(b.date));
    if (!dates.length) {
      host.innerHTML = '<p class="money-overview-note">No upcoming dates or goal deadlines yet. Add a date above to keep it visible here.</p>';
      return;
    }
    host.innerHTML = dates.slice(0,10).map(item => {
      const due = new Date(item.date+'T00:00:00');
      const dateLabel = due.toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'});
      const status = due < today ? 'Past date' : due.getTime()===today.getTime() ? 'Today' : 'Upcoming';
      const detail = item.kind==='goal' ? 'Savings goal · '+status : (item.category+' · '+status);
      const trailing = item.kind==='goal' ? (typeof money==='function'?money(Math.max(0,item.target-item.saved)):Math.max(0,item.target-item.saved).toFixed(2))+' left' : '';
      return '<div class="home-other-date-row" data-important-date="'+(item.kind==='date'?'yes':'no')+'"><div><b>'+ (typeof esc==='function'?esc(item.name):item.name) +'</b><small>'+ (typeof esc==='function'?esc(detail):detail) +' · '+dateLabel+'</small></div><strong>'+trailing+'</strong>'+(item.kind==='date'?'<button type="button" data-remove-important-date="'+(typeof esc==='function'?esc(item.id):item.id)+'" aria-label="Remove '+(typeof esc==='function'?esc(item.name):item.name)+'">×</button>':'')+'</div>';
    }).join('');
  }

  function installImportantDateForm() {
    const form=$('homeImportantDateForm');
    if(!form||form.dataset.ready==='yes')return;
    form.dataset.ready='yes';
    const date=$('homeImportantDateDate');
    if(date&&!date.value){const now=new Date();date.value=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');}
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(typeof db==='undefined')return;
      if(!Array.isArray(db.importantDates))db.importantDates=[];
      const name=$('homeImportantDateName')?.value.trim(),value=$('homeImportantDateDate')?.value;
      if(!name||!value)return;
      const entry={id:'important-date-'+Date.now(),name,date:value,category:'Important date'};
      db.importantDates.unshift(entry);
      if(typeof window.save==='function'&&!window.save()){db.importantDates.shift();return;}
      $('homeImportantDateName').value='';
      renderOtherReminderDates();
    });
    const host=$('homeOtherDatesList');
    if(host&&!host.dataset.removeReady){
      host.dataset.removeReady='yes';
      host.addEventListener('click',event=>{
        const button=event.target.closest('[data-remove-important-date]');
        if(!button||typeof db==='undefined')return;
        const id=button.getAttribute('data-remove-important-date');
        const index=(db.importantDates||[]).findIndex(item=>String(item.id)===id);
        if(index<0||!confirm('Remove this important date?'))return;
        const removed=db.importantDates.splice(index,1)[0];
        if(typeof window.save==='function'&&!window.save()){db.importantDates.splice(index,0,removed);return;}
        renderOtherReminderDates();
      });
    }
  }

  function renderRecentPersonalOnly() {
    const host=$('recent');
    if(!host||typeof db==='undefined')return;
    const rows=(db.personal||[]).map((item,index)=>({item,index,date:String(item?.date||''),title:item?.desc||item?.description||'Personal record',detail:'Personal · '+(item?.cat||item?.category||item?.type||'Entry'),amount:(item?.type==='Expense'?-1:1)*(Number(item?.amount)||0)})).filter(row=>row.date).sort((a,b)=>b.date.localeCompare(a.date));
    const totalRows=rows.length;
    if(!recentShowAll)rows.splice(8);
    const groups=new Map();
    rows.forEach(row=>{if(!groups.has(row.date))groups.set(row.date,[]);groups.get(row.date).push(row);});
    const iconFor=detail=>/family/i.test(detail)?'🌻':/food|meal|grocery/i.test(detail)?'🍓':/transport|fuel|gas/i.test(detail)?'🚗':/saving/i.test(detail)?'🌸':/salary|income/i.test(detail)?'💗':/shopping/i.test(detail)?'🛍️':'✨';
    const html=[...groups.entries()].map(([date,items])=>{
      const label=new Date(date+'T00:00:00').toLocaleDateString('en-PH',{weekday:'long',month:'short',day:'numeric',year:'numeric'});
      return '<section class="recent-day-group"><b class="recent-day-heading">'+label+'</b>'+items.map(row=>{
        const linked=!!(row.item.familyLinkId||row.item.cardLinkId||row.item.hubLinkId);
        return '<div class="item recent-activity-row" data-personal-index="'+row.index+'"><span class="recent-category-icon" aria-hidden="true">'+iconFor(row.detail)+'</span><div class="recent-activity-copy"><b>'+ (typeof esc==='function'?esc(row.title):row.title) +'</b><div class="muted">'+(typeof esc==='function'?esc(row.detail):row.detail)+'</div></div><b class="recent-activity-amount">'+(row.amount>0?'+':row.amount<0?'−':'')+(typeof money==='function'?money(Math.abs(row.amount)):Math.abs(row.amount).toFixed(2))+'</b><span class="recent-activity-actions">'+(linked?'<small>Manage in Family Money</small>':'<button type="button" data-recent-edit>Edit</button><button type="button" data-recent-delete>Delete</button>')+'</span></div>';
      }).join('')+'</section>';
    }).join('');
    host.innerHTML=(html||'<span class="muted">No personal transactions yet.</span>')+(totalRows>8?'<button type="button" class="recent-show-more" data-recent-more>'+(recentShowAll?'Show less':'Show more')+'</button>':'');
    const query=$('homeRecentSearchInput')?.value.trim().toLowerCase();
    if(query)host.querySelectorAll('.recent-activity-row').forEach(row=>{row.hidden=!row.textContent.toLowerCase().includes(query);});
    host.querySelectorAll('.recent-day-group').forEach(group=>{group.hidden=!group.querySelector('.recent-activity-row:not([hidden])');});
    if(host.dataset.actionsBound!=='yes'){
      host.dataset.actionsBound='yes';
      host.addEventListener('click',event=>{
        const more=event.target.closest('[data-recent-more]');
        if(more){recentShowAll=!recentShowAll;renderRecentPersonalOnly();return;}
        const action=event.target.closest('[data-recent-edit],[data-recent-delete]');
        if(!action)return;
        const row=action.closest('[data-personal-index]'),index=Number(row?.dataset.personalIndex);
        const item=db.personal?.[index];
        if(!item)return;
        if(item.familyLinkId||item.cardLinkId||item.hubLinkId){alert(item.familyLinkId||item.cardLinkId?'This record is linked to Family & Managed Money. Edit or delete it there so both balances stay accurate.':'This record is linked to Money Hub. Edit or delete it in its original section so fund balances stay accurate.');return;}
        if(action.hasAttribute('data-recent-delete')){
          if(!confirm('Delete this transaction? This cannot be undone unless you restore a wallet backup.'))return;
          const removed=db.personal.splice(index,1)[0];
          if(typeof window.save==='function'&&!window.save()){db.personal.splice(index,0,removed);renderRecentPersonalOnly();return;}
          renderRecentPersonalOnly();return;
        }
        const before={desc:item.desc,date:item.date,amount:item.amount};
        const desc=prompt('Edit transaction description:',item.desc||item.description||'');
        if(desc===null)return;
        const date=prompt('Edit transaction date (YYYY-MM-DD):',item.date||'');
        if(date===null)return;
        const amountText=prompt('Edit amount (₱):',String(item.amount??''));
        if(amountText===null)return;
        const amount=Number(amountText);
        if(!desc.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(amount)||amount<=0){alert('Enter a description, a valid YYYY-MM-DD date, and an amount greater than zero.');return;}
        item.desc=desc.trim();item.date=date;item.amount=amount;
        if(typeof window.save==='function'&&!window.save()){Object.assign(item,before);renderRecentPersonalOnly();return;}
        renderRecentPersonalOnly();
      });
    }
  }

  function installPennyClouds(stage) {
    if (!stage) return;
    // The approved reminder panel uses Penny as its centerpiece, not a second
    // shortcut launcher. Remove the legacy eight-button cloud navigation.
    stage.querySelectorAll('.penny-cloud-nav').forEach(nav => nav.remove());

    if (!document.getElementById('penny-reminder-finish-style')) {
      const style = document.createElement('style');
      style.id = 'penny-reminder-finish-style';
      style.textContent = `
        #homeReminders{display:block!important;visibility:visible!important}
        #homeReminders .penny-orbit-stage{display:flex!important;justify-content:center!important;align-items:center!important;width:100%!important;margin:0 auto 10px!important}
        #homeReminders .penny-hero{width:100%!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important}
        #homeReminders .penny-welcome-picture,#homeReminders .penny-welcome-message{margin-left:auto!important;margin-right:auto!important;text-align:center!important}
        #homeReminders .home-section-heading{position:relative;display:block;padding-right:0!important}
        #homeReminders .penny-reminder-count{display:inline-flex;align-items:center;justify-content:center;max-width:100%;margin:4px 0 8px;padding:5px 11px;border:1px solid rgba(255,255,255,.95);border-radius:999px;background:linear-gradient(145deg,#fff,#f7e9ff,#ffeaf4);box-shadow:inset 0 2px 4px #fff,0 3px 9px #9e72a322;color:#865b86;font-size:10px;font-weight:750;line-height:1.3}
        #homeReminders .money-watch-row{display:grid!important;grid-template-columns:minmax(0,1fr) auto;gap:4px 8px;align-items:center;padding:9px 10px!important;border:1px solid rgba(255,255,255,.96)!important;border-radius:14px!important;background:linear-gradient(120deg,#ffffffd9,#f8efffd9,#fff0f6d9)!important;box-shadow:inset 0 1px 3px #fff,0 3px 8px #9e72a315!important}
        #homeReminders .money-watch-copy{min-width:0;display:flex;flex-direction:column;gap:3px}
        #homeReminders .money-watch-copy b{overflow-wrap:anywhere;color:#80547f;font-size:11px}
        #homeReminders .money-watch-copy small{color:#967f98;font-size:9px;line-height:1.35}
        #homeReminders .money-watch-row>strong{white-space:nowrap;color:#795477;font-size:11px}
        #homeReminders .money-watch-open{grid-column:1/-1;justify-self:start;min-height:27px!important;margin-top:2px;padding:4px 10px!important;border:1px solid #fff!important;border-radius:999px!important;background:linear-gradient(145deg,#fff,#f2e7ff,#ffe9f3)!important;box-shadow:inset 0 1px 3px #fff,0 2px 5px #9e72a322!important;color:#80547f!important;font-size:10px!important;font-weight:750!important}
        #homeReminders .money-watch-open:active{transform:translateY(1px) scale(.98)}
        #homeOtherReminders{display:block!important;margin-top:12px!important;padding:12px!important;border:1px solid #ffffffed!important;border-radius:18px!important;background:linear-gradient(135deg,#ffffffb8,#f0e8ffd1,#ffeaf4c7)!important;box-shadow:inset 0 2px 6px #fff,0 5px 13px #a77ab01c!important}
        #homeOtherReminders .home-other-reminders-heading strong{font-size:12px!important;color:#80547f!important}
        #homeOtherReminders .home-other-reminders-heading small{font-size:10px!important;line-height:1.45!important}
        #homeOtherDatesList{display:flex!important;flex-direction:column!important;gap:7px!important}
        #homeOtherDatesList .home-other-date-row{display:grid!important;grid-template-columns:minmax(0,1fr) auto auto!important;align-items:center!important;gap:7px!important;padding:9px 10px!important;border:1px solid #ffffffd9!important;border-radius:13px!important;background:#ffffffb8!important;box-shadow:inset 0 1px 3px #fff!important}
        #homeOtherDatesList .home-other-date-row>div{min-width:0!important}
        #homeOtherDatesList .home-other-date-row b{display:block;overflow-wrap:anywhere;color:#80547f!important;font-size:11px!important}
        #homeOtherDatesList .home-other-date-row small{display:block;margin-top:3px;color:#927b93!important;font-size:9px!important;line-height:1.35!important}
        #homeOtherDatesList .home-other-date-row>strong{white-space:nowrap;color:#8b6689!important;font-size:10px!important}
        #homeOtherDatesList .home-other-date-row button{width:25px!important;height:25px!important;min-height:25px!important;flex:0 0 25px!important;border:1px solid #fff!important;background:linear-gradient(145deg,#fff,#f7eaff)!important;box-shadow:0 2px 6px #9e72a322!important}
        .home-important-date-form{grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto!important;gap:7px!important;margin-top:10px!important}
        .home-important-date-form input{min-width:0!important;height:38px!important;border:1px solid #ffffffed!important;border-radius:12px!important;background:#ffffffd1!important;box-shadow:inset 0 1px 3px #fff!important;color:#80547f!important;font-size:10px!important}
        .home-important-date-form button{min-height:38px!important;padding:6px 10px!important;border-radius:12px!important;white-space:nowrap!important}
        @media(max-width:420px){.home-important-date-form{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}.home-important-date-form button{grid-column:1/-1!important}#homeOtherDatesList .home-other-date-row{grid-template-columns:minmax(0,1fr) auto auto!important}}
        @media(min-width:420px){#homeReminders .money-watch-row{grid-template-columns:minmax(0,1fr) auto auto!important}#homeReminders .money-watch-open{grid-column:auto!important;justify-self:end!important;margin-top:0!important}}

        /* Panda Dreamland: visible, softly twinkling glitter across the dashboard cards. */
        @keyframes walletDreamlandTwinkle{0%,100%{opacity:.28;transform:scale(.72) rotate(-12deg)}45%{opacity:1;transform:scale(1.12) rotate(12deg)}}
        #homeReminders,#homeOtherReminders,#moneyOverview,#centralAddTransaction,#homeLauncher{position:relative!important;isolation:isolate}
        #homeReminders::after,#homeOtherReminders::after,#moneyOverview::after,#centralAddTransaction::after,#homeLauncher::after{content:"✦";position:absolute;z-index:4;top:11px;right:15px;pointer-events:none;color:#fff;text-shadow:0 0 4px #fff,0 0 9px #f5a8df,0 0 15px #cba8ff;font-size:18px;line-height:1;animation:walletDreamlandTwinkle 2.8s ease-in-out infinite}
        #homeReminders::before,#homeOtherReminders::before,#moneyOverview::before,#centralAddTransaction::before,#homeLauncher::before{content:"✧";position:absolute;z-index:4;left:13px;bottom:12px;pointer-events:none;color:#fff;text-shadow:0 0 4px #fff,0 0 9px #eeb5e8,0 0 14px #bca8ff;font-size:14px;line-height:1;animation:walletDreamlandTwinkle 3.6s ease-in-out .7s infinite}
        #homeReminders .home-section-heading,#homeReminders .penny-orbit-stage,#homeReminders .money-overview-watchlist,#homeReminders #homeOtherReminders,#homeOtherReminders>* ,#moneyOverview>* ,#centralAddTransaction>* ,#homeLauncher>*{position:relative;z-index:1}
        @media(prefers-reduced-motion:reduce){#homeReminders::before,#homeReminders::after,#homeOtherReminders::before,#homeOtherReminders::after,#moneyOverview::before,#moneyOverview::after,#centralAddTransaction::before,#centralAddTransaction::after,#homeLauncher::before,#homeLauncher::after{animation:none;opacity:.75}}

        /* Dreamland pastel rainbow: richer pink, lavender, peach, aqua and lilac glass. */
        #homeReminders{background:linear-gradient(128deg,rgba(255,218,239,.94),rgba(231,220,255,.94) 52%,rgba(213,246,244,.88))!important;border-color:#fff!important;box-shadow:inset 0 2px 10px #fff,0 9px 25px rgba(190,117,174,.22)!important}
        #homeReminders .penny-hero{background:linear-gradient(120deg,rgba(255,255,255,.72),rgba(255,231,246,.58),rgba(232,224,255,.62))!important;border:1px solid rgba(255,255,255,.86)!important}
        #homeReminders .money-overview-watchlist{background:linear-gradient(135deg,rgba(255,255,255,.78),rgba(255,235,247,.72),rgba(236,230,255,.72))!important}
        #homeOtherReminders{background:linear-gradient(135deg,rgba(255,226,241,.92),rgba(235,226,255,.94),rgba(224,246,245,.88))!important}
        #centralAddTransaction{background:linear-gradient(130deg,rgba(255,207,232,.88),rgba(226,211,255,.92),rgba(255,230,218,.82))!important;box-shadow:inset 0 2px 9px #fff,0 9px 25px rgba(181,111,169,.24)!important}
        .central-add-entry-button{background:linear-gradient(125deg,#fff0f8,#f0e7ff 58%,#ffe9e1)!important;border-color:#fff!important;color:#854575!important}
        .central-add-entry-plus{background:linear-gradient(145deg,#f28fbd,#b18be9 58%,#80cfc9)!important}
        .central-add-primary-grid button.central-add-category-bubble:nth-child(1){background:linear-gradient(145deg,#fff1f5,#ffd6e7,#f5e4ff)!important}
        .central-add-primary-grid button.central-add-category-bubble:nth-child(2){background:linear-gradient(145deg,#f3edff,#dcd1ff,#e9e4ff)!important}
        .central-add-primary-grid button.central-add-category-bubble:nth-child(3){background:linear-gradient(145deg,#fff5e9,#ffdfc5,#ffe9ef)!important}
        .central-add-primary-grid button.central-add-category-bubble:nth-child(4){background:linear-gradient(145deg,#e9fbf7,#c9f0e9,#e6f5ff)!important}
        .central-add-primary-grid button.central-add-category-bubble:nth-child(5){background:linear-gradient(145deg,#f4f0ff,#e4d9ff,#fce8ff)!important}
        .central-add-primary-grid button.central-add-category-bubble:nth-child(6){background:linear-gradient(145deg,#fff8e9,#ffebc9,#ffe5ed)!important}
        #homeLauncher .home-launcher-grid>button{color:#825078!important}
        #homeLauncher .home-launcher-grid>button:after{background:radial-gradient(ellipse at 28% 12%,rgba(255,255,255,.96),rgba(255,255,255,.34) 32%,transparent 60%),linear-gradient(145deg,rgba(255,220,239,.46),rgba(222,211,255,.48),rgba(210,244,241,.38))!important;border:1px solid rgba(255,255,255,.96)!important;box-shadow:inset 0 2px 8px #fff,inset 0 -5px 12px rgba(161,121,190,.16),0 7px 18px rgba(151,103,166,.2)!important}
        #moneyOverview{background:linear-gradient(130deg,rgba(255,218,239,.94),rgba(228,219,255,.94),rgba(220,246,244,.9))!important;box-shadow:inset 0 2px 10px #fff,0 9px 24px rgba(169,112,166,.22)!important}
        #moneyOverview .money-overview-tile:nth-child(1){background:radial-gradient(ellipse at 22% 12%,#fff 0%,#ffffff7a 28%,transparent 56%),linear-gradient(145deg,#ffd9eb,#f2dfff 62%,#fff0f7)!important}
        #moneyOverview .money-overview-tile:nth-child(2){background:radial-gradient(ellipse at 22% 12%,#fff 0%,#ffffff7a 28%,transparent 56%),linear-gradient(145deg,#d9f4ee,#d9eaff 58%,#eee5ff)!important}
        #moneyOverview .money-overview-tile:nth-child(3){background:radial-gradient(ellipse at 22% 12%,#fff 0%,#ffffff7a 28%,transparent 56%),linear-gradient(145deg,#ffe4d4,#ffe8c9 58%,#ffdced)!important}
        #moneyOverview .money-overview-tile:nth-child(4){background:radial-gradient(ellipse at 22% 12%,#fff 0%,#ffffff7a 28%,transparent 56%),linear-gradient(145deg,#e3ddff,#e9e0ff 58%,#d9efff)!important}
      `;
      document.head.appendChild(style);
    }

    const reminders = $('homeReminders');
    const heading = reminders?.querySelector('.home-section-heading');
    if (heading && !heading.querySelector('.penny-reminder-count')) {
      const count = document.createElement('span');
      count.className = 'penny-reminder-count';
      count.setAttribute('role', 'status');
      count.setAttribute('aria-live', 'polite');
      heading.appendChild(count);
    }

    const watch = $('moDueList');
    const updateCount = () => {
      const count = heading?.querySelector('.penny-reminder-count');
      if (!count || !watch) return;
      const rows = watch.querySelectorAll('.money-watch-row');
      const total = rows.length;
      count.textContent = total ? total + ' item' + (total === 1 ? '' : 's') + ' need attention' : 'All clear for now';
      count.dataset.count = String(total);
    };
    updateCount();
    if (watch && !watch.dataset.pennyCountObserver) {
      const observer = new MutationObserver(updateCount);
      observer.observe(watch, { childList: true, subtree: true });
      watch.dataset.pennyCountObserver = 'yes';
    }
  }

  function installRecentSearch() {
    const recent=$('homeRecent');
    const summary=recent?.querySelector('.home-recent-collapse>summary');
    if(!summary||$('homeRecentSearchInput'))return;
    const button=document.createElement('button');
    button.type='button';button.className='home-recent-search-bubble';button.setAttribute('aria-label','Search recent activity');button.title='Search recent activity';button.textContent='⌕';
    const input=document.createElement('input');
    input.type='search';input.id='homeRecentSearchInput';input.placeholder='Search your activity';input.setAttribute('aria-label','Search recent activity');input.hidden=true;
    button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();input.hidden=!input.hidden;if(!input.hidden){recent.querySelector('.home-recent-collapse').open=true;input.focus();}else{input.value='';renderRecentPersonalOnly();}});
    input.addEventListener('input',renderRecentPersonalOnly);
    summary.append(button);
    recent.querySelector('.home-recent-collapse').insertBefore(input,recent.querySelector('#recent'));
  }

  // Keep the Dashboard's Recent Activity limited to the user's own Personal records.
  if (typeof window.render === 'function' && !window.render.__dashboardPersonalOnly) {
    const originalRender = window.render;
    const wrappedRender = function () {
      const result = originalRender.apply(this, arguments);
      renderRecentPersonalOnly();
      renderOtherReminderDates();
      return result;
    };
    wrappedRender.__dashboardPersonalOnly = true;
    window.render = wrappedRender;
  }

  // Keep the Apartment figure in both its card and the expanded detail list in sync.
  if (typeof window.renderMoneyOverview === 'function' && !window.renderMoneyOverview.__dashboardRentSync) {
    const originalMoneyOverview = window.renderMoneyOverview;
    const wrappedMoneyOverview = function () {
      const result = originalMoneyOverview.apply(this, arguments);
      renderOtherReminderDates();
      refreshOverviewBacks();
      const tileValue = $('moRentDue');
      const detailValue = $('moRentDueDetail');
      if (tileValue && detailValue) detailValue.textContent = tileValue.textContent;
      return result;
    };
    wrappedMoneyOverview.__dashboardRentSync = true;
    window.renderMoneyOverview = wrappedMoneyOverview;
  }

  window.walletOpenDashboardSettings = settingsMenu;

  // Keep the full Money Hub outside and hidden whenever Dashboard is active.
  function dashboardIsActive() {
    const home = $('home');
    return !!home && !home.classList.contains('hidden') && home.style.display !== 'none';
  }
  function enforceMoneyHubSeparation() {
    const home = $('home');
    const panel = $('moneyhub');
    if (!home || !panel) return;
    if (home.contains(panel) && home.parentNode) {
      home.parentNode.insertBefore(panel, home.nextSibling);
    }
    if (dashboardIsActive()) {
      if (!panel.classList.contains('hidden')) panel.classList.add('hidden');
      if (panel.style.getPropertyValue('display') !== 'none' ||
          panel.style.getPropertyPriority('display') !== 'important') {
        panel.style.setProperty('display', 'none', 'important');
      }
    }
  }
  if (!window.__walletMoneyHubGuardObserver && typeof MutationObserver !== 'undefined') {
    const bodyObserver = new MutationObserver(enforceMoneyHubSeparation);
    if (document.body) bodyObserver.observe(document.body, { childList: true, subtree: true });
    const panel = $('moneyhub');
    if (panel) bodyObserver.observe(panel, { attributes: true, attributeFilter: ['class', 'style'] });
    window.__walletMoneyHubGuardObserver = bodyObserver;
  }

  // Both Dashboard entry points are used by the legacy app; guard both.
  if (typeof window.walletGo === 'function' && !window.walletGo.__moneyHubIsolation) {
    const originalWalletGo = window.walletGo;
    const guardedWalletGo = function (tab, subtab) {
      const result = originalWalletGo.apply(this, arguments);
      if (tab === 'home') enforceMoneyHubSeparation();
      return result;
    };
    guardedWalletGo.__moneyHubIsolation = true;
    window.walletGo = guardedWalletGo;
  }
  if (typeof window.walletGoToDashboard === 'function' && !window.walletGoToDashboard.__moneyHubIsolation) {
    const originalDashboardEntry = window.walletGoToDashboard;
    const guardedDashboardEntry = function () {
      const result = originalDashboardEntry.apply(this, arguments);
      enforceMoneyHubSeparation();
      return result;
    };
    guardedDashboardEntry.__moneyHubIsolation = true;
    window.walletGoToDashboard = guardedDashboardEntry;
  }
  enforceMoneyHubSeparation();
  renderOtherReminderDates();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyDashboard, { once: true });
  else applyDashboard();
  // Re-apply after a restored page if the first layout pass was interrupted.
  window.addEventListener('pageshow', applyDashboard);
})();