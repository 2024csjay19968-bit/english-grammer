// Core interactions for English Grammar Learning Hub

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Mobile navigation toggle
  const navToggle = $('.nav-toggle');
  const navLinks = $('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Close mobile menu when clicking a link
  $$('.nav-links a').forEach((a) => {
    a.addEventListener('click', () => navLinks && navLinks.classList.remove('open'));
  });

  // Smooth scroll for in-page anchors
  $$("a[href^='#']").forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId !== '#') {
        const el = $(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Courses: simple modal system
  const openModalButtons = $$('[data-modal-target]');
  const closeModalButtons = $$('[data-close-modal]');
  const overlay = $('#modal-overlay');

  function openModal(modal) {
    if (modal) {
      modal.classList.add('open');
      if (overlay) overlay.classList.add('open');
    }
  }

  function closeModal(modal) {
    if (modal) {
      modal.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
    }
  }

  openModalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selector = btn.getAttribute('data-modal-target');
      const modal = selector ? $(selector) : null;
      openModal(modal);
    });
  });

  closeModalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      closeModal(modal);
    });
  });

  if (overlay) {
    overlay.addEventListener('click', () => {
      $$('.modal.open').forEach((m) => m.classList.remove('open'));
      overlay.classList.remove('open');
    });
  }

  // Lessons: accordion
  $$('.accordion-header').forEach((header) => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      if (!item) return;
      const content = $('.accordion-content', item);
      const isOpen = item.classList.contains('open');
      // Close others
      $$('.accordion-item.open').forEach((it) => {
        if (it !== item) {
          it.classList.remove('open');
          const c = $('.accordion-content', it);
          if (c) c.style.maxHeight = '0px';
        }
      });
      if (content) {
        if (isOpen) {
          item.classList.remove('open');
          content.style.maxHeight = '0px';
        } else {
          item.classList.add('open');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      }
    });
  });

  // Exercises: simple quiz engine
  const checkBtn = $('#check-answers');
  if (checkBtn) {
    checkBtn.addEventListener('click', () => {
      const questions = $$('.question');
      let correct = 0;
      questions.forEach((q) => {
        const answer = q.getAttribute('data-answer');
        const type = q.getAttribute('data-type') || 'mc';
        let userAnswer = '';
        if (type === 'mc') {
          const checked = $('input[type="radio"]:checked', q);
          userAnswer = checked ? checked.value : '';
        } else if (type === 'fill') {
          const input = $('input[type="text"]', q);
          userAnswer = input ? input.value.trim() : '';
        }
        const isCorrect = (userAnswer.toLowerCase() === (answer || '').toLowerCase());
        q.style.outline = isCorrect ? '2px solid #16a34a' : '2px solid #dc2626';
        if (isCorrect) correct += 1;
      });
      const score = $('#score');
      if (score) score.textContent = `${correct} / ${questions.length}`;
    });
  }

  // Contact: basic front-end validation
  const contactForm = $('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = $('#name');
      const email = $('#email');
      const message = $('#message');
      let valid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!name || name.value.trim().length < 2) valid = false;
      if (!email || !emailRegex.test(email.value)) valid = false;
      if (!message || message.value.trim().length < 10) valid = false;
      const notice = $('#form-notice');
      if (!valid) {
        if (notice) {
          notice.textContent = 'Please fill all fields correctly before submitting.';
          notice.style.color = '#dc2626';
        }
        return;
      }
      try {
        const res = await fetch('php/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name.value.trim(), email: email.value.trim(), message: message.value.trim() })
        });
        const data = await res.json();
        if (data && data.ok) {
          if (notice) {
            notice.textContent = 'Thanks! Your message was sent successfully.';
            notice.style.color = '#16a34a';
          }
          contactForm.reset();
        } else {
          if (notice) {
            notice.textContent = 'Sorry, there was a problem. Please try again later.';
            notice.style.color = '#dc2626';
          }
        }
      } catch (err) {
        if (notice) {
          notice.textContent = 'Network error. Please try again later.';
          notice.style.color = '#dc2626';
        }
      }
    });
  }
})();


