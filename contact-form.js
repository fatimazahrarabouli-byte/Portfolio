(() => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const statusEl = form.querySelector('#formStatus');
  const defaultButtonHtml = submitButton ? submitButton.innerHTML : 'Send Message';
  const endpoint = 'https://formsubmit.co/ajax/fatimazahrarabouli@gmail.com';

  function showStatus(message, type) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = 'formStatus isVisible ' + (type === 'error' ? 'isError' : 'isSuccess');
  }

  function clearStatus() {
    if (!statusEl) return;
    statusEl.textContent = '';
    statusEl.className = 'formStatus';
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearStatus();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();
    const honeyInput = form.querySelector('[name="_honey"]');
    if (honeyInput && honeyInput.value) return;

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending...';
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: 'Portfolio contact from ' + name,
          _replyto: email,
          _template: 'table',
          _honey: '',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const ok = response.ok && (data.success === true || data.success === 'true');

      if (!ok) {
        const msg = typeof data.message === 'string' && data.message.trim()
          ? data.message.trim()
          : 'Could not send your message right now. Please try again or email fatimazahrarabouli@gmail.com directly.';
        showStatus(msg, 'error');
        return;
      }

      showStatus('✓ Message sent successfully! Thank you — I will reply to you soon.', 'success');
      form.reset();
    } catch {
      showStatus('Network error while sending. Please try again or email fatimazahrarabouli@gmail.com directly.', 'error');
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = defaultButtonHtml;
      }
    }
  });
})();
