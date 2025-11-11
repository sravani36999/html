let apiKey = "1aa137433fc1a8814be309158bf4e1e6";
let apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
let searchInput = document.getElementById("search_input");
let searchButton = document.getElementById("search_btn");
let darkMode = document.getElementById("darkMode_btn");
let lightMode = document.getElementById("lightMode_btn");

darkMode.addEventListener("click", () => {
    document.body.classList.add("dark-mode");
});

lightMode.addEventListener("click", () => {
    document.body.classList.remove("dark-mode");
});
