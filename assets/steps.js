(function () {
  var ingCard = document.getElementById('ingredients-card');
  var stepsCard = document.getElementById('steps-card');
  if (!stepsCard) return;

  var ing = ingCard ? ingCard.querySelector('ul') : null;
  var stepsList = stepsCard.querySelector('ol');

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
