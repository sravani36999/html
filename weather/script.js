APIKEY = "1aa137433fc1a8814be309158bf4e1e6"

const fetchData = async () => {
    const inputVal = document.getElementById("cityName");
    const city = inputVal.value;
    // console.log(city)
    const userData = document.getElementById("userData");


    userData.innerHTML = "";

    if (!city) {
        userData.innerHTML = `<p> please Enter a City Name</p>`
    }

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}`);
        const data = await response.json();
        console.log(data);

        const division = document.createElement("div");
        division.classList.add("userCard");

        division.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

        userData.appendChild(division);

    } catch (e) {
        console.error("Fetching unsuccessful", e);
        userData.innerHTML = `<p>Something went wrong. Please try again later.</p>`
    }
};

document.getElementById("submitBtn").addEventListener("click", fetchData);


