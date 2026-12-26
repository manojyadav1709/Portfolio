function createDraft(fields) {
  const sender = fields.get('sender').trim();
  const body = [fields.get('message').trim(), '', sender, fields.get('email')].join('\n');
  const to = document.querySelector('[data-email]').href;
  return (
    to +
    '?subject=' +
    encodeURIComponent('Portfolio inquiry from ' + sender) +
    '&body=' +
    encodeURIComponent(body)
  );
}

function initializeContactForm() {
  const form = document.querySelector('form');
  const statusLine = form.querySelector('[role=status]');
  const message = form.elements.message;
  const submit = form.querySelector('button');
  const initialStatus = statusLine.textContent;
  form.hidden = false;

  function resetDraftStatus() {
    submit.disabled = false;
    statusLine.textContent = initialStatus;
  }

  form.addEventListener('input', resetDraftStatus);
  window.addEventListener('pageshow', resetDraftStatus);
  window.addEventListener('focus', () => {
    submit.disabled = false;
  });

  message.oninput = () =>
    message.setCustomValidity(message.value.trim() ? '' : 'Please enter a message.');
  form.onsubmit = (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    if (fields.get('website') || !form.reportValidity()) return;
    if (submit.disabled) return;
    submit.disabled = true;
    statusLine.textContent = 'Preparing draft…';
    try {
      location.href = createDraft(fields);
      statusLine.textContent =
        'Draft prepared. Send it in your email app. If it didn’t open, copy your message and use the email above.';
    } catch {
      statusLine.textContent = 'Couldn’t open a draft. Please use the email address above.';
    } finally {
      setTimeout(() => {
        submit.disabled = false;
      }, 1500);
    }
  };
}
initializeContactForm();
