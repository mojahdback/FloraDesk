export async function getWeather(latitude , longitude) {

        const params = new URLSearchParams({
            latitude,
            longitude,
            current: "temperature_2m,wind_speed_10m,precipitation",
            daily: "precipitation_probability_max,temperature_2m_max",
            timezone: "auto",
            forecast_days: 1
        });
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
        if (!response.ok) {
            throw new Error('Erreur lors du chargement des données météo.');

        }

        const data = await response.json();

        return data;


}