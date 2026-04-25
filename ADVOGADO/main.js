/* ============================================================
   MATTOS & SCHACTAE - main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. Atualiza o ano no rodapé automaticamente
  const anoEl = document.getElementById('ano');
  if(anoEl) anoEl.textContent = new Date().getFullYear();

  // ==========================================
  // 2. SCROLLSPY E NAVEGAÇÃO INTELIGENTE
  // ==========================================
  const navLinks = document.querySelectorAll('.nav-link');
  // Capturamos todas as tags <section> para saber onde estamos
  const sections = document.querySelectorAll('section');

  const spyOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px', 
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Remove a cor dourada de todos os links
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Coloca a cor dourada no link que tem o ID da sessão atual
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, spyOptions);

  sections.forEach(section => spyObserver.observe(section));

  // Trava para o menu de Contato (Se a pessoa chegou no final da página)
  window.addEventListener('scroll', () => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
      navLinks.forEach(link => link.classList.remove('active'));
      const contatoLink = document.querySelector('.nav-link[href="#contato"]');
      if (contatoLink) {
        contatoLink.classList.add('active');
      }
    }
  });

  // ==========================================
  // 3. ANIMAÇÕES DE REVEAL (Surgimento das caixas)
  // ==========================================
  const revealOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      } else {
        // Remove a visibilidade para animar toda vez que subir e descer a tela
        entry.target.classList.remove('visible');
      }
    });
  }, revealOptions);

  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(el => revealObserver.observe(el));
});