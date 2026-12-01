// Nomor WA cukup diganti di satu tempat ini.
var WA_NUMBER = '628192430966';
function waLink(text) {
  return 'https://wa.me/' + WA_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');
}

// Semua tombol ber-atribut data-wa otomatis dapat pesan terisi.
document.querySelectorAll('[data-wa]').forEach(function (a) {
  a.href = waLink(a.getAttribute('data-wa'));
});

// ===== Cek Tipe HP (dipakai di homepage & halaman LCD) =====
(function () {
  var input = document.getElementById('tipe');
  if (!input || typeof LCD_LIST === 'undefined') return;
  var list = document.getElementById('lcd-list');
  var chips = document.getElementById('brand-chips');
  var gradeChips = document.getElementById('grade-chips');
  var count = document.getElementById('result-count');
  var empty = document.getElementById('lcd-empty');
  var activeBrand = 'Semua';
  var activeGrade = 'Semua';

  function makeChips(container, labels, getActive, setActive) {
    if (!container) return;
    labels.forEach(function (label) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = label;
      btn.setAttribute('aria-pressed', label === getActive() ? 'true' : 'false');
      btn.addEventListener('click', function () {
        setActive(label);
        container.querySelectorAll('button').forEach(function (x) {
          x.setAttribute('aria-pressed', x.textContent === label ? 'true' : 'false');
        });
        render();
      });
      container.appendChild(btn);
    });
  }

  var brands = ['Semua'];
  LCD_LIST.forEach(function (r) { if (brands.indexOf(r[0]) < 0) brands.push(r[0]); });
  makeChips(chips, brands, function () { return activeBrand; }, function (v) { activeBrand = v; });
  makeChips(gradeChips, ['Semua', 'RICH Premium', 'RICH'], function () { return activeGrade; }, function (v) { activeGrade = v; });

  function norm(t) { return t.toLowerCase().replace(/[^a-z0-9+]/g, ''); }
  function gradeMatch(grades) {
    if (activeGrade === 'Semua') return true;
    if (activeGrade === 'RICH Premium') return grades.indexOf('Premium') >= 0;
    return grades.some(function (g) { return g !== 'Premium'; });
  }

  function render() {
    var q = input.value.trim();
    var nq = norm(q);
    list.innerHTML = '';
    var n = 0;
    LCD_LIST.forEach(function (r) {
      if (activeBrand !== 'Semua' && r[0] !== activeBrand) return;
      if (!gradeMatch(r[2])) return;
      if (nq && norm(r[0] + ' ' + r[1]).indexOf(nq) < 0 &&
          !r[1].split('/').some(function (m) { return norm(m).indexOf(nq) >= 0; })) return;
      n++;
      var li = document.createElement('li');
      var left = document.createElement('div');
      var br = document.createElement('div'); br.className = 'lcd-brand'; br.textContent = r[0];
      var md = document.createElement('div'); md.className = 'lcd-models'; md.textContent = r[1];
      left.appendChild(br); left.appendChild(md);
      var g = document.createElement('div'); g.className = 'lcd-grades';
      r[2].forEach(function (x) {
        var s = document.createElement('span');
        s.className = 'grade ' + (x === 'Premium' ? 'grade-premium' : 'grade-std');
        s.textContent = x === 'Premium' ? 'RICH Premium' : x;
        g.appendChild(s);
      });
      li.appendChild(left); li.appendChild(g);
      list.appendChild(li);
    });
    list.hidden = n === 0;
    empty.hidden = n !== 0;
    count.textContent = n ? n + ' grup tipe ditemukan' : '';
    if (!n) {
      var label = q || activeBrand;
      document.getElementById('empty-q').textContent = label;
      document.getElementById('empty-wa').href = waLink('Halo RICH, apakah ada stok LCD untuk HP ' + label + '?');
    }
  }
  input.addEventListener('input', render);
  render();
})();

// Tahun di footer
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
