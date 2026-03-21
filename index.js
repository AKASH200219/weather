let content=document.getElementById("txt");

function clk(){
     let city = document.getElementById("city").value;
     document.getElementById("txt").style.display="block";
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=8d70be3dd2320d447aa1d863927ba3cb`).then((res)=>{console.log(res)
        return res.json();
    }).then((data)=>{console.log(data)
          content.innerHTML=`<h2>${data.name}</h2>`  
               content.innerHTML+=`<p class="ubuntu-condensed-regular"> <i class="fa-solid fa-globe lon"></i>Longitude: ${data.coord.lon}</p> `
               content.innerHTML+=`<p class="ubuntu-condensed-regular"><i class="fa-solid fa-location-dot lat"></i>Latitude: ${data.coord.lat}</p> `
          // content.innerHTML+=`<p>Whether id: ${data.weather[0].id}</p> `
        //   content.innerHTML+=`<p>${data.weather[0].main}</p>`
        //   content.innerHTML+=` <p>${data.weather[0].description}</p>`
        //   content.innerHTML+=` <p>Main temp :${data.main.temp}</p>`
        //   content.innerHTML+=` <p>feels like${data.main.feels_like}</p>`
               content.innerHTML+=`<p class="ubuntu-condensed-regular"><i class="fa-solid fa-temperature-arrow-down mi"></i>Min temp :${data.main.temp_min}</p>`
               content.innerHTML+=`<p class="ubuntu-condensed-regular"><i class="fa-solid fa-temperature-arrow-up ma"></i>Max temp :${data.main.temp_max}</p>`
               content.innerHTML+=`<p class="ubuntu-condensed-regular"><i class="fa-solid fa-gauge-high pre"></i>Pressure: ${data.main.pressure}</p>`
               content.innerHTML+=`<p class="ubuntu-condensed-regular"><i class="fa-solid fa-wind"></i>wind speed: ${data.wind.speed}</p>`
        //   content.innerHTML+=`<p>wind dig: ${data.wind.dig}</p>`
        //   content.innerHTML+=`<p>wind gust: ${data.wind.gust}</p>`                                                                  
        //   content.innerHTML+=`<p>Clouds: ${data.clouds.all}</p>`
               content.innerHTML+=`<p class="ubuntu-condensed-regular"><i class="fa-solid fa-smog vis"></i>visibility: ${data.visibility}</p>`
        //   content.innerHTML+=`<p>Country: ${data.sys.country}</p>`



         
    }) 
     .catch((err) => {
        content.innerHTML = `<p style="text-align: center; color :red;">City is not found</p>`;
    });
    
}
