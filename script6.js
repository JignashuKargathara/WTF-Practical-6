
// 1. JavaScript Timer - setTimeout()

setTimeout(function() {
    alert("Welcome to WanderGo Travels! Explore our latest packages.");
}, 2000);


// 2. JavaScript Timer - setInterval()

let offers = [
    "Special Offer: Get 20% OFF on your first trip!",
    "Book Now: Exciting Summer Holiday Packages!",
    "Limited Offer: Enjoy Affordable Travel Deals!"
];

let i = 0;

setInterval(function() {
    document.getElementById("offerMessage").innerText = offers[i];

    i++;

    if (i == offers.length) {
        i = 0;
    }
}, 3000);


// 3. Callback Function

function showMessage(callback) {
    setTimeout(function() {
        callback();
    }, 1000);
}

function completeTask() {
    console.log("Asynchronous task completed!");
}


// 4. Fetch API - Retrieve JSON Data

function loadPackages() {

    let loading = document.getElementById("loading");

    loading.innerText = "Loading packages...";

    fetch("packages.json")
    .then(function(response) {

        if (!response.ok) {
            throw new Error("Unable to load packages");
        }

        return response.json();
    })

    .then(function(data) {

        let output = "";

        data.forEach(function(packageItem) {

            output += `
                <div class="package">
                    <h3>${packageItem.destination}</h3>
                    <p>${packageItem.description}</p>
                    <h4>Price: ₹${packageItem.price}</h4>
                </div>
            `;

        });

        document.getElementById("packageList").innerHTML = output;

        loading.innerText = "Packages loaded successfully!";

    })

    .catch(function(error) {

        loading.innerText = "Error loading packages. Please try again.";

        console.log(error);

    });

    // Execute callback after starting Fetch operation
    showMessage(completeTask);
}


// 5. Local Storage - Save Preferences

window.onload = function() {

    let savedDestination = localStorage.getItem("destination");

    if (savedDestination) {
        document.getElementById("destination").value =
            savedDestination;
    }

    let savedTheme = localStorage.getItem("theme");

    if (savedTheme == "dark") {
        document.body.classList.add("dark");
    }

    // Session Storage
    let visits = sessionStorage.getItem("visits");

    if (visits == null) {
        visits = 0;
    }

    visits++;

    sessionStorage.setItem("visits", visits);

    console.log("Visits in this session: " + visits);
};


// 6. Save Destination in Local Storage

function savePreferences() {

    let destination =
        document.getElementById("destination").value;

    if (destination == "") {
        alert("Please select a destination!");
        return;
    }

    localStorage.setItem("destination", destination);

    document.getElementById("savedMessage").innerText =
        "Your preferred destination is saved: " + destination;

}


// 7. Change Theme and Save in Local Storage

function changeTheme() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }

}
