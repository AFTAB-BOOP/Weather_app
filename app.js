let api_key = '1b2014335a18b6a520d60b7631d57d65';


var search = document.querySelector("#input")
let btn = document.querySelector("#btn")
let output = document.querySelector("#info")
let err_msg = document.querySelector("#err_msg")


// console.log(search,btn,output,err_msg);

btn.addEventListener('click', ftchW);

async function ftchW() {
    var city = search.value.trim();

    if (!city) {
        err_msg.innerHTML = "invalid city check speeling"
        err_msg.style.color = "red"
        return;
    }

    let api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

    try {
        let res = await fetch(api)

        if (!res.ok) {
            throw new Error(" city Not found please check spelling")
        }

        let jsn_data = await res.json();

        // console.log(jsn_data.weather[0].main)

        // console.log(jsn_data.weather)

        let condition = jsn_data.weather[0].main;
        console.log(condition);

        let utc = jsn_data.dt;
        let timzon = jsn_data.timezone;

        // console.log(utc)
        // console.log(timzon)

        let localtime = new Date((utc + timzon) * 1000);
        // let sunris = new Date((jsn_data.sys.sunrise + timzon) * 1000);
        // let sunset = new Date((jsn_data.sys.sunset + timzon) * 1000);

        // console.log(sunris, sunset)

        // let dat = localtime.toTimeString()

        // console.log(localtime)

        let icons = '';

        // console.log(icons)




         if (condition === "Clear"){
            icons = '<i class="fa-solid fa-sun"></i>'
         } else if(condition === 'Clouds'){
            icons = '<i class="fa-solid fa-cloud"></i>'
         }else if(condition === 'Rain'){
            icons = '<i class="fa-solid fa-cloud-showers-heavy"></i>'}

            else if(condition === 'Drizzle'){
            icons = '<i class="fa-solid fa-cloud-rain"></i>'}


            else if (condition === 'Snow') {
                icons = '<i class="fa-solid fa-bolt"></i>'
            }
            else if (condition === 'Haze' || condition === 'Smoke' || condition === 'Mist') {
                icons = '<i class="fa-solid fa-smog"></i>'
            } else {
                icons = " Not found result"
            }





            // output.appendChild(icons)

            // let div = document.createElement('div');

            // div.innerHTML = `<h1>${icons}</h1>`












        // console.log(jsn_data.weather)
        output.innerHTML = ` 

        <div class = "name">  <h2>
        ${jsn_data.name}</h2></div>
    

        <div class="condition"> <h1 id = 'icn'>${icons} <spana class = 'span'> ${condition}</span></h1>
        <p>${localtime} </div>

        <div class="icons">

     <div class="icon"><i class="fa-solid fa-temperature-half"></i><h3 id="temp">${jsn_data.main.temp}</h3><span>°C</span></div>
     <div class="icon"><i class="fa-solid fa-wind"></i><h3 id="wind">${jsn_data.wind.speed}</h3><span>km/h</span></div>
     <div class="icon"><i class="fa-solid fa-droplet"></i><h3 id="humidity">${jsn_data.main.humidity}%</h3><span>humidity</span></div>
        </div>
    `

    } catch (error) {
        err_msg.innerHTML = "city Not found please check spelling"
        err_msg.style.color = "red"



    }




}