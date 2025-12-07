let apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="
let apikey="196731ffad7b9fc08e3125add6028b6c"
let searchBox=document.querySelector(".search input")
let searchBtn=document.querySelector(".search button")

async function checkWeather(city) {
    let response= await fetch(apiurl+ city +`&appid=${apikey}`)
    let data = await response.json()
    console.log(data);
    document.querySelector(".city").innerHTML= data.name
    document.querySelector(".temp").innerHTML=Math.round( data.main.temp) + ` °c`

    document.querySelector(".humidity").innerHTML=data.main.humidity +"%"
    // document.querySelector(".humidity").innerHTML=data.main.humidity + ` %`
    document.querySelector(".wind").innerHTML= data.wind.speed + ` Km/hr`
    
    
}
searchBtn.addEventListener("click",()=>{
checkWeather(searchBox.value)
})
