(function () {
  var raw = document.getElementById('raw-content');
  var ingCard = document.getElementById('ingredients-card');
  var stepsCard = document.getElementById('steps-card');
  if (!raw || !ingCard || !stepsCard) return;

  // --- Split the markdown body into sections by heading ---
  var kids = Array.prototype.slice.call(raw.children);
  var sections = {};  // name -> element (the h2)
  kids.forEach(function (el) {
    if (/^H[1-3]$/.test(el.tagName)) sections[el.textContent.trim().toLowerCase()] = el;
    else if (el.previousElementSibling) raw.insertBefore(el, null); // keep order
  });
  function sectionList(name) {
    var h = sections[name];
    if (!h) return null;
    var el = h.nextElementSibling;
    return el && /^([OU]L)$/.test(el.tagName) ? el : null;
  }

  var ing = sectionList('ingredients');
  var steps = sectionList('steps');

  // --- Move sections into the two cards ---
  if (ing) {
    var ih = sections['ingredients']; ih.remove(); ih.textContent = '\uD83E\uDD62 Ingredients';
    ingCard.appendChild(ih); ingCard.appendChild(ing);
  }
  if (steps) {
    var sh = sections['steps']; sh.remove(); sh.textContent = '\uD83D\uDC49 Steps';
    stepsCard.appendChild(sh); stepsCard.appendChild(steps);
  }

  // --- Recipe JSON-LD from the DOM (for homeview / recipe-aware consumers) ---
  var meta = document.querySelector('.chips');
  function texts(list) {
    return list ? Array.prototype.map.call(list.children, function (li) { return li.textContent.trim(); }) : [];
  }
  var ld = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: (document.querySelector('.hero-text h1') || document.querySelector('.nohero h1') || {}).textContent || document.title,
    recipeIngredient: texts(ing),
    recipeInstructions: texts(steps).map(function (t) { return { '@type': 'HowToStep', text: t }; })
  };
  var img = document.querySelector('.hero img');
  if (img) ld.image = img.src;
  var ldEl = document.createElement('script');
  ldEl.type = 'application/ld+json';
  ldEl.textContent = JSON.stringify(ld, null, 2);
  document.head.appendChild(ldEl);

  // --- Step tapping + progress bar ---
  var fill = document.getElementById('progress-fill');
  var label = document.getElementById('progress-label');
  var reset = document.getElementById('reset');
  if (!steps) { if (label) label.textContent = ''; return; }
  var items = Array.prototype.slice.call(steps.children);
  var total = items.length;

  function update() {
    var done = steps.querySelectorAll('li.done').length;
    if (fill) fill.style.width = (total ? (done / total) * 100 : 0) + '%';
    if (label) label.textContent = done + ' of ' + total + ' steps';
  }
  steps.addEventListener('click', function (e) {
    var li = e.target.closest('li');
    if (li) { li.classList.toggle('done'); update(); }
  });
  if (reset) reset.addEventListener('click', function () {
    items.forEach(function (li) { li.classList.remove('done'); });
    update();
  });
  update();
})();
