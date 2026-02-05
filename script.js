
    const apikey="154375c7db456eab17e059a91f0134b9";
    const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

    const searchbox=document.querySelector(".search input");
    const searchbtn=document.querySelector(".search button");
    const weathericon=document.querySelector(".weather-icon");

    async function checkweather(city){
        const response=await fetch(apiurl+ city+ `&appid=${apikey}`);
        if(response.status==404){
            document.querySelector(".error").style.display="block";
            document.querySelector(".weather").style.display="none";
        }
        else{
            var data = await response.json();
            document.querySelector(".city").innerHTML=data.name;
            document.querySelector(".temp").innerHTML=Math.round(data.main.temp) + "°c";
            document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
            document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

            if(data.weather[0].main == "Clouds"){
    weathericon.src = "images/clouds.png";
}
else if(data.weather[0].main == "Clear"){
    weathericon.src = "images/clear.png";
}
else if(data.weather[0].main == "Rain"){
    weathericon.src = "images/rain.png";
}
else if(data.weather[0].main == "Drizzle"){
    weathericon.src = "images/drizzle.png";
}
else if(data.weather[0].main == "Mist"){
    weathericon.src = "images/mist.png";
}

            document.querySelector(".error").style.display="none";
            document.querySelector(".weather").style.display="block";


        }
    }

    searchbtn.addEventListener("click",()=>{
        checkweather(searchbox.value);
    })
