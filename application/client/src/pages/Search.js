<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Search Page</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f0f0f0; margin: 0; padding: 10px; }
    .header { display: flex; justify-content: space-between; padding: 10px; background-color: #ccc; }
    .search-controls, .locations-grid { margin-top: 10px; }
    .card { width: 150px; height: 200px; background-color: #aaa; margin: 10px; padding: 10px; border-radius: 5px; position: relative; cursor: pointer; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, 170px); gap: 10px; }
    .next-btn { margin: 20px; cursor: pointer; padding: 10px 20px; background-color: #888; color: #fff; border-radius: 5px; }
  </style>
</head>
<body>
<div class="header">
  <div onclick="location.href='homepage.html'">Home > Search</div>
  <div onclick="location.href='profile.html'">PP</div>
</div>

<div class="search-controls">
  <input type="text" id="tags" placeholder="Tags (night, day, etc.)">
  <input type="text" id="location" placeholder="Latitude,Longitude">
  <input type="text" id="date" placeholder="Date">
  <input type="text" id="textSearch" placeholder="Search text">
  <select id="category">
    <option value="">Category</option>
    <option>Entertainment</option>
    <option>Food</option>
    <option>Hiking</option>
    <option>Parks</option>
    <option>Views</option>
    <option>Walks</option>
  </select>
  <select id="sortBy">
    <option value="">Sort by</option>
    <option>Latest</option>
    <option>Most Liked</option>
  </select>
  <button onclick="applyFilter()">Filter</button>
</div>

<div id="locations" class="grid"></div>
<button class="next-btn" onclick="loadMore()">Next</button>

<script>
let offset = 0, limit = 50;

function applyFilter(){
  offset = 0;
  document.getElementById('locations').innerHTML = '';
  fetchLocations();
}

async function fetchLocations(){
  const tags = document.getElementById('tags').value;
  const locationInput = document.getElementById('location').value;
  const date = document.getElementById('date').value;
  const text = document.getElementById('textSearch').value;
  const category = document.getElementById('category').value;
  const sortBy = document.getElementById('sortBy').value;

  let userPosition;
  if(locationInput) {
    const [lat, lng] = locationInput.split(',');
    userPosition = { latitude: parseFloat(lat), longitude: parseFloat(lng) };
  } else {
    userPosition = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    });
  }

  const params = {
    tags, date, text, category, sortBy,
    userLatitude: userPosition.coords ? userPosition.coords.latitude : userPosition.latitude,
    userLongitude: userPosition.coords ? userPosition.coords.longitude : userPosition.longitude,
    offset, limit
  };

  const query = new URLSearchParams(params).toString();

  const res = await fetch(`/api/searchLocations?${query}`);
  const data = await res.json();
  displayLocations(data.locations);
}

function displayLocations(locations){
  const container = document.getElementById('locations');

  locations.forEach(loc => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div style="position:absolute;top:5px;left:5px;background-color:green;color:white;padding:2px;border-radius:3px;">${loc.type}</div>
      <div style="position:absolute;bottom:5px;left:5px;background-color:orange;padding:2px;border-radius:3px;">${loc.distance.toFixed(1)} miles</div>
      <img src="${loc.image}" style="width:100%;height:140px;border-radius:3px;">
      <div>${loc.name} (${loc.rating.toFixed(1)})</div>`;

    card.onclick = () => location.href = `location.html?id=${loc.id}`;
    container.appendChild(card);
  });
}

function loadMore(){
  offset += limit;
  fetchLocations();
}

window.onload = fetchLocations;
</script>

</body>
</html>
