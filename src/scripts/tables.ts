/**
 * Tableaux d’article sur petit écran : chaque cellule reçoit le titre de sa colonne (`data-label`),
 * affiché devant la valeur quand le tableau passe en fiches empilées (classe `stack`, voir global.css).
 * Les rôles ARIA conservent la lecture « tableau » pour les lecteurs d’écran, que certains navigateurs
 * perdent quand l’affichage des cellules change.
 */
for (const table of document.querySelectorAll<HTMLTableElement>('.prose table')) {
  const headers = [...table.querySelectorAll('thead th')].map((th) => th.textContent?.trim() ?? '');
  if (headers.length < 3) continue;
  table.classList.add('stack');
  table.setAttribute('role', 'table');
  table.querySelectorAll('thead, tbody').forEach((group) => group.setAttribute('role', 'rowgroup'));
  table.querySelectorAll('tr').forEach((row) => row.setAttribute('role', 'row'));
  table.querySelectorAll('thead th').forEach((th) => th.setAttribute('role', 'columnheader'));
  table.querySelectorAll('tbody tr').forEach((row) => {
    [...row.children].forEach((cell, index) => {
      cell.setAttribute('role', 'cell');
      if (headers[index]) cell.setAttribute('data-label', headers[index]);
    });
  });
}
