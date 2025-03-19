<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive Profile Page</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
    <style>
        body { font-family: Arial, sans-serif; background-color: #ddd; margin: 0; }
        .header, .explore-btn { display: flex; justify-content: space-between; padding: 15px; background-color: #aaa; }
        .logo, .explore-btn { background-color: #ccc; padding: 10px; cursor: pointer; }
        .profile-container { background-color: #aaa; padding: 20px; margin: 10px; border-radius: 10px; position: relative; }
        .profile-pic { width: 80px; height: 80px; border-radius: 50%; background-color: #aad8ff; display: flex; align-items: center; justify-content: center; font-weight: bold; position: relative; }
        .small-pic { width: 30px; height: 30px; border-radius: 50%; background-color: #aad8ff; position: absolute; bottom: 0; right: 0; cursor: pointer; }
        .profile-info { position: absolute; left: 120px; top: 30px; }
        .tabs { display: flex; gap: 20px; border-bottom: 1px solid #888; padding-bottom: 5px; }
        .tab { cursor: pointer; }
        .active-tab { font-weight: bold; border-bottom: 2px solid #555; }
        .content-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 15px; margin-top: 15px; padding: 10px; }
        .card { background-color: #aaa; height: 150px; border-radius: 5px; display: flex; justify-content: center; align-items: flex-end; color: white; padding: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.3); cursor: pointer; }
        .add-btn { width: 50px; height: 50px; background-color: #888; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 24px; position: fixed; bottom: 30px; right: 30px; color: white; }
        .sort-btns { position: absolute; top: 90px; right: 20px; }
        .sort-btn { padding: 5px 10px; border-radius: 5px; cursor: pointer; margin-left: 5px; background-color: #ccc; }
    </style>
</head>
<body>
<div class="header">
    <div class="logo">Logo</div>
    <div class="explore-btn" onclick="location.href='homepage.html'">Explore</div>
</div>
<div class="profile-container">
    <div class="profile-pic" id="profilePic">PP
        <div class="small-pic" onclick="location.href='edit_profile.html'">
            <i class="material-icons">edit</i>
        </div>
    </div>
    <div class="profile-info">
        <h3 id="username">Loading...</h3>
        <span id="followers">Loading...</span>
    </div>
    <div class="sort-btns">
        <span class="sort-btn" onclick="sortContent('latest')">Latest</span>
        <span class="sort-btn" onclick="sortContent('likes')">Likes</span>
    </div>
    <div class="tabs">
        <span class="tab active-tab" onclick="showContent('posts', event)">Posts</span>
        <span class="tab" onclick="showContent('itineraries', event)">Itineraries</span>
        <span class="tab" onclick="showContent('saved', event)">Saved</span>
    </div>
    <div class="content-grid" id="contentGrid"></div>
    <div class="add-btn" onclick="location.href='create_location.html'">+</div>
</div>
<script>
window.onload = function() {
    const locations = [
        {name:'Location1', likes:10, date:'2024-01-01', img:'url'},
        {name:'Location2', likes:5, date:'2024-01-03', img:'url'}
    ];

    function loadProfile() {
        document.getElementById('username').innerText = 'John Doe';
        document.getElementById('followers').innerText = '123 following · 456 followers';
    }

    function showContent(type, event) {
        document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active-tab'));
        event.target.classList.add('active-tab');
        updateGrid(locations);
    }

    function sortContent(method) {
        let sorted = locations.slice();
        sorted.sort((a,b) => method === 'likes' ? b.likes - a.likes : new Date(b.date) - new Date(a.date));
        updateGrid(sorted);
    }

    function updateGrid(items) {
        const grid = document.getElementById('contentGrid');
        grid.innerHTML = '';
        items.forEach(loc => {
            let card = document.createElement('div');
            card.className = 'card';
            card.innerText = loc.name;
            card.onclick = ()=> location.href = 'location.html?name='+loc.name;
            grid.appendChild(card);
        });
    }

    loadProfile();
    updateGrid(locations);
}
</script>
</body>
</html>
