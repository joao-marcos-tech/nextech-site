// Marca que o JS está ativo: só então as animações de entrada escondem os blocos.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const topo = document.getElementById('topo');
  const botao = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu');

  // Menu do celular
  const fecharMenu = () => {
    botao.setAttribute('aria-expanded', 'false');
    botao.querySelector('.sr').textContent = 'Abrir menu';
    menu.classList.remove('aberto');
    topo.classList.remove('aberto');
  };

  botao.addEventListener('click', () => {
    const abrir = botao.getAttribute('aria-expanded') !== 'true';
    if (!abrir) return fecharMenu();
    botao.setAttribute('aria-expanded', 'true');
    botao.querySelector('.sr').textContent = 'Fechar menu';
    menu.classList.add('aberto');
    topo.classList.add('aberto');
  });

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', fecharMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) {
      fecharMenu();
      botao.focus();
    }
  });

  // Fundo no topo depois de rolar
  const marcarRolagem = () => topo.classList.toggle('rolou', window.scrollY > 12);
  marcarRolagem();
  window.addEventListener('scroll', marcarRolagem, { passive: true });

  // Entrada suave dos blocos ao aparecer na tela
  const blocos = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add('visivel');
          observador.unobserve(entrada.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    blocos.forEach((bloco) => observador.observe(bloco));
  } else {
    blocos.forEach((bloco) => bloco.classList.add('visivel'));
  }

  // Luz que segue o mouse nos cards (só em telas com mouse)
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  // Ano atual no rodapé
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
});
