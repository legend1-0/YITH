document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');
  const error = document.getElementById('formError');
  const date = document.getElementById('preferredDate');
  if (date) date.min = new Date().toISOString().split('T')[0];
  if (!form) return;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    error.hidden = true;
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.innerHTML = 'Sending request…';
    try {
      const response = await fetch(form.action, {method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('Submission failed');
      form.hidden = true;
      success.hidden = false;
    } catch (err) {
      error.hidden = false;
      submit.disabled = false;
      submit.innerHTML = 'Send consultation request <i class="bi bi-arrow-up-right"></i>';
    }
  });
});
