class WeatherAPI
{
    constructor()
    {
        this.apiKey = '767d9d6c503ce218df214a6048c2e13a';
        this.baseURL = 'https://api.openweathermap.org/data/2.5';
    }
    async getCurrentWeather(city)
    {
        if(!city)return;
        try
        {
            const response = await fetch(
                `${this.baseURL}/weather?q=${city}&appid=${this.apiKey}&units=metric&lang=ru`);
            if(!response.ok) throw new Error('Город не найден');
            const result = await response.json();
            return result;
        }
        catch(error) {throw new Error('Не удалось найти город: ' + error.message)};
    }

    async getHourlyForecast(city)
    {
        if(!city) return;
        try
        {
            const response = await fetch(
                `${this.baseURL}/forecast?q=${city}&appid=${this.apiKey}&units=metric&lang=ru`);
            if(!response.ok) throw new Error('Прогноз не найден');
            const result = await response.json();
            return result.list.slice(0, 16);
        }
        catch(error) {throw new Error('Не удалось получить прогноз: ' + error.message)};
    }

    async getDayForecast(city)
    {
        if(!city) return;
        try
        {
            const response = await fetch(
                `${this.baseURL}/forecast?q=${city}&appid=${this.apiKey}&units=metric&lang=ru`);
            if(!response.ok) throw new Error('Прогноз не найден');
            const result = await response.json();
            return result.list;
        }
        catch(error) {throw new Error('Не удалось получить прогноз: ' + error.message)};
    }
}