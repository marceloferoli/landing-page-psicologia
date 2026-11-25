// 1. Menu Responsivo (Mobile)
const btnMenu = document.getElementById('btn-menu');
const navMenu = document.getElementById('nav-menu');

btnMenu.addEventListener('click', () => {
  navMenu.classList.toggle('aberto');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('aberto');
  });
});

// 2. Acordeão das Perguntas Frequentes (FAQ)
const perguntasFaq = document.querySelectorAll('.faq-pergunta');

perguntasFaq.forEach(botao => {
  botao.addEventListener('click', () => {
    const itemAtual = botao.parentElement;
    itemAtual.classList.toggle('ativo');
  });
});

// 3. Agendamento Dinâmico via WhatsApp
const formWhatsapp = document.getElementById('form-whatsapp');

formWhatsapp.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nome = document.getElementById('nome-paciente').value.trim();
  const modalidade = document.getElementById('modalidade').value;
  const telefoneClinica = '5538999999999';

  const mensagem = `Olá, Dra. Helena! Meu nome é ${nome} e gostaria de agendar uma sessão de psicologia na modalidade ${modalidade}.`;
  const urlWhatsapp = `https://wa.me{telefoneClinica}?text=${encodeURIComponent(mensagem)}`;

  window.open(urlWhatsapp, '_blank');
});
