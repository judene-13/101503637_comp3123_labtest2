import Weather from "./Weather.jsx"
import {useState} from "react"
import "./App.css"

export default function App(){
  const[city,setCity]=useState("Etobicoke")
  const[search,setSearch]=useState("")

  function searchCity(){
    if(search!=""){
    setCity(search)
  }
}
  return(
    <section className="app">
      <h1>weather</h1>
      <input type="text" placeholder="enter your city"
      onChange={(e)=>setSearch(e.target.value)}/>
      <button onClick={searchCity}>Search</button>
      <Weather city={city}/>
    </section>
  )
}