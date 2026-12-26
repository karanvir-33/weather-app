import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import "./SearchBox.css"

function SearchBox({updateInfo}){
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";

    let getWeatherInfo = async () => {
        try{
            const apiKey = import.meta.env.VITE_API_KEY;
            let res = await fetch(`${API_URL}?q=${city}&appid=${apiKey}&units=metric`);
            let jsonRes = await res.json();

            // console.log(jsonRes);

            let result = {
                city: city,
                temp: jsonRes.main.temp,
                tempMin: jsonRes.main.temp_min,
                tempMax: jsonRes.main.temp_max,
                humidity: jsonRes.main.humidity,
                feelsLike: jsonRes.main.feels_like,
                weather: jsonRes.weather[0].description
            };

            console.log(result);

            updateInfo(result);
        }
        catch(err)
        {
            throw err;
        }
    }

    let inputHandler = (event) => {
        setCity(() => {
            return event.target.value;
        })
    }

    let submitHandler = async (event) => {
        event.preventDefault();
        try {
            await getWeatherInfo();
            setCity("");
        }
        catch(err){
            console.log(err);
            setError(true);
        }
    }

    return (
        <>
            <div className='SearchBox'>
                <h2>Search for the weather</h2>

                <form onSubmit={submitHandler}>
                    <br />
                    <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={inputHandler}/>
                    <br /> <br />
                    <Button variant="contained" type='submit'>Search</Button>
                    {error? <p>No such place exist!</p> : null}
                </form>
            </div>
        </>
    )
}

export default SearchBox;
