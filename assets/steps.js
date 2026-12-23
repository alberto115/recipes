(function () {
  var raw = document.getElementById('raw-content');
  var ingCard = document.getElementById('ingredients-card');
  var stepsCard = document.getElementById('steps-card');
  if (!raw || !ingCard || !stepsCard) return;

  // Group body elements under the heading that precedes them.
  // Iterate once, in document order, without mutating the DOM while iterating.
  var groups = {};
  var current = null;
  Array.prototype.forEach.call(raw.children, function (el) {
    if (/^H[1-3]$/.test(el.tagName)) {
      current = el.textContent.trim().toLowerCase();
      groups[current] = { h: el, items: [] };
    } else if (current && groups[current]) {
      groups[current].items.push(el);
    }
  });

  // Move a section's heading and its lists into its card, in order.
  function build(name, card, title) {
    var g = groups[name];
    if (!g) return null;
    g.h.textContent = title;
    card.appendChild(g.h);
    g.items.forEach(function (el) { card.appendChild(el); });
    return card.querySelector('ul, ol');
  }

  var ing = build('ingredients', ingCard, '\uD83E\uDDFA Ingredients');
  var stepsList = build('steps', stepsCard, '\uD83D\uDC49 Steps');

  // Recipe JSON-LD from the rendered DOM (for homeview / recipe-aware consumers)
  function texts(list) {
    return list ? Array.prototype.map.call(list.children, function (li) { return li.textContent.trim(); }) : [];
  }
  var titleEl = document.querySelector('.hero-text h1') || document.querySelector('.nohero h1');
  var ld = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: titleEl ? titleEl.textContent : document.title,
    recipeIngredient: texts(ing),
    recipeInstructions: texts(stepsList).map(function (t) { return { '@type': 'HowToStep', text: t }; })
  };
  var img = document.querySelector('.hero img');
  if (img) ld.image = img.src;
  var ldEl = document.createElement('script');
  ldEl.type = 'application/ld+json';
  ldEl.textContent = JSON.stringify(ld, null, 2);
  document.head.appendChild(ldEl);

  // Step tapping + progress bar
  var fill = document.getElementById('progress-fill');
  var label = document.getElementById('progress-label');
  var reset = document.getElementById('reset');
  if (!stepsList) { if (label) label.style.display = 'none'; return; }
  var items = Array.prototype.slice.call(stepsList.children);
  var total = items.length;

  function update() {
    var done = stepsList.querySelectorAll('li.done').length;
    if (fill) fill.style.width = (total ? (done / total) * 100 : 0) + '%';
    if (label) label.textContent = done + ' of ' + total + ' steps';
  }
  stepsList.addEventListener('click', function (e) {
    var li = e.target.closest('li');
    if (li) { li.classList.toggle('done'); update(); }
  });
  if (reset) reset.addEventListener('click', function () {
    items.forEach(function (li) { li.classList.remove('done'); });
    update();
  });
  update();
})();
