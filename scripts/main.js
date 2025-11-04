class WeatherApp
{
    constructor() 
    {
        this.api = new WeatherAPI();
        this.dom = new WeatherDOM();
        this.init();
    }
    init()
    {
        this.dom.btnSearch(this.handleSearch.bind(this));
        this.handleSearch('Москва');
    }

    async handleSearch(city) 
    {
        try 
        {
            const [current, hourly, daily] = await Promise.all([
                this.api.getCurrentWeather(city),
                this.api.getHourlyForecast(city), 
                this.api.getDayForecast(city)
            ]);

            this.dom.displayCurrentWeather(current);
            this.dom.displayHourlyForecast(hourly);
            this.dom.displayDailyForecast(daily);
        } 
        catch (error) 
        {
            this.dom.showError(error.message);
        }

    }
}
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});