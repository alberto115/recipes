document.getElementById('steps').addEventListener('click', function (e) {
  if (e.target.tagName === 'LI') e.target.classList.toggle('done');
});
