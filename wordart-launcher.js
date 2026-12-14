/* WordArt is an independent workspace. Only the chosen comment text crosses the boundary. */
(function () {
  'use strict';
  function questionFragment(value) {
    const question = String(value ?? '').trim().slice(0, 500).replace(/[\uD800-\uDBFF]$/, '');
    return question ? '#' + new URLSearchParams({question}).toString() : '';
  }
  function updateLink(event) {
    const anchor = event.currentTarget;
    let comment = '';
    try {
      const selected = typeof exportTarget === 'function' ? exportTarget() : null;
      if (selected?.kind === 'comment') comment = selected.comment ?? '';
    } catch (error) {
      console.warn('WordArt could not read the active question', error);
    }
    anchor.setAttribute('href', './wordart.html' + questionFragment(comment));
  }
  document.querySelectorAll('[data-wordart-launch]').forEach(anchor => {
    anchor.addEventListener('click', updateLink);
    anchor.addEventListener('auxclick', updateLink);
  });
})();
