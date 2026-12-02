/**
 * CONTATO.JS — Validação em tempo real e feedback acessível no envio do formulário
 * - Valida Nome, E-mail, Assunto e Mensagem
 * - Atualiza aria-invalid, mensagens de erro (aria-live="polite") e contador de caracteres
 * - Exibe estado de confirmação de envio e permite reset limpo
 */

(() => {
  'use strict';

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const MIN_MESSAGE_LENGTH = 15;
  const MAX_MESSAGE_LENGTH = 500;

  const initContactForm = () => {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;

    const statusBanner = document.querySelector('[data-form-status]');
    const successBox = document.querySelector('[data-form-success]');
    const successSummary = document.querySelector('[data-success-summary]');
    const resetBtn = document.querySelector('[data-form-reset]');
    const charCounter = document.querySelector('[data-char-counter]');

    const fields = {
      nome: form.querySelector('#campo-nome'),
      email: form.querySelector('#campo-email'),
      assunto: form.querySelector('#campo-assunto'),
      mensagem: form.querySelector('#campo-mensagem')
    };

    const touchedFields = new Set();

    /**
     * Valida o valor de um campo específico e retorna mensagem de erro ou string vazia.
     * @param {string} name
     * @param {string} rawValue
     * @returns {string}
     */
    const getFieldError = (name, rawValue) => {
      const value = rawValue.trim();

      switch (name) {
        case 'nome':
          if (!value) return 'Por favor, informe seu nome completo.';
          if (value.length < 2) return 'O nome deve ter pelo menos 2 caracteres.';
          return '';

        case 'email':
          if (!value) return 'Por favor, informe seu endereço de e-mail.';
          if (!EMAIL_REGEX.test(value)) return 'Digite um e-mail válido (ex.: nome@dominio.com).';
          return '';

        case 'assunto':
          if (!value) return 'Selecione o assunto ou tipo de serviço desejado.';
          return '';

        case 'mensagem':
          if (!value) return 'Escreva uma breve mensagem sobre o seu projeto ou contato.';
          if (value.length < MIN_MESSAGE_LENGTH) {
            return `A mensagem precisa ter pelo menos ${MIN_MESSAGE_LENGTH} caracteres.`;
          }
          return '';

        default:
          return '';
      }
    };

    /**
     * Aplica o feedback visual e semântico no campo validado.
     * @param {string} name
     * @returns {boolean} true se válido
     */
    const validateField = (name) => {
      const control = fields[name];
      if (!control) return true;

      const wrapper = form.querySelector(`[data-field="${name}"]`);
      const errorEl = form.querySelector(`#erro-${name}`);
      const errorMessage = getFieldError(name, control.value);
      const isValid = errorMessage === '';

      if (wrapper) {
        wrapper.classList.toggle('contact-form__field--error', !isValid);
        wrapper.classList.toggle('contact-form__field--valid', isValid);
      }

      control.setAttribute('aria-invalid', String(!isValid));

      if (errorEl) {
        errorEl.textContent = errorMessage;
      }

      return isValid;
    };

    /**
     * Atualiza o contador de caracteres do campo de mensagem.
     */
    const updateCharCounter = () => {
      if (!charCounter || !fields.mensagem) return;
      const length = fields.mensagem.value.length;
      charCounter.textContent = `${length} / ${MAX_MESSAGE_LENGTH}`;
    };

    /**
     * Exibe ou limpa a faixa geral de erro do formulário.
     * @param {string} message
     */
    const setStatusError = (message) => {
      if (!statusBanner) return;

      if (!message) {
        statusBanner.textContent = '';
        statusBanner.classList.remove('contact-form__status--visible', 'contact-form__status--error');
        return;
      }

      statusBanner.textContent = message;
      statusBanner.classList.add('contact-form__status--visible', 'contact-form__status--error');
    };

    // Listeners em tempo real para cada campo
    Object.entries(fields).forEach(([name, control]) => {
      if (!control) return;

      control.addEventListener('blur', () => {
        touchedFields.add(name);
        validateField(name);
      });

      const liveEvent = control.tagName === 'SELECT' ? 'change' : 'input';
      control.addEventListener(liveEvent, () => {
        if (name === 'mensagem') {
          updateCharCounter();
        }
        if (touchedFields.has(name)) {
          validateField(name);
        }
      });
    });

    updateCharCounter();

    // Validação e confirmação no envio
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const fieldNames = Object.keys(fields);
      let firstInvalidControl = null;

      fieldNames.forEach((name) => {
        touchedFields.add(name);
        const valid = validateField(name);
        if (!valid && !firstInvalidControl) {
          firstInvalidControl = fields[name];
        }
      });

      if (firstInvalidControl) {
        setStatusError('Revise os campos destacados em vermelho antes de enviar sua mensagem.');
        firstInvalidControl.focus();
        return;
      }

      setStatusError('');

      const senderName = fields.nome.value.trim();
      const selectedSubject = fields.assunto.value;

      if (successSummary) {
        successSummary.textContent = `Obrigado, ${senderName}! Recebi sua mensagem sobre "${selectedSubject}" e retornarei para o e-mail informado em até 24 horas úteis.`;
      }

      form.hidden = true;
      if (successBox) {
        successBox.classList.add('contact-form__success--visible');
        successBox.focus();
      }
    });

    // Reset para enviar nova mensagem
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        touchedFields.clear();
        updateCharCounter();
        setStatusError('');

        Object.keys(fields).forEach((name) => {
          const wrapper = form.querySelector(`[data-field="${name}"]`);
          const errorEl = form.querySelector(`#erro-${name}`);
          const control = fields[name];

          if (wrapper) {
            wrapper.classList.remove('contact-form__field--error', 'contact-form__field--valid');
          }
          if (control) {
            control.removeAttribute('aria-invalid');
          }
          if (errorEl) {
            errorEl.textContent = '';
          }
        });

        if (successBox) {
          successBox.classList.remove('contact-form__success--visible');
        }
        form.hidden = false;
        fields.nome.focus();
      });
    }
  };

  document.addEventListener('DOMContentLoaded', initContactForm);
})();
