import {useState, useEffect }from "react"
import axios from "axios"

export default function Weather (props){
    const[weather,setWeather]=useState(null)
    const[error,setError]=useState("")
    const apiKey= import.meta.env.VITE_WEATHER_API_KEY

    useEffect(()=>{
        setError("")
        setWeather(null)
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${props.city}&appid=${apiKey}&units=metric`)
    .then((response)=>{
        setWeather(response.data)

    })
.catch((error)=>{
    console.log(error)
    setError("Weather information not found")
})
}, [props.city,apiKey])

if(error!=""){
    return <p>{error}</p>
}

if (weather==null){
    return <p>loading weather...</p>
}
return(
    <section className="weather">
        <h2>{weather.name}</h2>
        <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="weather icon"/>
        <p className ="temperature">Temperature:{weather.main.temp} Degrees celsius</p>     
        <p>weather: {weather.weather[0].description}</p>
        <p>Humidity:{weather.main.humidity}%</p>
        <p>wind: {weather.wind.speed}m/s</p>
        <p>Feels like: {weather.main.feels_like}°C</p>
        <p>Pressure: {weather.main.pressure} hPa</p>
        <p>Max temperature: {weather.main.temp_max}°C</p>
        <p>Min temperature: {weather.main.temp_min}°C</p>
        <p>Cloudiness: {weather.clouds.all}%</p>
         <p>Visibility: {weather.visibility} m</p>
    </section>
)
}