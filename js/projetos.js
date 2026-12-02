/**
 * PROJETOS.JS — Galeria filtrável por categoria e modal de detalhes acessível
 * - Filtro dinâmico via data-filter e data-category
 * - Modal acessível (click, Enter/Space, fechar via X, backdrop ou ESC, focus trap)
 * - Suporte a parâmetros na URL (?filtro=template&item=ms-crew)
 */

(() => {
  'use strict';

  const PROJECTS_DATA = {
    deskify: {
      title: 'Deskify — Plataforma Helpdesk & Gestão de TI',
      category: 'Projeto',
      categoryClass: 'tag--forest',
      year: '2026 • Helpdesk & IA',
      image: 'assets/img/projeto-finpulse.svg',
      alt: 'Interface da plataforma Deskify para helpdesk, ativos de TI e automação via WhatsApp',
      description:
        'Plataforma completa de suporte técnico com controle de acesso por função (RBAC), painel administrativo e pipeline de voz-para-ticket integrando Evolution API v2 e Gemini 2.5 Flash com trava de cota diária.',
      highlights: [
        'Arquitetura multi-tenant de chamados e gestão de ativos de TI em Django e PostgreSQL',
        'Automação de abertura de tickets por áudio no WhatsApp via Evolution API v2 e Gemini 2.5 Flash',
        'Deploy completo em VPS Ubuntu Linux com Nginx, Gunicorn e controle de acesso por função (RBAC)'
      ],
      stack: ['Django', 'PostgreSQL', 'Evolution API', 'Gemini AI', 'Linux VPS'],
      demoUrl: '#',
      codeUrl: 'https://github.com/CaioSIlvaLopes'
    },
    'date-and-mate': {
      title: 'Date & Mate — App de Descoberta Social',
      category: 'Projeto',
      categoryClass: 'tag--forest',
      year: '2026 • App Cross-Platform',
      image: 'assets/img/projeto-floramap.svg',
      alt: 'Interface do aplicativo Date & Mate com mapas OpenStreetMap e feed visual',
      description:
        'Aplicação mobile e web desenvolvida para descoberta de lugares e criação de listas curadas, priorizando APIs abertas (OpenStreetMap Nominatim) para eliminar custos de mapas pagos.',
      highlights: [
        'Aplicativo cross-platform construído com React Native e Expo para mobile e web',
        'Busca de locais e mapas interativos com OpenStreetMap Nominatim sem custos de licença',
        'Feed visual em grade estilo masonry para explorar e salvar listas curadas'
      ],
      stack: ['React Native', 'Expo', 'OpenStreetMap', 'UI/UX'],
      demoUrl: '#',
      codeUrl: 'https://github.com/CaioSIlvaLopes'
    },
    'ms-crew': {
      title: 'MS CREW — Site Institucional Marítimo',
      category: 'Template',
      categoryClass: 'tag--mustard',
      year: '2026 • Site Institucional',
      image: 'assets/img/template-magkit.svg',
      alt: 'Redesign modular e template institucional do site MS CREW',
      description:
        'Arquitetura mobile-first com Design System próprio, páginas de políticas MLC 2006 e envio de candidaturas diretamente para planilhas via Google Apps Script sem custo de servidor.',
      highlights: [
        'Redesign completo em HTML5, CSS3 (metodologia BEM) e JavaScript Vanilla modular',
        'Páginas institucionais dedicadas às políticas marítimas MLC 2006',
        'Integração direta do formulário de candidaturas com Google Sheets via Google Apps Script'
      ],
      stack: ['HTML5', 'CSS3 (BEM)', 'JavaScript', 'Apps Script'],
      demoUrl: 'https://caiosilvalopes.github.io/MSCREW-Site/',
      codeUrl: 'https://github.com/CaioSIlvaLopes/MSCREW-Site'
    },
    'otimizador-midia': {
      title: 'Otimizador de Mídia Web',
      category: 'Template',
      categoryClass: 'tag--mustard',
      year: '2025 • Ferramenta Web',
      image: 'assets/img/template-launchgrid.svg',
      alt: 'Interface web da ferramenta Otimizador de Mídia para imagens e vídeos MP4',
      description:
        'Interface leve e responsiva focada em produtividade, permitindo otimizar mídias diretamente no navegador com limite inteligente de tamanho para web e e-commerce.',
      highlights: [
        'Processamento browser-based publicado no GitHub Pages sem necessidade de backend',
        'Compressão de imagens, conversão de formatos (incluindo JFIF) e compressão de vídeos MP4',
        'Controle inteligente de tamanho voltado para performance em web e marketplaces'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'GitHub Pages'],
      demoUrl: 'https://caiosilvalopes.github.io/Otimizador-de-M-dia-/',
      codeUrl: 'https://github.com/CaioSIlvaLopes/Otimizador-de-M-dia-'
    },
    'wsa-creative': {
      title: 'WSA Creative — Identidade & Landing Pages',
      category: 'Design',
      categoryClass: 'tag--terracotta',
      year: '2025 • Branding & Conversão',
      image: 'assets/img/design-cerrado.svg',
      alt: 'Identidade visual, direção de arte e landing pages da agência WSA Creative',
      description:
        'Criação de interfaces com foco em clareza visual, tipografia de alto impacto, tokens semânticos de cor e otimização para campanhas de tráfego pago.',
      highlights: [
        'Direção de arte e sistemas visuais em modo escuro desenvolvidos para clientes da WSA Creative',
        'Tokens semânticos de cor e componentes pensados para alta conversão',
        'Alinhamento estratégico entre design de landing pages e campanhas em Meta Ads e Google Ads'
      ],
      stack: ['UI Design', 'Design Tokens', 'Landing Pages', 'Branding'],
      demoUrl: '#',
      codeUrl: '#'
    },
    'analise-dados-brasil': {
      title: 'Análise de Dados & Visualização Interativa (Brasil)',
      category: 'Design',
      categoryClass: 'tag--terracotta',
      year: '2025 • Data Viz & Storytelling',
      image: 'assets/img/design-aura-uikit.svg',
      alt: 'Dashboards e visualizações interativas de dados em Python, Streamlit e Plotly',
      description:
        'Projeto de ciência de dados com pipeline ETL, persistência em SQLAlchemy/SQLite e storytelling visual publicado na web.',
      highlights: [
        'Dashboards e artigos interativos de análise exploratória com Python, Streamlit e Plotly',
        'Pipeline ETL estruturado com persistência relacional em SQLAlchemy e SQLite',
        'Página web responsiva para apresentação clara dos indicadores e conclusões'
      ],
      stack: ['Python', 'Streamlit', 'Plotly', 'Data Viz'],
      demoUrl: 'https://github.com/CaioSIlvaLopes/LINGUAGENS-DE-PROGRAMA-O-Projeto-Pr-tico-G2',
      codeUrl: 'https://github.com/CaioSIlvaLopes/projeto-g1'
    }
  };

  const CATEGORY_LABELS = {
    todos: 'trabalhos',
    projeto: 'projetos',
    template: 'templates',
    design: 'designs'
  };

  const initProjectsPage = () => {
    const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
    const projectCards = Array.from(document.querySelectorAll('[data-project-id]'));
    const countEl = document.querySelector('[data-filter-count]');
    const modal = document.querySelector('[data-modal]');

    if (!filterButtons.length || !projectCards.length || !modal) return;

    // Elementos internos do modal
    const modalImage = modal.querySelector('[data-modal-image]');
    const modalCategory = modal.querySelector('[data-modal-category]');
    const modalYear = modal.querySelector('[data-modal-year]');
    const modalTitle = modal.querySelector('[data-modal-title]');
    const modalDescription = modal.querySelector('[data-modal-description]');
    const modalHighlights = modal.querySelector('[data-modal-highlights]');
    const modalStack = modal.querySelector('[data-modal-stack]');
    const modalDemo = modal.querySelector('[data-modal-demo]');
    const modalCode = modal.querySelector('[data-modal-code]');
    const closeTriggers = Array.from(modal.querySelectorAll('[data-modal-close]'));

    let lastFocusedElement = null;

    /**
     * Filtra os cards da galeria com base na categoria selecionada.
     * @param {string} category
     */
    const applyFilter = (category) => {
      const normalized = CATEGORY_LABELS[category] ? category : 'todos';
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filter === normalized;
        btn.classList.toggle('filter-bar__btn--active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      projectCards.forEach((card) => {
        const matches = normalized === 'todos' || card.dataset.category === normalized;
        card.classList.toggle('work-card--hidden', !matches);
        card.setAttribute('aria-hidden', String(!matches));

        if (matches) {
          card.classList.add('is-visible');
          visibleCount += 1;
        }
      });

      if (countEl) {
        const label = CATEGORY_LABELS[normalized];
        countEl.textContent = `Exibindo ${visibleCount} de ${projectCards.length} (${label})`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter);
      });
    });

    /**
     * Retorna os elementos focáveis dentro do modal para manter o foco aprisionado.
     * @returns {HTMLElement[]}
     */
    const getFocusableElements = () => {
      return Array.from(
        modal.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
      );
    };

    /**
     * Abre o modal preenchido com os dados do projeto selecionado.
     * @param {string} projectId
     * @param {HTMLElement|null} triggerEl
     */
    const openModal = (projectId, triggerEl = null) => {
      const project = PROJECTS_DATA[projectId];
      if (!project) return;

      lastFocusedElement = triggerEl || document.activeElement;

      modalImage.src = project.image;
      modalImage.alt = project.alt;
      modalCategory.textContent = project.category;
      modalCategory.className = `tag ${project.categoryClass}`;
      modalYear.textContent = project.year;
      modalTitle.textContent = project.title;
      modalDescription.textContent = project.description;

      modalHighlights.innerHTML = '';
      project.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'modal__highlights-item';

        const star = document.createElement('span');
        star.className = 'sparkle sparkle--terracotta sparkle--sm sparkle--static';
        star.setAttribute('aria-hidden', 'true');
        star.textContent = '✦';

        const text = document.createElement('span');
        text.textContent = item;

        li.append(star, text);
        modalHighlights.appendChild(li);
      });

      modalStack.innerHTML = '';
      project.stack.forEach((tech) => {
        const badge = document.createElement('span');
        badge.className = 'tag tag--outline';
        badge.textContent = tech;
        modalStack.appendChild(badge);
      });

      modalDemo.href = project.demoUrl;
      modalCode.href = project.codeUrl;

      modal.classList.add('modal--open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('body--locked');

      const closeBtn = modal.querySelector('.modal__close');
      if (closeBtn) {
        closeBtn.focus();
      }
    };

    /**
     * Fecha o modal e restaura o foco ao elemento original.
     */
    const closeModal = () => {
      if (!modal.classList.contains('modal--open')) return;

      modal.classList.remove('modal--open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('body--locked');

      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    projectCards.forEach((card) => {
      const projectId = card.dataset.projectId;

      card.addEventListener('click', () => openModal(projectId, card));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openModal(projectId, card);
        }
      });
    });

    closeTriggers.forEach((trigger) => {
      trigger.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
      if (!modal.classList.contains('modal--open')) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = getFocusableElements();
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Leitura opcional de parâmetros da URL vindos dos destaques da Home
    const params = new URLSearchParams(window.location.search);
    const initialFilter = params.get('filtro');
    const initialItem = params.get('item');

    if (initialFilter) {
      applyFilter(initialFilter);
    }

    if (initialItem && PROJECTS_DATA[initialItem]) {
      const targetCard = projectCards.find((card) => card.dataset.projectId === initialItem);
      openModal(initialItem, targetCard || null);
    }
  };

  document.addEventListener('DOMContentLoaded', initProjectsPage);
})();
