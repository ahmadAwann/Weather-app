import { useEffect, useState } from 'react'
import './App.css'
import sun from './assets/sun.png'
import thunderstrom from './assets/thunderstorm.png'
import thermometer from './assets/thermometer.png'
import windImg from './assets/wind.png'
import drop from './assets/drop.png'
import magnifier from './assets/search.png'
import rainy from './assets/rainy.png'
import clouds from './assets/clouds.png'
import fog from './assets/fog.png'
import hot from './assets/hot.png'
import snow from './assets/snow.png'
import tornado from './assets/tornado.png'
import cold from './assets/temperature.png'
import moon from './assets/crescent-moon.png'
import WeatherComponent from './components/WeatherComponent'
import WeatherDays from './components/WeatherDays'
import useWeather from './hooks/useWeather.js'

function App() {
  // message = "message"
  const [city, setCity] = useState("Abbottabad")
  const [inpvalue, setinpvalue] = useState(city)

  let cityData = useWeather(city)
  // console.log("Error code me:" + cityData.cod);
  // console.log(cityData.cod === "404");

  const [temp, setTemp] = useState(0)
  const [description, setDescription] = useState("Description")
  const [feelsLike, setFeelsLike] = useState("")
  const [wind, setWind] = useState(0)
  const [humidity, setHumidity] = useState(0)
  // const [date, setDate] = useState("")
  // const [time, setTime] = useState("")
  // const [hour, setHour] = useState(0)
  const [weatherIcon, setWeatherIcon] = useState(sun)
  // making the object keys an array
  let listArr = [];
  // for setting the temperature
  useEffect(() => {
    if (cityData.cod === "404") {
      setCity("City Not Found!")
    }
    // setTemp(cityData.main?.temp)
    setTemp(cityData.list?.[0]?.main?.temp)
    // setDescription(cityData.weather?.[0]?.description)
    setDescription(cityData.list?.[0]?.weather[0]?.description)
    // setFeelsLike(cityData.main?.feels_like)
    setFeelsLike(cityData.list?.[0]?.main?.feels_like)
    // setWind(Number((Number(cityData.wind?.speed)*3.6).toFixed(2)))
    setWind(Number((Number(cityData.list?.[0]?.wind?.speed) * 3.6).toFixed(2)))
    setHumidity(cityData.list?.[0]?.main?.humidity)
    // setDate(cityData.list?.[0]?.dt_txt)

    listArr = Object.keys(cityData);
    // console.log("Array:"+listArr[3]?.[0]);
    console.log("Arrayaa:" + cityData.list?.slice(0, 11)?.[0]?.main?.temp);

    // const dtTxt = cityData.list?.[0]?.dt_txt;
    // const timePart = dtTxt?.substring(11); // "18:00:00"
    // const hourPart = parseInt(timePart?.substring(0, 2));

    // setDate(dtTxt);
    // setTime(timePart);
    // setHour(hourPart);

    // console.log("HOur:"+hour);

    console.log("temp = " + cityData.list?.[0]?.main?.temp);
    console.log("Des = " + cityData.list?.[0]?.weather[0]?.description);
    console.log("Des Main= " + cityData.list?.[0]?.weather[0]?.main);
    console.log("feelslike= " + cityData.list?.[0]?.main?.feels_like);

 
    // setting the images
    if (description === "clear sky") {
      // local hour
      const utcTimestamp = cityData?.list?.[0]?.dt;       // in seconds (UTC)
      const timezoneOffset = cityData?.city?.timezone;   // in seconds
      const localTimestamp = utcTimestamp + timezoneOffset; // now in city local seconds
      const localHour = new Date(localTimestamp * 1000).getUTCHours(); // use getUTCHours()
      console.log("Local hour:", localHour);
      let isDay = localHour >= 6 && localHour < 18
      if (isDay)
        setWeatherIcon(sun)
      else
        setWeatherIcon(moon)
    }
    // if(cityData.weather?.[0]?.main === "Clouds"){
    if (cityData.list?.[0]?.weather[0]?.main === "Clouds") {
      console.log("CLOUUDSSSS");
      setWeatherIcon(clouds)
    }
    else if (cityData.list?.[0]?.weather[0]?.main === "Rain") {
      setWeatherIcon(rainy)
    }
    else if (cityData.list?.[0]?.weather[0]?.main === "Thunderstorm") {
      setWeatherIcon(thunderstrom)
    }
    else if (cityData.list?.[0]?.weather[0]?.main === "Snow") {
      setWeatherIcon(snow)
    }
    else if (cityData.list?.[0]?.weather[0]?.main === "Atmosphere") {
      setWeatherIcon(fog)
    }
    else if (description === "tornado" || description === "huricane") {
      setWeatherIcon(tornado)
    }
    else if (description === "hot") {
      setWeatherIcon(hot)
    }
    else if (description === "cold") {
      setWeatherIcon(cold)
    }
    else if (description === "windy") {
      setWeatherIcon(windImg)
    }

  }, [cityData])

  // local date
  function getLocalDateTime(dt, timezone) {
    // shift dt by timezone offset (seconds → ms)
    const local = new Date((dt + timezone) * 1000);
    return local; // JS Date object in the city's local time
  }






  return (
    <>
      <h1 className=' text-white font-bold text-2xl text-center mb-3'>Weather App</h1>
      <div className='container flex' width='100%'>
        <div className='left-section flex-2'>
          <div className='flex'>
            <input type="text" placeholder='Search Cities' className='bg-gray-700 text-gray-300 px-4 py-2 rounded-l-lg text-sm w-[100%] pb-3'
              onChange={(e) => setinpvalue(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key == "Enter")
                  setCity(inpvalue)
              }}
            />
            <button className='bg-gray-600 w-[90px] rounded-r-lg text-gray-400 flex justify-center items-center search-btn'
              onClick={() => {
                setCity(inpvalue);
              }
              }
            >
              <img src={magnifier} alt="img" className='w-5 h-5' />
              {/* Search */}
            </button>
          </div>

          <br />
          <div className='general-info-container px-10 py-5 flex'>
            <div className='labels-div flex-2'>
              <label className='text-white text-3xl font-bold mb-1 block capitalize'>{city}</label>
              <label className='text-gray-400 text-sm mb-4 block capitalize'>{description}</label><br />
              <label className='text-white text-3xl font-bold'>{temp}&deg;C</label>
            </div>
            <div className='weather-icon-div flex-1 flex justify-end'>
              <img src={weatherIcon} alt="Sun Image" width='55%' />
            </div>
          </div>

          {/* today's forecast div */}
          <div className='todays-forecast-div bg-gray-700 rounded-lg p-4 mb-4'>
            <label className='text-gray-400 text-sm mb-2 block font-bold'>Today's Forecast</label>
            <div className='hourly-forecast-div-ontainers flex overflow-x-auto w-full mb-1 custom-scroll pb-4'>
              {

                cityData.list?.slice(0, 10)?.map((element, index) => {
                  // console.log("Temppppp" + element?.main?.temp);
                  // let myTime = element?.dt_txt?.substring(11, 16)
                  // // let mydate = element?.dt_text
                  // console.log("My timee:" + myTime);
                  // local hour
                  const utcTimestamp = cityData?.list?.[index]?.dt;       // in seconds (UTC)
                  const timezoneOffset = cityData?.city?.timezone;   // in seconds
                  const localTimestamp = utcTimestamp + timezoneOffset; // now in city local seconds
                  const myHour = new Date(localTimestamp * 1000).getUTCHours();

                  let myImg = 0
                  let myMain = element?.weather?.[0]?.main;
                  let myDes = element?.weather?.[0]?.description;
                  if (myMain === "Clear") {
                    if (myHour >= 6 && myHour < 18)
                      myImg = sun
                    else
                      myImg = moon
                  }
                  if (myMain === "Clouds")
                    myImg = clouds
                  else if (myMain === "Rain")
                    myImg = rainy
                  else if (myMain === "Thunderstrom")
                    myImg = thunderstrom
                  else if (myMain === "Snow")
                    myImg = snow
                  else if (myMain === "Atmosphere")
                    myImg = fog
                  else if (myDes === "tornado" || myDes === "huricane") {
                    myImg = tornado
                  }
                  else if (myDes === "hot") {
                    myImg = hot
                  }
                  else if (myDes === "cold") {
                    myImg = cold
                  }
                  else if (myDes === "windy") {
                    myImg = wind
                  }
                  return (
                    <WeatherComponent key={index} img={myImg} time={myHour + ":00"} temp={element?.main?.temp} />
                  );
                })

              }
              {/* <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[0]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[1]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[2]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[3]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[4]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[5]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[6]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[7]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[8]?.main?.temp} />
              <WeatherComponent img={thunderstrom} time={time} temp={cityData.list?.[9]?.main?.temp} /> */}
            </div>
          </div>

          {/* air conditions div */}
          <div className='air-conditions-div bg-gray-700 rounded-lg p-4'>
            <label className='text-gray-400 text-sm mb-2 block font-bold'>Air Conditions</label>
            <div className='flex'>
              {/* Feels like div */}
              <div className='flex flex-1 justify-center'>
                <img src={thermometer} alt="Thermometer-img" width='50rem' />
                <div>
                  <label className='text-gray-400 text-sm block'>Feels like</label>
                  <label className='text-white font-bold text-lg'>{feelsLike}&deg;C</label>
                </div>
              </div>
              {/* chances of rain */}
              <div className='flex flex-1 justify-center'>
                <img src={drop} alt="Thermometer-img" width='18%' className='mr-2' />
                <div>
                  <label className='text-gray-400 text-sm block'>Humidity</label>
                  <label className='text-white font-bold text-lg'>{humidity}%</label>
                </div>
              </div>
              {/* wind speed */}
              <div className='flex flex-1 justify-center'>
                <img src={windImg} alt="Thermometer-img" width='18%' className='mr-3' />
                <div>
                  <label className='text-gray-400 text-sm block'>Wind</label>
                  <label className='text-white font-bold text-lg'>{wind} km/hr</label>
                </div>
              </div>
            </div>
          </div>
        </div>



        {/* right rection */}
        <div className='right-section flex-1 bg-gray-700 ml-4 rounded-xl p-4 max-h-[calc(100vh-3rem)] overflow-auto custom-scroll-2'>
          <label className='text-gray-400 text-sm mb-2 block font-bold '>5 Day Forecast</label>
          {

            cityData.list?.slice(1)?.map((element, index) => {

              const utcTimestamp = cityData?.list?.[index]?.dt;       // in seconds (UTC)
              const timezoneOffset = cityData?.city?.timezone;   // in seconds
              const localTimestamp = utcTimestamp + timezoneOffset; // now in city local seconds
              const myHour = new Date(localTimestamp * 1000).getUTCHours();
              // local date
              const localDate = new Date(localTimestamp * 1000);      // create Date object
              // format YYYY-MM-DD
              const yyyy = localDate.getUTCFullYear();
              const mm = String(localDate.getUTCMonth() + 1).padStart(2, '0');  // month is 0-based
              const dd = String(localDate.getUTCDate()).padStart(2, '0');
              const formattedDate = `${yyyy}-${mm}-${dd}`;
              console.log("Formated Date:" + formattedDate);

              let myImg = 0
              let myMain = element?.weather?.[0]?.main;
              let myDes = element?.weather?.[0]?.description;
            
              if (myMain === "Clear") {
                if (myHour >= 6 && myHour < 18)
                  myImg = sun
                else
                  myImg = moon
              }
              if (myMain === "Clouds")
                myImg = clouds
              else if (myMain === "Rain")
                myImg = rainy
              else if (myMain === "Thunderstrom")
                myImg = thunderstrom
              else if (myMain === "Snow")
                myImg = snow
              else if (myMain === "Atmosphere")
                myImg = fog
              else if (myDes === "tornado" || myDes === "huricane") {
                myImg = tornado
              }
              else if (myDes === "hot") {
                myImg = hot
              }
              else if (myDes === "cold") {
                myImg = cold
              }
              else if (myDes === "windy") {
                myImg = wind
              }
              return (
                <WeatherDays key={index} img={myImg} description={myMain} date={formattedDate} hour={myHour} />
              );
            })

          }

          {/* <WeatherDays sun={sun} />
          <WeatherDays sun={sun} />
          <WeatherDays sun={sun} />
          <WeatherDays sun={sun} />
          <WeatherDays sun={sun} />
          <WeatherDays sun={sun} />
          <WeatherDays sun={sun} />
          <WeatherDays sun={sun} />
          <WeatherDays sun={sun} />
          <WeatherDays sun={sun} /> */}
        </div>

      </div>
    </>
  )
}

export default App
