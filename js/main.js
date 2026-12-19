// Menu mobile : ouverture et fermeture.
// Sans JavaScript, le menu reste simplement affiché en entier.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const bouton = document.querySelector('.menu-bouton');
  const menu = document.getElementById('menu');
  if (!bouton || !menu) return;

  const basculer = (ouvert) => {
    bouton.setAttribute('aria-expanded', String(ouvert));
    menu.classList.toggle('est-ouvert', ouvert);
  };

  bouton.addEventListener('click', () => {
    basculer(bouton.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (evenement) => {
    if (evenement.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') {
      basculer(false);
      bouton.focus();
    }
  });
});
