/* Triple S - simple photo viewer: click any gallery photo to open, flip with arrows / swipe */
(function () {
  var SEL = '.work-gal img, .hik-gal img, .gal img, .lk-grid .ph img, .model .ph img, .pf-card img, .lock-gal img';
  var css = ''
    + '.ts-lb{position:fixed;inset:0;background:rgba(4,10,20,.94);z-index:99999;display:none;align-items:center;justify-content:center;flex-direction:column;padding:18px}'
    + '.ts-lb.on{display:flex}'
    + '.ts-lb img{max-width:94vw;max-height:82vh;object-fit:contain;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.6);background:#fff}'
    + '.ts-lb .ts-bar{display:flex;align-items:center;gap:14px;margin-top:14px;color:#fff;font-family:Cairo,system-ui,sans-serif}'
    + '.ts-lb button{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff;font-size:20px;width:46px;height:46px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    + '.ts-lb button:hover{background:rgba(245,166,35,.85);border-color:#f5a623}'
    + '.ts-lb .ts-num{font-weight:800;font-size:15px;min-width:70px;text-align:center;direction:ltr}'
    + '.ts-lb .ts-x{position:absolute;top:14px;inset-inline-end:14px;width:44px;height:44px}'
    + '.ts-lb .ts-nav{position:absolute;top:50%;transform:translateY(-50%)}'
    + '.ts-lb .ts-prev{inset-inline-start:14px}'
    + '.ts-lb .ts-next{inset-inline-end:14px}'
    + '@media(max-width:620px){.ts-lb .ts-nav{width:40px;height:40px}.ts-lb img{max-height:74vh}}';

  function inject() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
    var box = document.createElement('div');
    box.className = 'ts-lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'عارض الصور');
    box.innerHTML = '<button class="ts-x" aria-label="إغلاق">×</button>'
      + '<button class="ts-nav ts-prev" aria-label="السابق">›</button>'
      + '<img alt="">'
      + '<button class="ts-nav ts-next" aria-label="التالي">‹</button>'
      + '<div class="ts-bar"><span class="ts-num"></span></div>';
    document.body.appendChild(box);
    return box;
  }

  function ready() {
    var box = inject();
    var imgEl = box.querySelector('img');
    var numEl = box.querySelector('.ts-num');
    var list = [];
    var idx = 0;

    function show(i) {
      if (!list.length) return;
      idx = (i + list.length) % list.length;
      var src = list[idx].currentSrc || list[idx].src;
      imgEl.src = src;
      imgEl.alt = list[idx].alt || '';
      numEl.textContent = (idx + 1) + ' / ' + list.length;
    }
    function open(group, i) {
      list = group;
      box.classList.add('on');
      document.body.style.overflow = 'hidden';
      show(i);
    }
    function close() {
      box.classList.remove('on');
      imgEl.src = '';
      document.body.style.overflow = '';
    }

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.tagName === 'IMG' && t.matches(SEL)) {
        var gal = t.closest('.work-gal, .hik-gal, .gal, .lk-grid, .grid2, .grid3, .grid4');
        var group = gal ? Array.prototype.slice.call(gal.querySelectorAll('img')).filter(function (m) { return m.matches(SEL); }) : [t];
        if (group.indexOf(t) < 0) group = [t];
        e.preventDefault();
        open(group, group.indexOf(t));
        return;
      }
      if (box.classList.contains('on')) {
        if (t.closest('.ts-x')) { close(); }
        else if (t.closest('.ts-prev')) { show(idx - 1); }
        else if (t.closest('.ts-next')) { show(idx + 1); }
        else if (t === box) { close(); }
      }
    }, true);

    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx + 1);
      else if (e.key === 'ArrowRight') show(idx - 1);
    });

    var sx = 0, sy = 0;
    box.addEventListener('touchstart', function (e) {
      if (!e.touches[0]) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0];
      if (!t) return;
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { dx > 0 ? show(idx - 1) : show(idx + 1); }
    }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
