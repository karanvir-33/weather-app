import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import "./InfoBox.css";

function InfoBox({info}){
    return (
        <div className='InfoBox'>
        <h2>Weather Infomation of {info.city}</h2>
        <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                sx={{ height: 200 }}
                image="https://images.unsplash.com/photo-1705077689363-76d4424a13c7?q=80&w=1109&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                title="green iguana"
            />

            <div className='InfoBoxBody'>
                <label><b>Description:</b> {info.weather}</label>
                <label><b>Temperature:</b> {info.temp}&deg;</label>
                <label><b>Min Temperature:</b> {info.tempMin}&deg;</label>
                <label><b>Max Temperature:</b> {info.tempMax}&deg;</label>
                <label><b>Feeld Like:</b> {info.feelsLike}&deg;</label>
                <label><b>Humidity:</b> {info.humidity}</label>
            </div>
        </Card>
    </div>
    );
}

export default InfoBox;
