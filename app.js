const map = L.map('map').setView([21.15, -101.68], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

let points = [];
let routes = [];
let zones = [];

async function loadAll() {
  points = await fetch('/api/points').then(r => r.json());
  routes = await fetch('/api/routes').then(r => r.json());
  zones = await fetch('/api/zones').then(r => r.json());
  draw();
}

function draw() {

  map.eachLayer(l => {
    if (l instanceof L.Marker || l instanceof L.Polyline || l instanceof L.Polygon) {
      map.removeLayer(l);
    }
  });

  points.forEach(p => {
    L.marker([p.lat, p.lng])
      .addTo(map)
      .bindPopup(`
        <b>${p.name}</b><br>
        ${p.description}
      `);
  });

  routes.forEach(r => {
    L.polyline(r.coordinates, { color: 'blue' }).addTo(map);
  });

  zones.forEach(z => {
    L.polygon(z.coordinates, { color: 'green' }).addTo(map);
  });

  renderLists();
}

function renderLists() {

  document.getElementById('pointsList').innerHTML =
    points.map(p => `
      <div class="item">
        <b>${p.name}</b> (ID: ${p.id})<br>
        <button onclick="focusPoint(${p.id})">Ver</button>
        <button onclick="deletePoint(${p.id})">Eliminar</button>
      </div>
    `).join('');

  document.getElementById('routesList').innerHTML =
    routes.map(r => `
      <div class="item">
        <b>${r.name}</b> (ID: ${r.id})<br>
        <button onclick="focusRoute(${r.id})">Ver</button>
        <button onclick="deleteRoute(${r.id})">Eliminar</button>
      </div>
    `).join('');

  document.getElementById('zonesList').innerHTML =
    zones.map(z => `
      <div class="item">
        <b>${z.name}</b> (ID: ${z.id})<br>
        <button onclick="focusZone(${z.id})">Ver</button>
        <button onclick="deleteZone(${z.id})">Eliminar</button>
      </div>
    `).join('');
}

async function savePoint() {
  await fetch('/api/points', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      name: pName.value,
      description: pDesc.value,
      lat: Number(pLat.value),
      lng: Number(pLng.value)
    })
  });
  loadAll();
}

async function updatePoint() {
  await fetch('/api/points/' + epId.value, {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      name: epName.value,
      description: epDesc.value
    })
  });
  loadAll();
}

async function deletePoint(id) {
  await fetch('/api/points/' + id, { method: 'DELETE' });
  loadAll();
}

async function saveRoute() {
  await fetch('/api/routes', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      name: rName.value,
      coordinates: rCoords.value.split(';').map(p => {
        const [lat, lng] = p.split(',').map(Number);
        return [lat, lng];
      })
    })
  });
  loadAll();
}

async function updateRoute() {
  await fetch('/api/routes/' + erId.value, {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      name: erName.value,
      coordinates: erCoords.value.split(';').map(p => {
        const [lat, lng] = p.split(',').map(Number);
        return [lat, lng];
      })
    })
  });
  loadAll();
}

async function deleteRoute(id) {
  await fetch('/api/routes/' + id, { method: 'DELETE' });
  loadAll();
}

async function saveZone() {
  await fetch('/api/zones', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      name: zName.value,
      coordinates: zCoords.value.split(';').map(p => {
        const [lat, lng] = p.split(',').map(Number);
        return [lat, lng];
      })
    })
  });
  loadAll();
}

async function updateZone() {
  await fetch('/api/zones/' + ezId.value, {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      name: ezName.value,
      coordinates: ezCoords.value.split(';').map(p => {
        const [lat, lng] = p.split(',').map(Number);
        return [lat, lng];
      })
    })
  });
  loadAll();
}

async function deleteZone(id) {
  await fetch('/api/zones/' + id, { method: 'DELETE' });
  loadAll();
}

function focusPoint(id) {
  const p = points.find(x => x.id === id);
  map.setView([p.lat, p.lng], 16);
}

function focusRoute(id) {
  const r = routes.find(x => x.id === id);
  map.fitBounds(L.polyline(r.coordinates).getBounds());
}

function focusZone(id) {
  const z = zones.find(x => x.id === id);
  map.fitBounds(L.polygon(z.coordinates).getBounds());
}

function geolocate() {
  navigator.geolocation.getCurrentPosition(pos => {
    map.setView([pos.coords.latitude, pos.coords.longitude], 15);
    L.marker([pos.coords.latitude, pos.coords.longitude])
      .addTo(map)
      .bindPopup("Tu ubicación");
  });
}

function exportJSON() {
  const blob = new Blob([JSON.stringify({ points, routes, zones }, null, 2)]);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = "datos.json";
  a.click();
}

loadAll();