const btn = document.getElementById('fetchBtn');
const container = document.getElementById('data-container');


const myApiKey = 'cc885f07581fecddee1b6a6f03cc0070'; 
const city = 'Gurugram'; 


const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${myApiKey}&units=metric`;

async function fetchWeather() {
    try {
        container.innerHTML = "Loading..."; 


        const response = await fetch(apiUrl);
        

        if (!response.ok) {
            throw new Error(`Error ${response.status}: Key might be inactive or wrong.`);
        }

        const data = await response.json();

        container.innerHTML = `
            <h2>${data.name}</h2>
            <p><strong>Temp:</strong> ${data.main.temp}°C</p>
            <p><strong>Weather:</strong> ${data.weather[0].description}</p>
            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        `;

    } catch (error) {
        console.error(error);
        container.innerHTML = `<span style="color:red">${error.message}</span>`;
    }
}

btn.addEventListener('click', fetchWeather);x