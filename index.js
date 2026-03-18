let content=document.getElementById("txt");
function clk(){
     let city = document.getElementById("city").value;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=8d70be3dd2320d447aa1d863927ba3cb`).then((res)=>{console.log(res)
        return res.json();
    }).then((data)=>{console.log(data)
          content.innerHTML=`<h2>${data.name}</h2>`  
          content.innerHTML+=`<p>Longitude: ${data.coord.lon}</p> `
          content.innerHTML+=`<p>Latitude: ${data.coord.lat}</p> `
          content.innerHTML+=`<p>Whether id: ${data.weather[0].id}</p> `
          content.innerHTML+=`<p>${data.weather[0].main}</p>`
          content.innerHTML+=` <p>${data.weather[0].description}</p>`
          content.innerHTML+=` <p>Main temp :${data.main.temp}</p>`
          content.innerHTML+=` <p>feels like${data.main.feels_like}</p>`
          content.innerHTML+=` <p>Min temp :${data.main.temp_min}</p>`
          content.innerHTML+=` <p>Max temp :${data.main.temp_max}</p>`
          content.innerHTML+=`<p>Pressure: ${data.main.pressure}</p>`
          content.innerHTML+=`<p>wind speed: ${data.wind.speed}</p>`
          content.innerHTML+=`<p>wind dig: ${data.wind.dig}</p>`
          content.innerHTML+=`<p>wind gust: ${data.wind.gust}</p>`
          content.innerHTML+=`<p>Clouds: ${data.clouds.all}</p>`
          content.innerHTML+=`<p>visibility: ${data.visibility}</p>`
          content.innerHTML+=`<p>Country: ${data.sys.country}</p>`



         
    })
}