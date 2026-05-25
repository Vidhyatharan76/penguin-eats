const map = L.map('map').setView([12.505, -0.09], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

L.marker([51.5, -0.09]).addTo(map)
    .bindPopup('over here!')
    .openPopup();