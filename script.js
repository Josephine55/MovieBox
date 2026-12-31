const grid = document.getElementById("movie-grid");
const message = document.getElementById("message");

// Get the movie list from the API
async function loadMovies() {
  try {
    const response = await fetch("https://cinemeta-catalogs.strem.io/top/catalog/movie/top.json");
    if (!response.ok) throw new Error("Request failed");

    const data = await response.json();
    console.log(data);
    data.metas.forEach(createCard);
    message.textContent = "";
  } catch (error) {
    console.error(error);
    message.textContent = "Sorry, we couldn't load the movies. Please try again.";
  }
}

// Build one card for one movie
function createCard(movie) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = `details.html?id=${movie.imdb_id || movie.id}`;

  const image = document.createElement("img");
  image.src = movie.poster;
  image.alt = movie.name;

  const title = document.createElement("h2");
  title.textContent = movie.name;

  const info = document.createElement("p");
  info.textContent = `${movie.year || movie.releaseInfo || "N/A"} | ⭐ ${movie.imdbRating || "N/A"}`;

  card.append(image, title, info);
  grid.append(card);
}

loadMovies();