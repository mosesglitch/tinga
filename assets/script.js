// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// Current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Quote form (front-end validation + friendly confirmation)
const form = document.getElementById('quoteForm');
const note = document.getElementById('formNote');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const equipment = form.equipment.value;

    if (!name || !phone || !equipment) {
      note.textContent = 'Please fill in your name, phone and equipment.';
      note.className = 'form-note err';
      return;
    }

    // No backend wired up yet — hand off to email so the request isn't lost.
    const subject = encodeURIComponent(`Rental request — ${equipment}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEquipment: ${equipment}\n` +
      `Duration: ${form.duration.value}\nLocation: ${form.location.value}\n\n${form.message.value}`
    );

    note.textContent = 'Thanks! Opening your email to send the request…';
    note.className = 'form-note ok';
    window.location.href = `mailto:hire@tinga.co.ke?subject=${subject}&body=${body}`;
    form.reset();
  });
}
