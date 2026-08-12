/* ════════════════════════════════════════════════════════
   BRITOL GROUP — Contact Forms Handling
   ════════════════════════════════════════════════════════ */

function initForms() {
  document.addEventListener('DOMContentLoaded', () => {
    // ── Quote Form ─────────────────────────
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
      quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = quoteForm.querySelector('#quoteName').value.trim();
        const email = quoteForm.querySelector('#quoteEmail').value.trim();
        const phone = quoteForm.querySelector('#quotePhone').value.trim();
        const serviceSelect = quoteForm.querySelector('#quoteService');
        const serviceText = serviceSelect && serviceSelect.selectedIndex >= 0 ? serviceSelect.options[serviceSelect.selectedIndex].text : '';
        const message = quoteForm.querySelector('#quoteMessage').value.trim();

        if (!name || !email || !phone) {
          showNotification('Please fill in all required fields.', 'error');
          return;
        }

        if (!isValidEmail(email)) {
          showNotification('Please enter a valid email address.', 'error');
          return;
        }

        // WhatsApp redirection without backend dependency
        const whatsappNumber = '61405585405';
        let waMessage = `Hello Britol Group,\n\nI would like to request a free quote (South East Melbourne):\n\n` +
          `• Full Name: ${name}\n` +
          `• Email: ${email}\n` +
          `• Phone: ${phone}\n`;

        if (serviceText && serviceSelect.value) {
          waMessage += `• Service Needed: ${serviceText}\n`;
        }

        if (message) {
          waMessage += `• Message: ${message}\n`;
        }

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

        showNotification('Opening WhatsApp chat with your quote details... 💬', 'success');
        window.open(whatsappUrl, '_blank');
        quoteForm.reset();
      });
    }

    // ── Mailing List Form ──────────────────
    const mailingForm = document.getElementById('mailingForm');
    if (mailingForm) {
      mailingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const emailInput = mailingForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        const submitBtn = mailingForm.querySelector('button[type="submit"]');

        if (!email || !isValidEmail(email)) {
          showNotification('Please enter a valid email address.', 'error');
          return;
        }

        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Subscribing…';
        submitBtn.disabled = true;

        try {
          await postToApi('/api/subscribe', { email });
          showNotification('You\'re subscribed! Welcome aboard. 🌿', 'success');
          mailingForm.reset();
        } catch (err) {
          showNotification(err.message || 'Failed to subscribe. Please try again.', 'error');
        } finally {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
      });
    }
  });
}

initForms();
