// La carte ne vaut que pour sa date. Un autre jour, elle se vide au lieu de montrer des heures fausses.
for (const c of document.querySelectorAll('.jour')) {
  const maj = () => {
    const jour = new Intl.DateTimeFormat('en-CA', { timeZone: c.dataset.fuseau, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    if (jour === c.dataset.date) return;
    c.querySelector('.jour-valide')?.remove(); c.querySelector('.jour-date b')?.remove();
    c.querySelector('.jour-perime').hidden = false;
  };
  maj(); setInterval(maj, 30000); document.addEventListener('visibilitychange', maj);
}
