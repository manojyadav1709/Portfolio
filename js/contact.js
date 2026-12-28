const form = document.querySelector('form');
const statusLine = form.querySelector('[role=status]');
const message = form.elements.message;
form.hidden = false;
message.oninput = () => message.setCustomValidity(
  message.value.trim() ? '' : 'Please enter a message.'
);
form.onsubmit = event => {
  event.preventDefault();
  const fields = new FormData(form);
  if (fields.get('website') || !form.reportValidity()) return;
  const submit = form.querySelector('button');
  submit.disabled = true;
  statusLine.textContent = 'Preparing draft…';
  try {
    const sender = fields.get('sender').trim();
    const body = [message.value.trim(), '', sender, fields.get('email')].join('\n');
    const to = document.querySelector('[data-email]').href;
    location.href = to + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + sender)
      + '&body=' + encodeURIComponent(body);
    statusLine.textContent = 'Draft prepared. Send it in your email app. If it didn’t open, copy your message and use the email above.';
  } catch {
    statusLine.textContent = 'Couldn’t open a draft. Please use the email address above.';
  } finally {
    setTimeout(() => { submit.disabled = false; }, 1500);
  }
};
