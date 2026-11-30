
// Function to search movies

async function searchMovies() {

    let movieName = document.getElementById("movieName").value;

    let genre = document.getElementById("genre").value;

    if (movieName == "") {
        alert("Please enter a movie name!");
        return;
    }

    document.getElementById("message").innerText =
        "Loading movies...";

    try {

        // Fetch movie data from public API

        let response = await fetch(
            "https://itunes.apple.com/search?term="
            + encodeURIComponent(movieName)
            + "&entity=movie&limit=30"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch movies!");
        }

        let data = await response.json();

        // Filter movies according to selected genre

        let movies = data.results.filter(function(movie) {

            if (genre == "All") {
                return true;
            }

            return movie.primaryGenreName == genre;

        });

        // Display movie information

        let output = "";

        movies.forEach(function(movie) {

            output += `
                <div class="movie">

                    <img src="${movie.artworkUrl100}"
                    alt="Movie Poster">

                    <h3>${movie.trackName}</h3>

                    <p>Genre: ${movie.primaryGenreName}</p>

                    <p>Release Date:
                    ${movie.releaseDate.substring(0, 10)}</p>

                </div>
            `;

        });

        document.getElementById("movieList").innerHTML = output;

        if (movies.length == 0) {

            document.getElementById("message").innerText =
                "No movies found for this genre!";

        } else {

            document.getElementById("message").innerText =
                movies.length + " movies found successfully!";

        }

    }

    catch (error) {

        document.getElementById("message").innerText =
            "Error: Unable to load movies.";

        console.log(error);

    }

}


// Function to save preferred genre

function saveGenre() {

    let genre = document.getElementById("genre").value;

    localStorage.setItem("preferredGenre", genre);

    alert("Preferred genre saved successfully!");

}


// Restore saved genre when webpage loads

window.onload = function() {

    let savedGenre = localStorage.getItem("preferredGenre");

    if (savedGenre) {

        document.getElementById("genre").value = savedGenre;

    }

};
