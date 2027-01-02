/* Money Hub Section 2 — navigation and expandable-card polish.
   Existing records, calculations, and save handlers are deliberately untouched. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);

  function styles() {
    if ($('moneyHubSection2Styles')) return;
    const style = document.createElement('style');
    style.id = 'moneyHubSection2Styles';
    style.textContent = `
      #moneyhub>.card:first-child{margin-bottom:12px!important}
      #moneyhub>.card:first-child .grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}
      #moneyhub>.card:first-child .metric{min-height:76px;padding:11px!important;border-radius:18px!important}
      #moneyhub .hub-tabs{
        display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;
        gap:11px!important;margin:12px 0 14px!important;
      }

      /* Final Dreamland navigation: artwork sits in round glass bubbles, never square tiles. */
      #moneyhub .hub-tabs{
        display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;
        align-items:start!important;justify-items:center!important;gap:16px 8px!important;
        width:100%!important;overflow:visible!important;white-space:normal!important;
        padding:14px 4px 18px!important;margin:12px 0 14px!important;
      }
      #moneyhub .hub-tabs>.hub-tab,
      #moneyhub .hub-tabs>.hub-tab:hover,
      #moneyhub .hub-tabs>.hub-tab:focus,
      #moneyhub .hub-tabs>.hub-tab:active,
      #moneyhub .hub-tabs>.hub-tab.active,
      #moneyhub .hub-tabs>.hub-tab.hub-tab-wide{
        position:relative!important;display:flex!important;flex-direction:column!important;
        align-items:center!important;justify-content:flex-start!important;gap:7px!important;
        grid-column:auto!important;flex:none!important;width:100%!important;min-width:0!important;
        max-width:none!important;height:auto!important;min-height:0!important;padding:0 2px 5px!important;
        overflow:visible!important;border:0!important;border-radius:0!important;
        color:#80547f!important;background:transparent!important;box-shadow:none!important;
        outline:0!important;transform:none!important;filter:none!important;
      }
      #moneyhub .hub-tabs>.hub-tab:before,
      #moneyhub .hub-tabs>.hub-tab:after{display:none!important;content:none!important}
      #moneyhub .hub-tabs>.hub-tab>img{
        display:block!important;box-sizing:border-box!important;width:88px!important;height:88px!important;
        min-width:88px!important;min-height:88px!important;max-width:88px!important;max-height:88px!important;
        padding:8px!important;object-fit:contain!important;border:1px solid rgba(255,255,255,.99)!important;
        border-radius:50%!important;
        background:radial-gradient(circle at 27% 15%,rgba(255,255,255,.98),rgba(255,255,255,.4) 32%,transparent 58%),linear-gradient(145deg,rgba(255,255,255,.82),rgba(255,215,238,.52),rgba(218,207,255,.62))!important;
        box-shadow:inset 0 3px 7px #fff,inset 0 -5px 9px rgba(153,112,190,.14),0 7px 16px rgba(145,91,157,.18),0 0 15px rgba(255,158,211,.16)!important;
        filter:drop-shadow(0 3px 4px rgba(113,74,122,.16))!important;
      }
      #moneyhub .hub-tabs>.hub-tab .hub-tab-label{
        display:block!important;width:100%!important;max-width:112px!important;
        font-size:12px!important;font-weight:800!important;line-height:1.25!important;
        text-align:center!important;white-space:normal!important;color:#80547f!important;
      }
      #moneyhub .hub-tabs>.hub-tab .hub-tab-chevron{position:static!important;margin-top:-2px!important;font-size:14px!important;color:#b17ca8!important}
      #moneyhub .hub-tabs>.hub-tab.active{outline:0!important;box-shadow:none!important}
      #moneyhub .hub-tabs>.hub-tab.active>img{box-shadow:inset 0 3px 8px #fff,0 9px 19px rgba(165,91,154,.22),0 0 22px rgba(244,143,203,.3)!important}
      #moneyhub .hub-tabs>.hub-add-transaction .hub-add-plus{
        width:88px!important;height:88px!important;min-width:88px!important;min-height:88px!important;
        border:1px solid rgba(255,255,255,.99)!important;border-radius:50%!important;
        font-size:42px!important;color:#fff!important;
        background:radial-gradient(circle at 27% 15%,rgba(255,255,255,.98),rgba(255,255,255,.4) 32%,transparent 58%),linear-gradient(145deg,rgba(255,255,255,.82),rgba(255,215,238,.52),rgba(218,207,255,.62))!important;
        box-shadow:inset 0 3px 7px #fff,inset 0 -5px 9px rgba(153,112,190,.14),0 7px 16px rgba(145,91,157,.18)!important;
      }
      #moneyhub .hub-tabs>.hub-add-transaction .hub-tab-chevron{display:none!important}
      #moneyhub .hub-family-link .hub-family-icon{
        flex:0 0 70px!important;width:70px!important;height:70px!important;
        border:1px solid rgba(255,255,255,.98)!important;border-radius:50%!important;
        background:radial-gradient(circle at 27% 15%,#fff,rgba(255,255,255,.4) 36%,transparent 62%),linear-gradient(145deg,rgba(255,255,255,.8),rgba(255,215,238,.45),rgba(218,207,255,.5))!important;
        box-shadow:inset 0 3px 7px #fff,0 6px 14px rgba(145,91,157,.16)!important;
      }
      #moneyhub .hub-family-link .hub-family-icon img{width:68px!important;height:68px!important;object-fit:contain!important}
      @media(max-width:380px){
        #moneyhub .hub-tabs{gap:14px 4px!important}
        #moneyhub .hub-tabs>.hub-tab>img,#moneyhub .hub-tabs>.hub-add-transaction .hub-add-plus{width:76px!important;height:76px!important;min-width:76px!important;min-height:76px!important}
        #moneyhub .hub-tabs>.hub-tab .hub-tab-label{font-size:11px!important}
      }

      #moneyhub .hub-tabs>.hub-tab{
        position:relative!important;display:flex!important;flex-direction:column!important;
        align-items:center!important;justify-content:center!important;gap:5px!important;
        min-width:0!important;min-height:112px!important;padding:12px 8px!important;
        overflow:hidden!important;border:1px solid rgba(255,255,255,.98)!important;
        border-radius:24px!important;color:#80547f!important;
        background:
          radial-gradient(ellipse at 25% 8%,rgba(255,255,255,1),rgba(255,255,255,.35) 30%,transparent 55%),
          linear-gradient(145deg,rgba(255,255,255,.9),rgba(255,220,239,.76) 54%,rgba(225,215,255,.82))!important;
        box-shadow:inset 0 3px 7px rgba(255,255,255,1),inset 0 -5px 9px rgba(165,127,199,.13),0 7px 16px rgba(154,96,151,.16),0 0 17px rgba(255,158,211,.18)!important;
        -webkit-backdrop-filter:blur(12px) saturate(1.55)!important;backdrop-filter:blur(12px) saturate(1.55)!important;
        transition:transform .18s ease,box-shadow .18s ease,filter .18s ease!important;
      }
      #moneyhub .hub-tabs>.hub-tab:before{
        content:"";position:absolute;left:12%;right:12%;top:5px;height:35%;
        border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.78),transparent);pointer-events:none;
      }
      #moneyhub .hub-tabs>.hub-tab>img{width:58px!important;height:58px!important;object-fit:contain!important;filter:drop-shadow(0 5px 6px rgba(113,74,122,.25))!important}
      #moneyhub .hub-tabs>.hub-tab .hub-tab-label{font-size:12px!important;font-weight:800!important;line-height:1.2!important;text-align:center!important;color:#80547f!important}
      #moneyhub .hub-tabs>.hub-tab .hub-tab-chevron{position:absolute;right:10px;bottom:8px;font-size:14px;color:#b17ca8}
      #moneyhub .hub-tabs>.hub-tab.active{transform:translateY(-2px) scale(1.015)!important;box-shadow:inset 0 3px 8px #fff,0 9px 19px rgba(165,91,154,.22),0 0 22px rgba(244,143,203,.34)!important;outline:2px solid rgba(235,174,215,.55)}
      #moneyhub .hub-tabs>.hub-tab:active{transform:scale(.96)!important;filter:saturate(1.12)}
      #moneyhub .hub-tabs>.hub-tab.hub-tab-wide{grid-column:auto!important;min-height:112px!important}
      #moneyhub .hub-family-link{
        display:flex!important;align-items:center!important;gap:12px!important;width:100%!important;
        min-height:76px!important;margin:0 0 14px!important;padding:11px 15px!important;
        text-align:left!important;border:1px solid rgba(255,255,255,.98)!important;border-radius:22px!important;
        color:#80547f!important;background:radial-gradient(ellipse at 20% 5%,rgba(255,255,255,.98),transparent 48%),linear-gradient(120deg,rgba(226,250,244,.9),rgba(237,229,255,.88) 52%,rgba(255,225,240,.9))!important;
        box-shadow:inset 0 3px 7px #ffffffd9,0 7px 16px rgba(154,96,151,.14)!important;
        -webkit-backdrop-filter:blur(12px) saturate(1.4)!important;backdrop-filter:blur(12px) saturate(1.4)!important;
      }
      #moneyhub .hub-family-link:active{transform:scale(.985)!important}
      #moneyhub .hub-family-link .hub-family-icon{display:grid;place-items:center;flex:0 0 48px;height:48px;border-radius:50%;font-size:25px;background:linear-gradient(145deg,#fff,#f9dff0);box-shadow:inset 0 2px 5px #fff,0 4px 9px #9f679f2b}
      #moneyhub .hub-family-link .hub-family-icon img{display:block;width:44px;height:44px;object-fit:contain;border:0;border-radius:50%;background:transparent;box-shadow:none;filter:drop-shadow(0 3px 4px rgba(117,80,128,.2))}
      #moneyhub .hub-payday-fold{display:block;margin:10px 0 14px;padding:0;overflow:hidden;border:1px solid rgba(255,255,255,.98);border-radius:21px;background:linear-gradient(145deg,rgba(255,255,255,.94),rgba(255,239,248,.9) 55%,rgba(239,232,255,.92));box-shadow:inset 0 2px 5px #fff,0 6px 15px rgba(157,104,159,.12)}
      #moneyhub .hub-payday-fold>summary{display:flex;align-items:center;justify-content:space-between;min-height:56px;padding:13px 15px;list-style:none;cursor:pointer;color:#87547d;font-weight:800}
      #moneyhub .hub-payday-fold>summary::-webkit-details-marker{display:none}
      #moneyhub .hub-payday-fold>summary:after{content:"＋";font-size:18px;color:#bd83aa}
      #moneyhub .hub-payday-fold[open]>summary:after{content:"－"}
      #moneyhub .hub-payday-fold>.hub-fold-inner{padding:0 10px 10px}
      #moneyhub .hub-payday-fold>.hub-fold-inner>.payday-planner-card{margin:0!important;padding:12px!important;border:0!important;border-radius:14px!important;box-shadow:none!important;background:transparent!important}
      #moneyhub .hub-history-fold{display:block;margin:10px 0!important;padding:0!important;overflow:hidden;border:1px solid rgba(255,255,255,.98)!important;border-radius:21px!important;background:linear-gradient(145deg,rgba(255,255,255,.94),rgba(255,239,248,.9) 55%,rgba(239,232,255,.92))!important;box-shadow:inset 0 2px 5px #fff,0 6px 15px rgba(157,104,159,.12)!important}
      #moneyhub .hub-history-fold>summary{display:flex;align-items:center;justify-content:space-between;min-height:56px;padding:13px 15px;list-style:none;cursor:pointer;color:#87547d;font-weight:800}
      #moneyhub .hub-history-fold>summary::-webkit-details-marker{display:none}
      #moneyhub .hub-history-fold>summary:after{content:"＋";font-size:18px;color:#bd83aa}
      #moneyhub .hub-history-fold[open]>summary:after{content:"－"}
      #moneyhub .hub-history-fold>.hub-fold-inner{padding:0 10px 10px}
      #moneyhub .hub-history-fold>.hub-fold-inner>h3{display:none!important}
      #moneyhub .hub-history-fold>.hub-fold-inner>#hubSpendTable{margin-top:0!important}

      #moneyhub .hub-family-link .hub-family-copy{display:flex;flex-direction:column;gap:3px;min-width:0}
      #moneyhub .hub-family-link strong{font-size:13px;color:#80547f}
      #moneyhub .hub-family-link small{font-size:11px;font-weight:600;color:#9b7597}
      #moneyhub .hub-family-link .hub-family-arrow{margin-left:auto;font-size:19px;color:#b17ca8}
      #moneyhub .hub-subpanel{margin:8px 0 14px!important}
      #moneyhub .hub-content-fold{display:block;margin:10px 0!important;padding:0!important;overflow:hidden;border:1px solid rgba(255,255,255,.98)!important;border-radius:21px!important;background:linear-gradient(145deg,rgba(255,255,255,.94),rgba(255,239,248,.9) 55%,rgba(239,232,255,.92))!important;box-shadow:inset 0 2px 5px #fff,0 6px 15px rgba(157,104,159,.12)!important}
      #moneyhub .hub-content-fold>summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:56px;padding:13px 15px;list-style:none;cursor:pointer;color:#87547d;font-weight:800}
      #moneyhub .hub-content-fold>summary::-webkit-details-marker{display:none}
      #moneyhub .hub-content-fold>summary:after{content:"＋";font-size:18px;color:#bd83aa}
      #moneyhub .hub-content-fold[open]>summary:after{content:"－"}
      #moneyhub .hub-content-fold .hub-fold-inner{padding:0 10px 10px}
      #moneyhub .hub-content-fold .hub-fold-inner>.card{margin:0!important;padding:12px!important;border:0!important;border-radius:14px!important;box-shadow:none!important;background:transparent!important}
      #moneyhub .hub-content-fold .hub-fold-inner>.card>h2:first-child,
      #moneyhub .hub-content-fold .hub-fold-inner>.card>h3:first-child{display:none!important}
      #moneyhub .hub-debt-groups{display:flex;flex-direction:column;gap:9px}
      #moneyhub .hub-debt-lender-fold{overflow:hidden;border:1px solid rgba(255,255,255,.96);border-radius:18px;background:linear-gradient(145deg,rgba(255,255,255,.86),rgba(242,232,255,.76));box-shadow:inset 0 2px 5px #fff,0 5px 12px rgba(151,105,160,.09)}
      #moneyhub .hub-debt-lender-fold>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 13px;list-style:none;cursor:pointer;color:#80547f;font-weight:850}
      #moneyhub .hub-debt-lender-fold>summary::-webkit-details-marker{display:none}
      #moneyhub .hub-debt-lender-fold>summary:after{content:"＋";color:#b17ca8;font-size:17px}
      #moneyhub .hub-debt-lender-fold[open]>summary:after{content:"－"}
      #moneyhub .hub-debt-lender-meta{font-size:10px;font-weight:750;color:#a17e9c;text-align:right}
      #moneyhub .hub-debt-lender-body{display:flex;flex-direction:column;gap:7px;padding:0 9px 10px}
      #moneyhub .hub-debt-loan-label{padding:5px 9px 0;color:#a17a9d;font-size:10px;font-weight:800}
      #moneyhub .hub-debt-lender-body .hub-record{margin:0}
      #moneyhub .hub-history-import{margin:14px 0;padding:11px;border:1px solid rgba(255,255,255,.95);border-radius:20px;background:rgba(255,255,255,.55)}
      #moneyhub .hub-history-import>summary{cursor:pointer;list-style:none;font-weight:800;color:#87547d;padding:5px}
      #moneyhub .hub-history-import>summary::-webkit-details-marker{display:none}
      #moneyhub .hub-history-import[open]>summary{padding-bottom:10px}
      #moneyhub .hub-add-transaction .hub-add-plus{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;font-size:38px;line-height:1;color:#fff;background:linear-gradient(145deg,#ef9ac4,#a98be3);box-shadow:inset 0 3px 6px #ffffffb8,0 6px 12px #9f679f38}
      @media(max-width:360px){#moneyhub .hub-tabs{gap:8px!important}#moneyhub .hub-tabs>.hub-tab{min-height:102px!important}#moneyhub .hub-tabs>.hub-tab>img{width:51px!important;height:51px!important}}
      @media(prefers-reduced-motion:reduce){#moneyhub .hub-tabs>.hub-tab{transition:none!important}}

      /* Final Panda Dreamland navigation: dimensional round glass, not square tiles. */
      #moneyhub .hub-tabs{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:17px 8px!important;align-items:start!important;justify-items:center!important;background:transparent!important;padding:15px 4px 18px!important}
      #moneyhub .hub-tabs>.hub-tab,#moneyhub .hub-tabs>.hub-tab:hover,#moneyhub .hub-tabs>.hub-tab:focus,#moneyhub .hub-tabs>.hub-tab:active,#moneyhub .hub-tabs>.hub-tab.active{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;width:100%!important;height:auto!important;min-height:0!important;padding:0 2px 6px!important;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;outline:0!important;overflow:visible!important;transform:none!important}
      #moneyhub .hub-tabs>.hub-tab:before,#moneyhub .hub-tabs>.hub-tab:after{content:none!important;display:none!important}
      #moneyhub .hub-tabs>.hub-tab>img{display:block!important;width:84px!important;height:84px!important;min-width:84px!important;min-height:84px!important;max-width:84px!important;max-height:84px!important;padding:7px!important;object-fit:contain!important;border:1px solid #fff!important;border-radius:50%!important;background:radial-gradient(circle at 26% 14%,#fff,rgba(255,255,255,.45) 30%,transparent 58%),linear-gradient(145deg,rgba(255,218,239,.88),rgba(222,211,255,.9) 58%,rgba(205,242,238,.8))!important;box-shadow:inset 0 3px 8px #fff,inset 0 -5px 10px rgba(153,112,190,.18),0 8px 18px rgba(145,91,157,.2),0 0 18px rgba(255,158,211,.2)!important}
      #moneyhub .hub-tabs>.hub-tab .hub-tab-label{max-width:112px!important;color:#78476f!important;font-size:12px!important;font-weight:850!important;text-align:center!important;line-height:1.25!important}
      #moneyhub .hub-tabs>.hub-tab .hub-tab-chevron{position:static!important;color:#b17ca8!important}
      #moneyhub .hub-family-link{background:linear-gradient(125deg,rgba(255,211,234,.9),rgba(224,213,255,.92) 55%,rgba(211,242,239,.88))!important;border:1px solid #fff!important;box-shadow:inset 0 3px 8px #fff,0 8px 20px rgba(157,104,159,.18)!important}
      #moneyhub .hub-family-link .hub-family-icon{width:70px!important;height:70px!important;flex-basis:70px!important;background:radial-gradient(circle at 25% 14%,#fff,rgba(255,255,255,.42) 38%,transparent 64%),linear-gradient(145deg,#ffe0ef,#e6dcff,#d9f3ef)!important;border:1px solid #fff!important;box-shadow:inset 0 3px 7px #fff,0 6px 14px rgba(145,91,157,.18)!important}
      #moneyhub .hub-family-link .hub-family-icon img{width:66px!important;height:66px!important;object-fit:contain!important;border:0!important;border-radius:50%!important;background:transparent!important;box-shadow:none!important}
      #moneyhub .hub-payday-fold,#moneyhub .hub-history-fold,#moneyhub .hub-content-fold{background:linear-gradient(130deg,rgba(255,220,239,.94),rgba(229,219,255,.95) 56%,rgba(216,244,240,.92))!important;border:1px solid #fff!important;box-shadow:inset 0 2px 8px #fff,0 8px 19px rgba(165,105,164,.16)!important}
      #moneyhub .hub-payday-fold>summary,#moneyhub .hub-history-fold>summary,#moneyhub .hub-content-fold>summary{color:#78476f!important}
      @media(max-width:390px){#moneyhub .hub-tabs>.hub-tab>img{width:74px!important;height:74px!important;min-width:74px!important;min-height:74px!important}}
      /* FINAL override must come after all legacy tile rules in this injected stylesheet. */
      #moneyhub .hub-tabs{
        display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;
        align-items:start!important;justify-items:center!important;gap:15px 7px!important;
        width:100%!important;padding:12px 3px 16px!important;margin:12px 0 14px!important;
        overflow:visible!important;white-space:normal!important;
      }
      #moneyhub .hub-tabs>.hub-tab,
      #moneyhub .hub-tabs>.hub-tab:hover,
      #moneyhub .hub-tabs>.hub-tab:focus,
      #moneyhub .hub-tabs>.hub-tab:active,
      #moneyhub .hub-tabs>.hub-tab.active,
      #moneyhub .hub-tabs>.hub-tab.hub-tab-wide{
        display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;
        gap:7px!important;grid-column:auto!important;width:100%!important;min-width:0!important;max-width:none!important;
        height:auto!important;min-height:0!important;padding:0 2px 5px!important;margin:0!important;
        overflow:visible!important;border:0!important;border-radius:0!important;outline:0!important;
        background:transparent!important;box-shadow:none!important;transform:none!important;
      }
      #moneyhub .hub-tabs>.hub-tab:before,#moneyhub .hub-tabs>.hub-tab:after{content:none!important;display:none!important}
      #moneyhub .hub-tabs>.hub-tab>img{
        display:block!important;flex:0 0 82px!important;width:82px!important;height:82px!important;
        min-width:82px!important;min-height:82px!important;max-width:82px!important;max-height:82px!important;
        margin:0 auto!important;padding:7px!important;object-fit:contain!important;border:1px solid #ffffff!important;
        border-radius:50%!important;background:radial-gradient(circle at 27% 15%,#fff,rgba(255,255,255,.4) 35%,transparent 60%),linear-gradient(145deg,rgba(255,255,255,.82),rgba(255,215,238,.5),rgba(218,207,255,.62))!important;
        box-shadow:inset 0 3px 7px #fff,0 7px 16px rgba(145,91,157,.18)!important;
      }
      #moneyhub .hub-tabs>.hub-tab .hub-tab-label{
        display:block!important;width:100%!important;max-width:112px!important;font-size:12px!important;
        font-weight:800!important;line-height:1.25!important;text-align:center!important;white-space:normal!important;
      }
      #moneyhub .hub-tabs>.hub-tab .hub-tab-chevron{position:static!important;margin-top:-2px!important}
      #moneyhub .hub-tabs>.hub-tab.active{outline:0!important;box-shadow:none!important}
      #moneyhub .hub-tabs>.hub-tab.active>img{box-shadow:inset 0 3px 8px #fff,0 8px 18px rgba(165,91,154,.23),0 0 18px rgba(244,143,203,.25)!important}
      @media(max-width:390px){
        #moneyhub .hub-tabs{gap:13px 4px!important}
        #moneyhub .hub-tabs>.hub-tab>img{width:72px!important;height:72px!important;min-width:72px!important;min-height:72px!important;flex-basis:72px!important}
        #moneyhub .hub-tabs>.hub-tab .hub-tab-label{font-size:11px!important}
      }
    `;
    document.head.appendChild(style);
  }

  function groupIncomePanels(hub) {
    const salary = $('hubSalaryPanel');
    const extra = $('hubPersonalPanel');
    if (!hub || !salary || !extra || $('hubIncomeFold')) return;
    const fold = document.createElement('details');
    fold.id = 'hubIncomeFold';
    fold.className = 'hub-content-fold hub-income-fold';
    fold.innerHTML = '<summary>Income · Salary &amp; Extra Money</summary><div class="hub-fold-inner"></div>';
    const inner = fold.querySelector('.hub-fold-inner');
    // Keep the original panel IDs and form controls intact for existing handlers.
    hub.insertBefore(fold, extra);
    inner.append(salary, extra);
  }

  function separateSpendingHistory(panel) {
    if (!panel || panel.dataset.spendingHistorySeparated === 'yes') return;
    const history = panel.querySelector('#hubSpendTable');
    const heading = [...panel.querySelectorAll('h3')].find(el => el.textContent.trim() === 'Spending history');
    const sourceCard = heading?.closest('.card');
    if (!history || !heading || !sourceCard) return;
    const historyFold = document.createElement('details');
    historyFold.className = 'hub-history-fold';
    historyFold.innerHTML = '<summary>Spending History</summary><div class="hub-fold-inner"></div>';
    const inner = historyFold.querySelector('.hub-fold-inner');
    inner.append(heading, history);
    sourceCard.insertAdjacentElement('afterend', historyFold);
    panel.dataset.spendingHistorySeparated = 'yes';
  }

  function foldPanelCards(panel) {
    if (!panel) return;
    [...panel.children].forEach(card => {
      if (!card.classList.contains('card') || card.parentElement.classList.contains('hub-fold-inner')) return;
      const heading = card.querySelector(':scope > h2,:scope > h3');
      const title = heading?.textContent?.trim() || 'Wallet details';
      const details = document.createElement('details');
      details.className = 'hub-content-fold';
      const summary = document.createElement('summary');
      summary.textContent = title;
      const inner = document.createElement('div');
      inner.className = 'hub-fold-inner';
      card.parentNode.insertBefore(details, card);
      details.append(summary, inner);
      inner.appendChild(card);
    });
  }


  function walletData() { return window.walletFamilyBridge?.db || window.db; }

  function groupDebtRecords(containerId, collectionName, getGroup, getTitle, getBalance) {
    const host = $(containerId), data = walletData();
    if (!host || !Array.isArray(data?.[collectionName])) return;
    const list = host.querySelector('.hub-record-list');
    if (!list || list.dataset.lenderGrouped === 'yes') return;
    const records = data[collectionName];
    const groups = new Map();
    [...list.querySelectorAll(':scope > .hub-record')].forEach(article => {
      const match = (article.getAttribute('onclick') || '').match(/recordMenu\('[^']+',\s*(\d+)\)/);
      if (!match) return;
      const record = records[Number(match[1])];
      if (!record) return;
      const groupName = String(getGroup(record) || 'Unspecified').trim() || 'Unspecified';
      if (!groups.has(groupName)) groups.set(groupName, []);
      groups.get(groupName).push({ article, record });
    });
    if (!groups.size) return;
    const grouped = document.createElement('div');
    grouped.className = 'hub-debt-groups';
    [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).forEach(([name, entries]) => {
      const fold = document.createElement('details');
      fold.className = 'hub-debt-lender-fold';
      const total = getBalance ? entries.reduce((sum, item) => sum + Math.max(0, Number(getBalance(item.record)) || 0), 0) : 0;
      const summary = document.createElement('summary');
      summary.innerHTML = '<span class="hub-debt-lender-name"></span><span class="hub-debt-lender-meta"></span>';
      summary.querySelector('.hub-debt-lender-name').textContent = name;
      summary.querySelector('.hub-debt-lender-meta').textContent = entries.length + (entries.length === 1 ? ' record' : ' records') + (getBalance ? ' · ' + (typeof window.money === 'function' ? window.money(total) : total.toFixed(2)) : '');
      const body = document.createElement('div');
      body.className = 'hub-debt-lender-body';
      entries.forEach(({article,record}) => {
        if (getTitle) {
          const title = document.createElement('div');
          title.className = 'hub-debt-loan-label';
          title.textContent = getTitle(record);
          body.appendChild(title);
        }
        body.appendChild(article);
      });
      fold.append(summary, body);
      grouped.appendChild(fold);
    });
    list.replaceWith(grouped);
    grouped.dataset.lenderGrouped = 'yes';
  }

  function organizeDebtLedgers() {
    groupDebtRecords('hubBorrowingsTable','hubBorrowings',x=>x.lender,x=>x.reason||'Borrowed money',x=>typeof window.hubBorrowingOutstanding==='function'?window.hubBorrowingOutstanding(x):Math.max(0,(+x.amount||0)-(walletData()?.hubBorrowingRepayments||[]).filter(r=>r.borrowingId===x.id).reduce((n,r)=>n+(+r.amount||0),0)));
    groupDebtRecords('hubBorrowingRepaymentsTable','hubBorrowingRepayments',x=>walletData()?.hubBorrowings?.find(d=>d.id===x.borrowingId)?.lender||'Unmatched lender',x=>walletData()?.hubBorrowings?.find(d=>d.id===x.borrowingId)?.reason||'Repayment',null);
    groupDebtRecords('hubLoansTable','hubLoans',x=>x.borrower,x=>x.reason||'Personal loan',x=>typeof window.hubLoanOutstanding==='function'?window.hubLoanOutstanding(x):Math.max(0,(+x.amount||0)-(walletData()?.hubLoanRepayments||[]).filter(r=>r.loanId===x.id).reduce((n,r)=>n+(+r.amount||0),0)));
    groupDebtRecords('hubLoanRepaymentsTable','hubLoanRepayments',x=>walletData()?.hubLoans?.find(d=>d.id===x.loanId)?.borrower||'Unmatched borrower',x=>walletData()?.hubLoans?.find(d=>d.id===x.loanId)?.reason||'Repayment',null);
  }

  function observeDebtLedgers() {
    ['hubBorrowingsTable','hubBorrowingRepaymentsTable','hubLoansTable','hubLoanRepaymentsTable'].forEach(id => {
      const host = $(id);
      if (!host || host.dataset.debtGroupObserver === 'yes') return;
      host.dataset.debtGroupObserver = 'yes';
      new MutationObserver(() => organizeDebtLedgers()).observe(host, { childList: true });
    });
    organizeDebtLedgers();
  }

  function install() {
    const hub = $('moneyhub');
    if (!hub || hub.dataset.moneyHubSection2 === 'yes') return;
    styles();
    observeDebtLedgers();

    // Six agreed destinations: three expandable areas, two linked sections, and Add Transaction.
    const tabs = hub.querySelector('.hub-tabs');
    if (tabs) {
      const historicalTab = tabs.querySelector('[data-hub-tab="historical"]');
      if (historicalTab) historicalTab.remove();
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'hub-tab hub-add-transaction';
      add.setAttribute('aria-label', 'Add Transaction');
      add.innerHTML = '<span class="hub-add-plus" aria-hidden="true">＋</span><span class="hub-tab-label">Add Transaction</span><span class="hub-tab-chevron" aria-hidden="true">＋</span>';
      add.addEventListener('click', () => {
        if (typeof window.walletGo === 'function') window.walletGo('home');
        window.setTimeout(() => { if (typeof window.walletToggleAddTransaction === 'function') window.walletToggleAddTransaction(); }, 80);
      });
      tabs.appendChild(add);
    }

    // Family & Managed Money is a separate destination, never part of Personal totals.
    if (tabs && !$('hubFamilyManagedLink')) {
      const familyLink = document.createElement('button');
      familyLink.type = 'button';
      familyLink.id = 'hubFamilyManagedLink';
      familyLink.className = 'hub-family-link';
      familyLink.innerHTML = '<span class="hub-family-icon" aria-hidden="true"><img src="./file_00000000da2c8211a5d57192327c567a.webp" alt=""></span><span class="hub-family-copy"><strong>Family &amp; Managed Money</strong><small>Separate entrusted funds and balances · not included in Personal totals</small></span><span class="hub-family-arrow" aria-hidden="true">›</span>';
      familyLink.addEventListener('click', () => {
        if (typeof window.walletGo === 'function') window.walletGo('family');
      });
      tabs.insertAdjacentElement('afterend', familyLink);
    }

    // Move Payday Planner into Money Hub and keep it collapsed until opened.
    const payday = $('paydayPlannerCard');
    if (payday && !payday.closest('.hub-payday-fold')) {
      const paydayFold = document.createElement('details');
      paydayFold.className = 'hub-payday-fold';
      paydayFold.innerHTML = '<summary>Payday Planner</summary><div class="hub-fold-inner"></div>';
      hub.insertBefore(paydayFold, tabs || hub.firstChild);
      paydayFold.querySelector('.hub-fold-inner').appendChild(payday);
      payday.querySelector('.money-overview-kicker')?.remove();
      const title = payday.querySelector('h3');
      if (title) title.remove();
    }
    // Salary and Extra Money share one expandable Income section.
    groupIncomePanels(hub);
    // Keep Expenses and its History in separate expandable cards; other areas stay separate too.\n    separateSpendingHistory($('hubSpendingPanel'));
    ['hubTransfersPanel','hubLoansPanel','hubSavingsPanel'].forEach(id => foldPanelCards($(id)));
    // Preserve the original My Money tab behavior after grouping its two income panels.
    if (typeof window.hubTab === 'function') window.hubTab('mymoney', true);

    // Keep the historical Notes importer available without making it a main shortcut.
    const historical = $('hubHistoricalPanel');
    if (historical && historical.parentElement === hub) {
      const fold = document.createElement('details');
      fold.className = 'hub-history-import';
      fold.innerHTML = '<summary>Notes Import · Historical records (review first)</summary>';
      hub.insertBefore(fold, historical);
      fold.appendChild(historical);
      historical.classList.remove('hidden');
      historical.hidden = true;
      fold.addEventListener('toggle', () => {
        if (fold.open) {
          historical.hidden = false;
          if (typeof window.hubTab === 'function') window.hubTab('historical', true);
        } else {
          historical.hidden = true;
          historical.classList.add('hidden');
        }
      });
    }

    // Savings content is rendered lazily; fold each newly-rendered card as it appears.
    const savings = $('hubSavingsPanel');
    if (savings) {
      const observer = new MutationObserver(() => foldPanelCards(savings));
      observer.observe(savings, { childList: true });
    }
    const originalHubTab = window.hubTab;
    if (typeof originalHubTab === 'function' && !originalHubTab.__section2Wrapped) {
      const wrapped = function () {
        const result = originalHubTab.apply(this, arguments);
        const incomeFold = $('hubIncomeFold');
        const salaryPanel = $('hubSalaryPanel');
        const extraPanel = $('hubPersonalPanel');
        if (incomeFold && salaryPanel && extraPanel) {
          incomeFold.hidden = salaryPanel.classList.contains('hidden') && extraPanel.classList.contains('hidden');
        }
        if (arguments[0] === 'savings') foldPanelCards(savings);
        if (arguments[0] === 'mymoney') foldPanelCards($('hubTransfersPanel'));
        return result;
      };
      wrapped.__section2Wrapped = true;
      window.hubTab = wrapped;
    }
    hub.dataset.moneyHubSection2 = 'yes';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
