document.getElementById("buscarBtn").addEventListener("click", obtenerClima);

async function obtenerClima() {
    const ciudad = document.getElementById("cityInput").value.trim();
    const apiKey = "4abe1a623bfe844dec58a5f4ee345717";

    if (ciudad === "") {
        document.getElementById("resultado").innerHTML = "<p>Escribe una ciudad.</p>";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

    try {
        const resp = await fetch(url);
        const data = await resp.json();

        if (data.cod !== 200) {
            document.getElementById("resultado").innerHTML = "<p>Ciudad no encontrada.</p>";
            return;
        }

        document.getElementById("resultado").innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperatura: ${data.main.temp}°C</p>
            <p>Clima: ${data.weather[0].description}</p>
            <p>Humedad: ${data.main.humidity}%</p>
        `;
    } catch (error) {
        console.log(error);
        document.getElementById("resultado").innerHTML = "<p>Error al obtener datos.</p>";
    }
}