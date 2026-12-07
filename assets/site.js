// Mobile menu
(function () {
  var b = document.querySelector('.burger'), m = document.getElementById('mnav');
  if (b && m) b.addEventListener('click', function () {
    var open = m.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Before / after sliders
document.querySelectorAll('.ba-slider input').forEach(function (inp) {
  var s = inp.closest('.ba-slider');
  var set = function () { s.style.setProperty('--p', inp.value + '%'); };
  inp.addEventListener('input', set);
  set();
});
