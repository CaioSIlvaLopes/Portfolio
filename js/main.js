/**
 * MAIN.JS — Funcionalidades globais do portfólio
 * - Menu mobile acessível (aria-expanded, tecla ESC, gestão de foco)
 * - Detecção automática de link ativo (aria-current="page")
 * - Scroll Reveal performático com IntersectionObserver
 * - Estado de elevação no header sticky e ano dinâmico no footer
 */

(() => {
  'use strict';

  /**
   * Normaliza o nome do arquivo atual da URL para compatibilidade com GitHub Pages.
   * @returns {string} Nome do arquivo HTML atual (ex.: "index.html")
   */
  const getCurrentPageFile = () => {
    const pathname = window.location.pathname;
    const segments = pathname.split('/').filter(Boolean);
    const lastSegment = segments[segments.length - 1] || '';

    if (!lastSegment || !lastSegment.includes('.')) {
      return 'index.html';
    }

    return lastSegment.toLowerCase();
  };

  /**
   * Marca dinamicamente o link ativo da navegação principal com aria-current="page".
   */
  const initActiveNav = () => {
    const currentFile = getCurrentPageFile();
    const navLinks = document.querySelectorAll('.site-nav__link');

    navLinks.forEach((link) => {
      const href = (link.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      const normalizedHref = href === '' || href === './' || href === '/' ? 'index.html' : href;

      if (normalizedHref === currentFile) {
        link.classList.add('site-nav__link--active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('site-nav__link--active');
        link.removeAttribute('aria-current');
      }
    });
  };

  /**
   * Inicializa o menu mobile acessível com controle de aria-expanded e teclado.
   */
  const initMobileMenu = () => {
    const toggleBtn = document.querySelector('[data-nav-toggle]');
    const nav = document.querySelector('[data-nav]');

    if (!toggleBtn || !nav) return;

    const desktopMedia = window.matchMedia('(min-width: 48rem)');

    const setMenuState = (isOpen, restoreFocus = false) => {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
      nav.classList.toggle('site-nav--open', isOpen);
      document.body.classList.toggle('body--locked', isOpen);

      if (!isOpen && restoreFocus) {
        toggleBtn.focus();
      }
    };

    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!isExpanded);
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setMenuState(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuState(false, true);
      }
    });

    desktopMedia.addEventListener('change', (event) => {
      if (event.matches && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
      }
    });
  };

  /**
   * Scroll Reveal performático usando IntersectionObserver.
   * Respeita prefers-reduced-motion e desconecta após revelar os elementos.
   */
  const initScrollReveal = () => {
    const revealElements = Array.from(document.querySelectorAll('.reveal'));
    if (revealElements.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    let remaining = revealElements.length;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
          remaining -= 1;

          if (remaining <= 0) {
            obs.disconnect();
          }
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.12
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  };

  /**
   * Adiciona elevação visual sutil ao header sticky durante a rolagem.
   */
  const initStickyHeader = () => {
    const header = document.querySelector('[data-header]');
    if (!header) return;

    const updateHeaderState = () => {
      header.classList.toggle('site-header--scrolled', window.scrollY > 12);
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  };

  /**
   * Atualiza automaticamente o ano de copyright no footer.
   */
  const initCurrentYear = () => {
    const yearEl = document.querySelector('[data-current-year]');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initActiveNav();
    initMobileMenu();
    initScrollReveal();
    initStickyHeader();
    initCurrentYear();
  });
})();
