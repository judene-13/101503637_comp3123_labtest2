import {useState, useEffect }from "react"
import axios from "axios"

export default function Weather (props){
    const[weather,setWeather]=useState(null)
    const apiKey= import.meta.env.VITE_WEATHER_API_KEY

    useEffect(()=>{
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${props.city}&appid=${apiKey}&units=metric`)
    .then((response)=>{
        setWeather(response.data)

    })
.catch((error)=>{
    console.log(error)
})
}, [props.city,apiKey])

if (weather==null){
    return <p>loading weather...</p>
}
return(
    <section>
        <h2>{weather.name}</h2>
        <p>Temperature:{weather.main.temp} Degrees celsius</p>
        <p>weather: {weather.weather[0].description}</p>
        <p>Humidity:{weather.main.humidity}%</p>
        <p>wind: {weather.wind.speed}m/s</p>
    </section>
)
}