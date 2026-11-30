let basePrice = 0;
let qty = 1;


document.addEventListener("click", (e) => {
  const btn = e.target.closest(".cart-btn");
  if (!btn) return;

  console.log("btn has clicked");
  const cartSection = document.querySelector(".cart-section");
  if (cartSection) {
    cartSection.style.display = "flex";
  }

  const card = btn.closest(".headphn-card");
  const productImg = card ? card.querySelector("img") : null;
  const emptyDiv = document.querySelector(".cart-info");

  if (productImg && emptyDiv) {
    emptyDiv.innerHTML = "";
    emptyDiv.appendChild(productImg.cloneNode(true));
  }

  const totalTag = card ? card.querySelector("p") : null;
  const cartTotal = document.querySelector("#cart-total");
  if (totalTag && cartTotal) {
    cartTotal.textContent = totalTag.textContent;
  };

const pEl = card ? card.querySelector('p') : null;
const totalBox = document.querySelector('#cart-total');
const countBox = document.querySelector('#qty');

if (pEl && totalBox) {
  unitPrice = parseFloat(pEl.textContent.replace(/[^0-9.]/g, '')) || 0;
  count = 1;
  if (countBox) countBox.textContent = count;
  totalBox.textContent = '$' + (unitPrice * count).toFixed(2);
}
document.addEventListener('click', (e) => {
  const countBox = document.querySelector('#qty');
  const totalBox = document.querySelector('#cart-total');
  if (!countBox || !totalBox) return;

  if (e.target.closest('.plus-btn')) count++;
  if (e.target.closest('.minus-btn') && count > 1) count--;

  countBox.textContent = count;
  totalBox.textContent = '$' + (unitPrice * count).toFixed(2);
});


  

});

// cart section close btn

document.addEventListener("click", (e) => {
  const clBtn = document.querySelector(".cart-section");
  if (!clBtn) return;

  if (e.target.closest(".close-btn")) {
    clBtn.style.display = "none";
  }

  if (e.target.closest(".parchase-btn")) {
      if (e.target.closest(".parchase-btn")) {
    const modal = document.createElement("div");
    modal.innerHTML = `
      <div style="position:fixed; inset:0; background:rgba(13,15,18,0.8); backdrop-filter:blur(6px); display:flex; justify-content:center; align-items:center; z-index:10000; padding:20px;">
        <div style="background:#16191f; border:1px solid #a855f7; border-radius:16px; padding:28px 24px; max-width:340px; width:100%; text-align:center; color:#f8fafc; box-shadow:0 0 25px rgba(168,85,247,0.3);">
          <h3 style="font-size:1.3rem; margin-bottom:10px; color:#ffffff;">Notice</h3>
          <p style="font-size:0.95rem; color:#94a3b8; margin-bottom:20px;">Purchase will be available soon!</p>
          <button class="ok-popup-btn" style="width:100%; padding:10px; background:#7e22ce; color:#fff; border:none; border-radius:10px; font-weight:600; cursor:pointer;">OK</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector(".ok-popup-btn").onclick = () => modal.remove();
  }

  }
});



