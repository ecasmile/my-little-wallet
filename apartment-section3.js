/* Apartment Section 3 — simplify the property workspace without changing records.
   Existing tenant/payment forms and accounting handlers remain the source of truth. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);

  function styles() {
    if ($('apartmentSection3Styles')) return;
    const style = document.createElement('style');
    style.id = 'apartmentSection3Styles';
    style.textContent = `
      #apartment{display:flex;flex-direction:column;gap:11px}
      #apartment>.card,#apartment>.apartment-section-fold{
        margin:0!important;border:1px solid rgba(255,255,255,.96)!important;
        border-radius:22px!important;
        background:linear-gradient(145deg,rgba(255,255,255,.94),rgba(255,235,247,.86) 56%,rgba(235,229,255,.9))!important;
        box-shadow:inset 0 2px 7px rgba(255,255,255,.98),0 7px 18px rgba(151,99,154,.12)!important;
      }
      #apartment>.card:first-child{padding:13px!important}
      #apartment>.card:first-child h2{margin:1px 0 5px;color:#984777;font-size:19px}
      #apartment>.card:first-child .notice{margin:0;padding:9px 11px;border-radius:14px;background:#fff9; font-size:12px}
      #apartment .apartment-section-fold{display:block;overflow:hidden;padding:0!important}
      #apartment .apartment-section-fold>summary,
      #apartment .apartment-fold>summary{
        display:flex;align-items:center;justify-content:space-between;gap:10px;
        min-height:54px;padding:13px 15px;list-style:none;cursor:pointer;
        color:#87527e;font-weight:800
      }
      #apartment .apartment-section-fold>summary::-webkit-details-marker,
      #apartment .apartment-fold>summary::-webkit-details-marker{display:none}
      #apartment .apartment-section-fold>summary:after,
      #apartment .apartment-fold>summary:after{content:"＋";font-size:18px;color:#b77da8}
      #apartment .apartment-section-fold[open]>summary:after,
      #apartment .apartment-fold[open]>summary:after{content:"－"}
      #apartment .apartment-section-fold>.apartment-section-content{padding:0 12px 12px}
      #apartment .apartment-section-fold>.apartment-section-content>.card{margin:0!important;padding:5px!important;border:0!important;box-shadow:none!important;background:transparent!important}
      #apartment .apartment-section-fold>.apartment-section-content>.card>h3:first-child{margin-top:4px}
      #apartment #tenantDetail{border-radius:22px!important;border:1px solid #fff!important;background:linear-gradient(145deg,#fff,#f5edff,#fff0f7)!important}
      #apartment .apartment-fold{margin:0!important;border:1px solid #fff!important;border-radius:21px!important;background:#ffffffa8!important;overflow:hidden}
      #apartment .apartment-fold-content{padding:0 12px 12px}
      #apartment .apartment-fold-content>.card{margin:8px 0!important;border-radius:17px!important;background:#ffffffa6!important}
      #apartment .apartment-subfold{margin-top:10px;padding:0 10px;border:1px solid #fff;border-radius:15px;background:#ffffff80}
      #apartment .apartment-subfold>summary{padding:9px 2px;color:#90658a;font-weight:700;cursor:pointer}
      #apartment .apartment-subfold .grid{padding-bottom:8px}
      #apartment input,#apartment select,#apartment textarea{border-radius:12px}
      #apartment .primary{border-radius:15px!important;box-shadow:inset 0 2px 5px #ffffff80,0 4px 10px #a56a9d26}
      #apartment .muted{font-size:11px;line-height:1.45}
      #apartment #tList{display:grid;gap:9px}
      #apartment #tList>*{border-radius:16px}
      @media(prefers-reduced-motion:reduce){#apartment *{scroll-behavior:auto!important}}
    `;
    document.head.appendChild(style);
  }

  function foldCard(card, title, id) {
    if (!card || card.parentElement?.classList.contains('apartment-section-content')) return;
    const details = document.createElement('details');
    details.className = 'apartment-section-fold';
    if (id) details.id = id;
    const summary = document.createElement('summary');
    summary.textContent = title;
    const content = document.createElement('div');
    content.className = 'apartment-section-content';
    card.parentNode.insertBefore(details, card);
    details.append(summary, content);
    content.appendChild(card);
  }

  function install() {
    const apartment = $('apartment');
    if (!apartment || apartment.dataset.apartmentSection3 === 'yes') return;
    styles();

    // Keep the financial summary and tenant list immediately visible.
    // Put the longer entry form behind a tap-to-expand panel.
    const paymentCard = [...apartment.children].find(el =>
      el.classList.contains('card') && el.querySelector('#payTenant') && el.querySelector('#payAmount')
    );
    foldCard(paymentCard, '💵 Record tenant payment', 'apartmentRecordPaymentFold');

    // Make the current monthly collection report a clear, independent expandable panel.
    const collection = $('apTenantCollectionCard');
    if (collection) {
      collection.open = false;
      collection.classList.add('apartment-fold');
    }

    // Keep notes visible on the payment form; print layout already controls statement output.
    const note = $('payNote');
    if (note) {
      const label = note.previousElementSibling;
      if (label && label.tagName === 'LABEL') label.textContent = 'Payment note / reason (optional)';
    }
    apartment.dataset.apartmentSection3 = 'yes';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
