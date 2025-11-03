// Mobile Money & WhatsApp checkout script (no real payments)
// MoMo: Derrick Agyekum – 0551467488 (MTN MoMo)
// WhatsApp base (international): 233551467488

document.addEventListener('DOMContentLoaded', () => {
  const buyButtons = document.querySelectorAll('.buy-btn');
  const modal = document.getElementById('checkoutModal');
  const closeModal = document.getElementById('closeModal');
  const modalProduct = document.getElementById('modalProduct');
  const modalPrice = document.getElementById('modalPrice');
  const whatsappBtn = document.getElementById('whatsappBtn');
  const iPaidBtn = document.getElementById('iPaid');
  const orderSuccess = document.getElementById('orderSuccess');
  const form = document.getElementById('checkoutForm');

  let selectedProduct = null;
  let selectedPrice = null;

  buyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.card');
      selectedProduct = card.dataset.title;
      selectedPrice = card.dataset.price;
      modalProduct.textContent = selectedProduct;
      modalPrice.textContent = '₵' + selectedPrice;
      orderSuccess.classList.add('hidden');
      modal.classList.add('show');
    });
  });

  closeModal.addEventListener('click', () => {
    modal.classList.remove('show');
    form.reset();
  });

  // Build WhatsApp message and open chat
  whatsappBtn.addEventListener('click', () => {
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const address = document.getElementById('custAddress').value.trim();

    if (!name || !phone || !address) {
      alert('Please fill your name, phone and address before continuing.');
      return;
    }

    // Pre-filled message content
    const momoInfo = 'Send payment to: Derrick Agyekum – 0551467488 (MTN MoMo).';
    const message = `Hello Derrick,%0AI'd like to buy: *${selectedProduct}*%0APrice: ₵${selectedPrice}%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AAddress: ${encodeURIComponent(address)}%0A%0A${encodeURIComponent(momoInfo)}%0A%0AThank you.`;

    // WhatsApp link (international, Ghana number)
    const waLink = `https://wa.me/233551467488?text=${message}`;

    // Open WhatsApp in new tab/window
    window.open(waLink, '_blank');
  });

  // I Paid button shows confirmation (customer clicks after sending payment)
  iPaidBtn.addEventListener('click', () => {
    const name = document.getElementById('custName').value.trim();
    if (!name) {
      alert('Please enter your name so we can confirm your order when you return.');
      return;
    }
    orderSuccess.classList.remove('hidden');
    orderSuccess.textContent = '✅ Thank you — we received your payment notice. We will confirm and prepare your order shortly.';
    // Optionally reset form after a short delay
    setTimeout(() => {
      form.reset();
      modal.classList.remove('show');
    }, 2400);
  });

  // Close modal when pressing Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      modal.classList.remove('show');
      form.reset();
    }
  });

  // Click outside modal to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
      form.reset();
    }
  });
});
