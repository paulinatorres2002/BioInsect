/**
 * BioInsect · script.js
 * Menú hamburguesa · scroll suave · animaciones · formulario · volver arriba
 */

/* ── 1. MENÚ HAMBURGUESA ── */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

function closeMenu() {
  navMobile.classList.remove('open');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
}
function toggleMenu() {
  const open = navMobile.classList.toggle('open');
  hamburger.classList.toggle('active', open);
  hamburger.setAttribute('aria-expanded', String(open));
}

hamburger.addEventListener('click', toggleMenu);
navMobile.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', e => {
  if (!navMobile.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
});

/* ── 2. HEADER: efecto al hacer scroll ── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 40
    ? '0 2px 12px rgba(0,0,0,0.35)' : '';
}, { passive: true });

/* ── 3. BOTÓN VOLVER ARRIBA ── */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── 4. ANIMACIONES AL HACER SCROLL ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
revealEls.forEach(el => revealObs.observe(el));

/* ── 5. SCROLL SUAVE PARA ANCHORS ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = header ? header.offsetHeight : 64;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});

/* ── 6. FORMULARIO CON VALIDACIÓN ── */
const form       = document.getElementById('contactForm');
const formCard   = document.getElementById('formCard');
const formSuccess= document.getElementById('formSuccess');

function setError(id, msg) {
  const inp = document.getElementById(id);
  const err = document.getElementById('err-' + id);
  if (!inp || !err) return;
  if (msg) { inp.classList.add('error'); err.textContent = msg; }
  else      { inp.classList.remove('error'); err.textContent = ''; }
}

function validate() {
  let ok = true;
  const nombre = document.getElementById('nombre').value.trim();
  const email  = document.getElementById('email').value.trim();
  const ciudad = document.getElementById('ciudad').value.trim();

  if (!nombre || nombre.length < 2) {
    setError('nombre', 'Ingresa tu nombre (mínimo 2 caracteres).');
    ok = false;
  } else setError('nombre', '');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('email', 'Ingresa un correo electrónico válido.');
    ok = false;
  } else setError('email', '');

  if (!ciudad) {
    setError('ciudad', 'Ingresa tu ciudad de residencia.');
    ok = false;
  } else setError('ciudad', '');

  return ok;
}

/* Limpiar error en tiempo real */
['nombre','email','ciudad'].forEach(id => {
  const inp = document.getElementById(id);
  if (inp) inp.addEventListener('input', () => inp.classList.remove('error'));
});

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) { form.querySelector('.error')?.focus(); return; }

    const btn = form.querySelector('.form-submit-btn');
    btn.textContent = 'Enviando…';
    btn.disabled = true;

    setTimeout(() => {
      formCard.style.display = 'none';
      formSuccess.classList.remove('hidden');
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1000);
  });
}
