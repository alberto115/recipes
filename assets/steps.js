(function () {
  var stepsCard = document.getElementById('steps-card');
  if (!stepsCard) return;
  var stepsList = stepsCard.querySelector('ol');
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
