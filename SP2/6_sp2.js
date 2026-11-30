
// Function to fetch and display news

function loadNews() {

    document.getElementById("message").innerText =
        "Loading news...";

    fetch("news.json")

    .then(function(response) {

        if (!response.ok) {
            throw new Error("Unable to fetch news!");
        }

        return response.json();

    })

    .then(function(data) {

        let output = "";

        data.forEach(function(article) {

            output += `
                <div class="news">
                    <h3>${article.title}</h3>
                    <p>${article.description}</p>
                    <small>Source: ${article.source}</small>
                </div>
            `;

        });

        document.getElementById("newsList").innerHTML = output;

        document.getElementById("message").innerText =
            "News loaded successfully!";

        document.getElementById("time").innerText =
            "Last Updated: " + new Date().toLocaleTimeString();

    })

    .catch(function(error) {

        document.getElementById("message").innerText =
            error.message;

        console.log(error);

    });

}


// Load news when webpage opens

window.onload = function() {

    loadNews();

    // Automatically refresh news every 10 seconds

    setInterval(function() {

        loadNews();

    }, 10000);

};
