const demoViews = {
  painel: {
    title: 'Resumo financeiro',
    alt: 'Resumo financeiro no celular com receitas, despesas, lucro e rendimento.'
  },
  graficos: {
    title: 'Gráficos',
    alt: 'Gráficos de receita por plataforma e de despesas por categoria no DRIVER FINANCE.'
  },
  historico: {
    title: 'Histórico',
    alt: 'Histórico no DRIVER FINANCE com lançamentos de receitas e despesas, datas e plataformas.'
  },
  combustivel: {
    title: 'Calculadora de combustível',
    alt: 'Calculadora no DRIVER FINANCE com campos para distância, consumo e preço do litro.'
  }
};

const buttons = document.querySelectorAll('[data-demo]');
const demoImage = document.querySelector('#demo-image');
const demoCaption = document.querySelector('#demo-caption');
for (const button of buttons) {
  button.addEventListener('click', () => {
    const screen = demoViews[button.dataset.demo];
    if (button.getAttribute('aria-pressed') === 'true') return;
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    demoImage.src = 'assets/' + button.dataset.demo + '.webp';
    demoImage.alt = screen.alt;
    demoCaption.textContent = screen.title + ' · Captura real';
  });
}

const dialog = document.querySelector('#video-dialog');
const video = dialog.querySelector('video');
const watch = document.querySelector('#watch-demo');
watch.addEventListener('click', (event) => {
  if (typeof dialog.showModal !== 'function') return;
  event.preventDefault();
  dialog.showModal();
});
dialog.querySelector('#close-video').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  video.pause();
  watch.focus();
});

const trackingKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'src', 'sck', 's1', 's2', 's3'];
const current = new URLSearchParams(window.location.search);
for (const link of document.querySelectorAll('[data-checkout]')) {
  const checkout = new URL(link.href);
  for (const key of trackingKeys) {
    const value = current.get(key);
    if (value) checkout.searchParams.set(key, value);
  }
  link.href = checkout.href;
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.12});
  for (const item of document.querySelectorAll('.section-intro, .benefit, .compare, .offer')) observer.observe(item);
}
