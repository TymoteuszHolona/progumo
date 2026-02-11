export interface WeatherData {
    temp: number;
    description: string;
    main: string;
    icon: string;
    city: string;
    country: string;
    humidity: number;
    windSpeed: number;
    feelsLike: number;
}
export const fetchWeather = async (city: string = 'London'): Promise<WeatherData> => {
    try {
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error('City not found');
        }

        const { latitude, longitude, name, country_code } = geoData.results[0];

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=celsius`
        );
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;
        const weatherCode = current.weather_code;

        const weatherDescriptions: { [key: number]: { main: string; description: string } } = {
            0: { main: 'Clear', description: 'Clear sky' },
            1: { main: 'Mainly clear', description: 'Mainly clear' },
            2: { main: 'Partly cloudy', description: 'Partly cloudy' },
            3: { main: 'Overcast', description: 'Overcast' },
            45: { main: 'Foggy', description: 'Foggy' },
            48: { main: 'Foggy', description: 'Rime fog' },
            51: { main: 'Light drizzle', description: 'Light drizzle' },
            53: { main: 'Moderate drizzle', description: 'Moderate drizzle' },
            55: { main: 'Heavy drizzle', description: 'Heavy drizzle' },
            61: { main: 'Slight rain', description: 'Slight rain' },
            63: { main: 'Moderate rain', description: 'Moderate rain' },
            65: { main: 'Heavy rain', description: 'Heavy rain' },
            71: { main: 'Slight snow', description: 'Slight snow' },
            73: { main: 'Moderate snow', description: 'Moderate snow' },
            75: { main: 'Heavy snow', description: 'Heavy snow' },
            80: { main: 'Slight showers', description: 'Slight showers' },
            81: { main: 'Moderate showers', description: 'Moderate showers' },
            82: { main: 'Heavy showers', description: 'Heavy showers' },
            85: { main: 'Slight snow showers', description: 'Slight snow showers' },
            86: { main: 'Heavy snow showers', description: 'Heavy snow showers' },
            95: { main: 'Thunderstorm', description: 'Thunderstorm' },
            96: { main: 'Thunderstorm with hail', description: 'Thunderstorm with hail' },
            99: { main: 'Thunderstorm with hail', description: 'Thunderstorm with hail' },
        };

        const weather = weatherDescriptions[weatherCode] || { main: 'Unknown', description: 'Unknown' };

        const iconMap: { [key: number]: string } = {
            0: '☀️',
            1: '🌤️',
            2: '⛅',
            3: '☁️',
            45: '🌫️',
            48: '🌫️',
            51: '🌧️',
            53: '🌧️',
            55: '🌧️',
            61: '🌧️',
            63: '🌧️',
            65: '⛈️',
            71: '❄️',
            73: '❄️',
            75: '❄️',
            80: '🌦️',
            81: '⛈️',
            82: '⛈️',
            85: '❄️',
            86: '❄️',
            95: '⛈️',
            96: '⛈️',
            99: '⛈️',
        };

        return {
            temp: Math.round(current.temperature_2m),
            description: weather.description,
            main: weather.main,
            icon: iconMap[weatherCode],
            city: name,
            country: country_code,
            humidity: current.relative_humidity_2m,
            windSpeed: Math.round(current.wind_speed_10m),
            feelsLike: Math.round(current.apparent_temperature),
        };
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw error;
    }
};
