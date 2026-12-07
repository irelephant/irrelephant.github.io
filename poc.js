// Leaflet RPG map. Markers and the content in the side panel come from the
// <template data-loc> blocks in poc.html, so you only edit HTML to add a location.
(() => {
  // EDIT: your map image and its size in pixels.
  const MAP = { src: 'assets/map.svg', w: 2000, h: 1400 };

  // What the map does when you click a marker:
  //   'never'     - the view never moves (default)
  //   'if-hidden' - moves only as far as needed if the marker would end up out of sight
  //   'always'    - centres the marker, and returns to the previous view when the panel closes
  const RECENTER = 'never';

  // Zoom animation:
  //   false - the map jumps straight to the new zoom, so the map image and the markers always move
  //           together (no lag or jumping, whatever the computer)
  //   true  - smooth animated zoom
  const SMOOTH_ZOOM = false;

  const mapEl = document.getElementById('map'), stage = document.getElementById('stage');
  const panel = document.getElementById('panel'), body = document.getElementById('panel-body');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Show problems on the page itself, not only in the console.
  const fail = msg => {
    const p = document.createElement('p');
    p.className = 'map-error';
    p.textContent = msg;
    mapEl.append(p);
  };
  if (typeof L === 'undefined') return fail('The map library did not load. Check that leaflet.js sits next to poc.html.');

  try {
    const map = L.map(mapEl, { crs: L.CRS.Simple, zoomSnap: 0.25, zoomDelta: 0.5, maxZoom: 2, minZoom: -4, attributionControl: false,
      zoomAnimation: SMOOTH_ZOOM, markerZoomAnimation: SMOOTH_ZOOM });
    const bounds = [[0, 0], [MAP.h, MAP.w]];
    map.setView([MAP.h / 2, MAP.w / 2], -1);   // layers only get drawn once the map has a view
    const overlay = L.imageOverlay(MAP.src, bounds).addTo(map);
    overlay.getElement().addEventListener('error', () => fail('Could not load the map image: ' + MAP.src + '. Check that the file exists with exactly this name and capitalisation (GitHub Pages is case-sensitive).'));

    // Fit the whole map once the container has its real size, then keep it correct whenever
    // the size changes (window resize, or the panel opening and the map shrinking to half width).
    let fitted = false;
    new ResizeObserver(() => {
      map.invalidateSize({ animate: false, pan: RECENTER === 'always' });
      if (!fitted && mapEl.clientWidth > 0) {
        fitted = true;
        map.fitBounds(bounds, { animate: false });
        map.setMinZoom(map.getZoom() - 1);
        map.setMaxBounds(L.latLngBounds(bounds).pad(0.3));
      }
    }).observe(mapEl);

    let active = null, before = null;
    const setActive = m => {
      if (active) active.getElement().classList.remove('active');
      active = m;
      if (m) m.getElement().classList.add('active');
    };

    function openPanel(t, m) {
      if (!stage.classList.contains('open')) before = { center: map.getCenter(), zoom: map.getZoom() };
      setActive(m);
      const h = document.createElement('h2');
      h.id = 'panel-title';
      h.textContent = t.dataset.title;
      body.replaceChildren(h, t.content.cloneNode(true));
      body.scrollTop = 0;
      stage.classList.add('open');
      requestAnimationFrame(() => panel.focus({ preventScroll: true }));
      setTimeout(() => {
        if (RECENTER === 'always') map.panTo(m.getLatLng());
        else if (RECENTER === 'if-hidden') map.panInside(m.getLatLng(), { padding: [48, 48] });
      }, reduce ? 0 : 320);
    }
    function closePanel() {
      const m = active;
      setActive(null);
      stage.classList.remove('open');
      if (m) m.getElement().focus({ preventScroll: true });
      // Once the map is full width again, go back to the view the visitor had before.
      if (before && RECENTER === 'always') setTimeout(() => map.setView(before.center, before.zoom), reduce ? 0 : 320);
    }

    // data-x / data-y are pixels from the top-left of your map image.
    const icon = L.divIcon({ className: 'pin', html: '<span></span>', iconSize: [28, 28] });
    document.querySelectorAll('template[data-loc]').forEach(t => {
      const { title, x, y } = t.dataset;
      L.marker([MAP.h - +y, +x], { icon, title, alt: title }).addTo(map)
        .on('click', function () { openPanel(t, this); });
    });

    document.getElementById('close').addEventListener('click', closePanel);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && stage.classList.contains('open')) closePanel();
    });
  } catch (e) {
    fail('The map could not start: ' + e.message);
  }
})();