// === Local Clock ===
(function () {
  var time = document.querySelector('.js-clock-time');
  var zone = document.querySelector('.js-clock-zone');
  if (!time) return;

  var TZ = 'Europe/Belgrade';
  var timeFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  });

  function zoneLabel() {
    // shortOffset отдаёт "GMT+1"/"GMT+2" и сам учитывает летнее время
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ, timeZoneName: 'shortOffset'
      }).formatToParts(new Date());
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === 'timeZoneName' && parts[i].value.indexOf('GMT') === 0) {
          return ' · ' + parts[i].value;
        }
      }
    } catch (e) {}
    // запасной путь для браузеров без shortOffset
    var now = new Date();
    var utc = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
    var local = new Date(now.toLocaleString('en-US', { timeZone: TZ }));
    var hours = Math.round((local - utc) / 3600000);
    return ' · GMT' + (hours < 0 ? '-' : '+') + Math.abs(hours);
  }

  function tick() {
    time.textContent = timeFmt.format(new Date());
    if (zone) zone.textContent = zoneLabel();
  }

  tick();
  setInterval(tick, 1000);
})();

document.querySelectorAll('.js-year').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

document.querySelector('.grid-toggle').addEventListener('click', function () {
  var overlay = document.getElementById('gridOverlay');
  overlay.classList.toggle('visible');
});

document.addEventListener('keydown', function (e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'g') {
    e.preventDefault();
    document.getElementById('gridOverlay').classList.toggle('visible');
  }
});

var ndaModalOverlay = document.getElementById('ndaModalOverlay');
if (ndaModalOverlay) {
  function openNdaModal() {
    ndaModalOverlay.classList.add('visible');
    document.documentElement.classList.add('modal-open');
  }
  function closeNdaModal() {
    ndaModalOverlay.classList.remove('visible');
    document.documentElement.classList.remove('modal-open');
  }
  document.querySelectorAll('.js-nda-modal').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openNdaModal();
    });
  });
  ndaModalOverlay.addEventListener('click', function (e) {
    if (e.target === ndaModalOverlay) {
      closeNdaModal();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeNdaModal();
    }
  });
}
