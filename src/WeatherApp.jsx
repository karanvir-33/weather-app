import { useState } from 'react';
import InfoBox from './InfoBox';
import SearchBox from './SearchBox';
import "./WeatherApp.css";

function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState(null);

    let updateInfo = (result) => {
        setWeatherInfo(() => {
            return result;
        })
    }

    return (
        <>
            <h1>Weather App</h1>
            <div className='WeatherApp'>
                <SearchBox updateInfo={updateInfo}/>
                {weatherInfo? <InfoBox info={weatherInfo} /> : null}
            </div>
        </>
    );
}

export default WeatherApp;
