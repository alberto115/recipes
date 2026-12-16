(function () {
  var list = document.getElementById('steps');
  if (!list) return;
  var fill = document.getElementById('progress-fill');
  var label = document.getElementById('progress-label');
  var reset = document.getElementById('reset');
  var items = Array.prototype.slice.call(list.children);
  var total = items.length;

  function update() {
    var done = list.querySelectorAll('li.done').length;
    if (fill) fill.style.width = (total ? (done / total) * 100 : 0) + '%';
    if (label) label.textContent = done + ' of ' + total + ' steps';
  }

  list.addEventListener('click', function (e) {
    var li = e.target.closest('li');
    if (li) { li.classList.toggle('done'); update(); }
  });
  if (reset) reset.addEventListener('click', function () {
    items.forEach(function (li) { li.classList.remove('done'); });
    update();
  });
  update();
})();
