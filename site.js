// Runs something once, when an element comes near the visible part of the page.
function when(element, margin, run) {
  if (!('IntersectionObserver' in window)) return run();
  new IntersectionObserver(function (seen, watcher) {
    if (!seen[0].isIntersecting) return;
    watcher.disconnect();
    run();
  }, { rootMargin: margin }).observe(element);
}

// 1. The line: move it to turn a picture into what can be read from it.
//    It follows the mouse. On a touch screen, drag it. With a keyboard, use the arrow keys.
document.querySelectorAll('.reader').forEach(function (reader) {
  var range = reader.querySelector('input'), touched = false;
  function show() { reader.style.setProperty('--x', range.value + '%'); }
  range.addEventListener('input', function () { touched = true; show(); });
  range.addEventListener('keydown', function (e) {
    var by = { ArrowRight: 3, ArrowUp: 3, ArrowLeft: -3, ArrowDown: -3 }[e.key];
    if (!by) return;
    e.preventDefault();
    touched = true;
    range.value = +range.value + by;
    show();
  });
  var down = null;
  reader.addEventListener('pointerdown', function (e) { down = e; });
  function follow(e) {
    // a finger moving up or down is scrolling the page, not moving the line
    if (e.type === 'pointermove' && e.pointerType !== 'mouse' && down &&
        Math.abs(e.clientX - down.clientX) <= Math.abs(e.clientY - down.clientY)) return;
    var box = reader.getBoundingClientRect();
    touched = true;
    range.value = 100 * (e.clientX - box.left) / box.width;
    show();
  }
  reader.addEventListener('pointermove', follow);   // mouse over it, or a finger dragging sideways
  reader.addEventListener('click', follow);         // a tap
  show();

  // On the cover, the line sweeps in once to show that it moves.
  if (!reader.hasAttribute('data-sweep') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var end = +range.value, start = null;
  requestAnimationFrame(function step(now) {
    if (touched) return;
    start = start || now;
    var t = Math.min((now - start - 300) / 1700, 1);
    range.value = t < 0 ? 100 : 100 - (100 - end) * (1 - Math.pow(1 - t, 3));
    show();
    if (t < 1) requestAnimationFrame(step);
  });
});

// 2. The wall: 60 microscope frames that show their crystals when touched.
var wall = document.querySelector('.wall');
if (wall) {
  var tiles = [], columns = 12;
  // which answers are visible at first: few on the left, most on the right
  var pattern = '000010011011' + '001000101111' + '000001010111' + '010000111011' + '000100011111';
  for (var n = 0; n < 60; n++) {
    var tile = document.createElement('i'), c = n % columns;
    tile.style.setProperty('--c', c);
    tile.style.setProperty('--r', Math.floor(n / columns));
    tile.rest = pattern[n] === '1';
    if (tile.rest) tile.className = 'on';
    wall.append(tile);
    tiles.push(tile);
  }
  // fetch the pictures only when the wall is about to scroll into view
  when(wall, '900px', function () { wall.classList.add('near'); });

  var all = false;
  var light = function (e) {
    var tile = document.elementFromPoint(e.clientX, e.clientY);
    if (!tile || tile.parentNode !== wall || all) return;
    clearTimeout(tile.timer);
    tile.classList.add('on');
    if (!tile.rest) tile.timer = setTimeout(function () { tile.classList.remove('on'); }, 1800);
  };
  wall.addEventListener('pointermove', light);
  wall.addEventListener('pointerdown', light);
  document.querySelector('.show-all').addEventListener('click', function () {
    all = !all;
    this.setAttribute('aria-pressed', all);
    tiles.forEach(function (tile, i) { setTimeout(function () { tile.classList.toggle('on', all || tile.rest); }, (i % columns) * 45); });
  });
}

// 3. The number: 308 amber dots first, then all 34,321 once it scrolls into view.
var number = document.querySelector('.number');
if (number && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  number.classList.add('waiting');
  when(number, '900px', function () { number.querySelector('.rest img').loading = 'eager'; });   // have it ready
  when(number, '0px 0px -40% 0px', function () { number.classList.replace('waiting', 'counted'); });
}
