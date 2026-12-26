document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
if (menu && nav) menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
const form = document.getElementById('quote-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = 'Smith Data inquiry — ' + data.get('service');
  const body = ['Name: '+data.get('name'),'Email: '+data.get('email'),'Organization: '+(data.get('organization') || 'Not provided'),'Service: '+data.get('service'),'','Project details:',data.get('message')].join('\n');
  document.getElementById('form-status').textContent = 'Email draft requested. Review and send it in your email app. If no app opens, email contact@smithdata.org directly.';
  window.location.href = 'mailto:contact@smithdata.org?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});
