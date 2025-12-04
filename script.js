/* NAV TOGGLE */
document.querySelectorAll('.nav-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const top = btn.closest('.topbar') || document;
    const navList = top.querySelector('.nav-list');
    if (!navList) return;
    navList.style.display = (navList.style.display === 'flex' || navList.style.display === 'block') ? 'none' : 'block';
  });
});

/* MODAL HANDLING (for all elements with data-modal) */
document.querySelectorAll('[data-modal]').forEach(el => {
  el.addEventListener('click', () => {
    const id = el.getAttribute('data-modal');
    openModal(id);
  });
  el.addEventListener('keydown', (e)=> {
    if(e.key === 'Enter' || e.key === ' ') {
      const id = el.getAttribute('data-modal');
      openModal(id);
    }
  });
});
function openModal(id){
  const modal = document.getElementById(id);
  if(!modal) return;
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function closeModal(modal){
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
document.querySelectorAll('.modal-close').forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    closeModal(modal);
  });
});
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if(e.target === modal) closeModal(modal);
  });
});

/* IMAGE INTERACTIVITY: subtle enlarge on hover is CSS; add subtle click ripple for touch */
document.querySelectorAll('.interactive').forEach(node => {
  node.addEventListener('mousedown', ()=> node.style.transform = 'translateY(-4px) scale(1.01)');
  node.addEventListener('mouseup', ()=> node.style.transform = '');
  node.addEventListener('touchstart', ()=> node.style.transform = 'translateY(-4px) scale(1.01)');
  node.addEventListener('touchend', ()=> node.style.transform = '');
});

/* COUNTERS (animate on enter viewport) */
function animateCounts(){
  const counters = document.querySelectorAll('.count');
  counters.forEach(counter => {
    if (counter.dataset.animated) return;
    const rect = counter.getBoundingClientRect();
    if(rect.top < window.innerHeight && rect.bottom >= 0){
      const target = +counter.dataset.target || 0;
      const duration = 1400;
      let start = 0;
      const stepTime = Math.max(20, Math.floor(duration / Math.max(1,target)));
      const timer = setInterval(()=>{
        start += Math.ceil(target/ (duration/stepTime));
        if(start >= target){
          counter.textContent = target;
          counter.dataset.animated = 'true';
          clearInterval(timer);
        } else {
          counter.textContent = start;
        }
      }, stepTime);
    }
  });
}
window.addEventListener('scroll', animateCounts);
window.addEventListener('load', animateCounts);

/* Accessibility: close open modals with ESC */
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){
    document.querySelectorAll('.modal[aria-hidden="false"]').forEach(m => closeModal(m));
  }
});
