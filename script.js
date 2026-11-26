const WHATSAPP = '5511987654321'; // troque pelo número real (código do país + DDD + número)

// menu no celular
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle) toggle.addEventListener('click', () => {
  const aberto = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', aberto);
});

// pré-seleciona a categoria vinda de categorias.html
const sel = document.getElementById('categoria');
const cat = new URLSearchParams(location.search).get('categoria');
if (sel && cat) sel.value = cat;

// formulários enviam a mensagem pelo WhatsApp
document.querySelectorAll('form[data-wa]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let texto = `*${form.dataset.wa}*\n`;
    form.querySelectorAll('input,select,textarea').forEach(c => {
      const rotulo = form.querySelector(`label[for="${c.id}"]`);
      if (c.value && rotulo) texto += `${rotulo.textContent}: ${c.value}\n`;
    });
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank');
  });
});

// login ilustrativo
const login = document.getElementById('form-login');
if (login) login.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('msg-login').textContent = 'A área do aluno estará disponível em breve.';
});
