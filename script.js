document.addEventListener('DOMContentLoaded', () => {
  // --- Menú móvil (hamburger) ---
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = menuBtn ? menuBtn.querySelector('i') : null;

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
      if (menuIcon) {
        menuIcon.classList.toggle('fa-bars', isHidden);
        menuIcon.classList.toggle('fa-xmark', !isHidden);
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
        if (menuIcon) {
          menuIcon.classList.add('fa-bars');
          menuIcon.classList.remove('fa-xmark');
        }
      });
    });
  }

  // --- Resaltado de sección activa en la barra de navegación ---
  const navLinks = document.querySelectorAll('header nav a[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = '';

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('text-cyan-400', isActive);
      link.classList.toggle('text-slate-300', !isActive);
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // --- Animación suave de aparición al hacer scroll ---
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-4');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => {
      el.classList.add('opacity-0', 'translate-y-4', 'transition-all', 'duration-700', 'ease-out');
      observer.observe(el);
    });
  }

  // --- Botón para copiar email al portapapeles ---
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'ramarti2003@gmail.com';
      const labelSpan = copyBtn.querySelector('.copy-label');
      const originalText = labelSpan ? labelSpan.textContent : '';
      const copiedText = copyBtn.getAttribute('data-copied') || '¡Copiado!';

      try {
        await navigator.clipboard.writeText(email);
        if (labelSpan) labelSpan.textContent = copiedText;
        copyBtn.classList.add('border-cyan-500/60', 'text-cyan-300');
        setTimeout(() => {
          if (labelSpan) labelSpan.textContent = originalText;
          copyBtn.classList.remove('border-cyan-500/60', 'text-cyan-300');
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});
