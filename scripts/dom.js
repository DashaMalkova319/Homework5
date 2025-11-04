class WeatherDOM
{
    constructor()
    {
        this.searchForm = document.querySelector('.search-form');
        this.searchInput = document.querySelector('.search-input');

        this.cityName = document.querySelector('.city-name');
        this.temperature = document.querySelector('.temperature');
        this.weatherIcon = document.querySelector('.weather-icon');
        this.weatherDescription = document.querySelector('.weather-description');

        this.feelsLike = document.querySelector('.add-item:nth-child(1) .add-value');
        this.humidity = document.querySelector('.add-item:nth-child(2) .add-value');
        this.wind = document.querySelector('.add-item:nth-child(3) .add-value');

        this.hourlyList = document.querySelector('.hourly-list');
        this.forecastList = document.querySelector('.forecast-list');
    }

    displayCurrentWeather(data)
    {
        try{
        this.cityName.textContent = data.name;
        this.temperature.textContent = `${Math.round(data.main.temp)}°`;

        this.weatherDescription.textContent = this.upFirstLetter(data.weather[0].description);

        this.feelsLike.textContent = `${Math.round(data.main.feels_like)}°`;
        this.humidity.textContent = `${data.main.humidity}%`;
        this.wind.textContent = `${Math.round(data.wind.speed)} м/с`;

        const iconCode = data.weather[0].icon;
        const beautifulIcon = this.getBeautifulIcon(iconCode);
        this.weatherIcon.innerHTML = `
            <img src="https://basmilius.github.io/weather-icons/production/fill/all/${beautifulIcon}.svg"
                alt="${data.weather[0].description}" 
                class="weather-icon-img">`;
        }
        catch (error) 
        {
            this.showError('Ошибка загрузки данных о погоде');
        }
    }

    upFirstLetter(string) 
    {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    displayHourlyForecast(data)
    {
        try {
            this.hourlyList.innerHTML = '';
            data.forEach((hour, index) => {
                const date = new Date(hour.dt * 1000);
                const hourlyItem = document.createElement('div');
                hourlyItem.className = 'hourly-item';
                
                const timeDisplay = index === 0 ? 'Сейчас' : `${date.getHours().toString().padStart(2, '0')}`;
                
                const hourIconCode = this.getBeautifulIcon(hour.weather[0].icon);
                hourlyItem.innerHTML = `
                    <div class="hour-time">${timeDisplay}</div>
                    <div class="hour-icon">
                        <img src="https://basmilius.github.io/weather-icons/production/fill/all/${hourIconCode}.svg"
                            alt="${hour.weather[0].description}"
                            class="hour-icon-img">
                    </div>
                    <div class="hour-temp">${Math.round(hour.main.temp)}°</div>`;
                this.hourlyList.appendChild(hourlyItem);
            });
            
        } catch (error) {
            this.showError('Не удалось загрузить часовой прогноз');
        }
    }

    displayDailyForecast(data)
    {
        try
        {
            this.forecastList.innerHTML='';
            const dailyForecasts = this.changeDailyForecast(data);

            dailyForecasts.slice(0, 5).forEach(day => {
                const forecastItem = document.createElement('div');
                forecastItem.className = 'forecast-item';

                const dayIconCode = this.getBeautifulIcon(day.icon);
            
            forecastItem.innerHTML = `
                <div class="forecast-day">${day.dayName}</div>
                <div class="forecast-temps">
                    
                    <span class="forecast-low">${Math.round(day.minTemp)}°</span>
                    <span class="forecast-high">${Math.round(day.maxTemp)}°</span>
                </div>
                <div class="forecast-weather">
                    <span class="forecast-description">${this.upFirstLetter(day.description)}</span>
                    <span class="forecast-icon">
                        <img src="https://basmilius.github.io/weather-icons/production/fill/all/${dayIconCode}.svg" 
                             alt="${day.description}" 
                             class="forecast-icon-img">
                    </span>
                </div>`;
                this.forecastList.appendChild(forecastItem);
            });
        }
        catch (error)
        {
        this.showError('Не удалось загрузить прогноз на 5 дней');
        }
    }

    changeDailyForecast(data)
    {
        const dailyData = {};
        data.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dataKey = date.toDateString();

            if(!dailyData[dataKey])
            {
                dailyData[dataKey] = {
                    temps: [],
                    icons:[],
                    descriptions:[],
                    date: date
                };
            }
            dailyData[dataKey].temps.push(item.main.temp);
            dailyData[dataKey].icons.push(item.weather[0].icon);
            dailyData[dataKey].descriptions.push(item.weather[0].description);
        });

        return Object.values(dailyData).map(dayData => {
            const dayName = this.getDayName(dayData.date);
            const oftenIcon = this.getOftenElements(dayData.icons);
            const oftenDescription = this.getOftenElements(dayData.descriptions);

            return{
                dayName: dayName,
                maxTemp: Math.max(...dayData.temps),
                minTemp: Math.min(...dayData.temps),
                icon: oftenIcon,
                description: oftenDescription
            };

        });
    }

    getDayName(date)
    {
        const dayNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
        const today = new Date();
        const dayNumber = date.getDay();
        if(date.toDateString() === today.toDateString()) return 'Сегодня';
        else return dayNames[dayNumber];
    }

    getOftenElements(array){
        const oftenEl = {};
        let maxCount = 0;
        let mostOftenEl = array[0];

        array.forEach(item => {
            if(oftenEl[item] === undefined) oftenEl[item] = 1;
            else oftenEl[item]++;
            if(oftenEl[item] > maxCount) {
                maxCount = oftenEl[item];
                mostOftenEl = item; 
            }
        });
        return mostOftenEl;
    }

    showError(message)
    {
        const errorMessage = document.querySelector('.error-message');
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        setTimeout(() => {errorMessage.style.display = 'none';}, 5000);
    }

    btnSearch(handler)
    {
        this.searchForm.addEventListener('submit', (x) => {
            x.preventDefault(); 
            
            const city = this.searchInput.value.trim();
            
            if (!city) {
                this.showError('Введите название города');
                return;
            }
            handler(city);
        });
    }
    getBeautifulIcon(openWeatherIcon) 
    {
        const iconMap = {
            '01d': 'clear-day',
            '01n': 'clear-night',
            '02d': 'partly-cloudy-day',
            '02n': 'partly-cloudy-night',
            '03d': 'cloudy',
            '03n': 'cloudy',
            '04d': 'overcast',
            '04n': 'overcast',
            '09d': 'rain',
            '09n': 'rain',
            '10d': 'partly-cloudy-day-rain',
            '10n': 'partly-cloudy-night-rain',
            '11d': 'thunderstorms',
            '11n': 'thunderstorms',
            '13d': 'snow',
            '13n': 'snow',
            '50d': 'mist',
            '50n': 'mist'
        };
        return iconMap[openWeatherIcon] || 'not-available';
    }
}
