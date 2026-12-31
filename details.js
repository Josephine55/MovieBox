const container = document.getElementById("details");
const message = document.getElementById("message");

// Read the movie ID from the page address
const id = new URLSearchParams(window.location.search).get("id");

function addElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  container.append(element);
}

async function loadDetails() {
  try {
    if (!id) throw new Error("No movie selected");

    const response = await fetch(`https://v3-cinemeta.strem.io/meta/movie/${id}.json`);
    if (!response.ok) throw new Error("Request failed");

    const data = await response.json();
    const movie = data.meta;
    if (!movie) throw new Error("Movie not found");
    console.log(movie); // check here for the vote count field

    const image = document.createElement("img");
    image.src = movie.poster;
    image.alt = movie.name;
    container.append(image);

    const genres = movie.genres || movie.genre || [];

    addElement("h1", movie.name);
    addElement("p", movie.description || "No description available.");
    addElement("p", `Released: ${movie.released ? movie.released.slice(0, 10) : "N/A"}`);
    addElement("p", `Rating: ${movie.imdbRating || "N/A"}`);
    addElement("p", `Votes: ${movie.imdbVotes || movie.votes || "Not available"}`);
    addElement("p", `Genre: ${genres.join(", ") || "N/A"}`);
    message.textContent = "";
  } catch (error) {
    console.error(error);
    message.textContent = "Sorry, we couldn't load this movie.";
  }
}

loadDetails();