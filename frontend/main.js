const app = document.getElementById("app");

async function fetchArtists() {
  const res = await fetch("http://localhost:8000/artists");
  const data = await res.json();
  app.innerHTML = `<h1>Artists</h1>
    <ul>${data.map(a => `<li>${a.id} - ${a.name}</li>`).join("")}</ul>`;
}

async function createArtist() {
  const name = prompt("Enter artist name:");
  const id = Math.floor(Math.random() * 1000);
  await fetch("http://localhost:8000/artists", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({id, name})
  });
  fetchArtists();
}

app.innerHTML = `<button id="add">Add Artist</button>
                 <div id="list"></div>`;

document.getElementById("add").onclick = createArtist;
fetchArtists();