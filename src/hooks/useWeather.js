import { useState, useEffect } from "react";
// my custom hook for retreiving the weather
function useWeather(city) {
    const [data, setData] = useState({})
    useEffect(() => {
        // fetching the data of the city
        //  using promises

        // fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=c50708ebeb413467819fc1d9fa024287&units=metric`) // returns in celcius
        // .then((res)=> res.json())
        // .then((res)=> setData(data))
        // .catch(error=>{
        //     console.log("Api Error:"+error);     
        // })

        // using await

        async function fetchWeather() {
            try {
                // const chunks = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=c50708ebeb413467819fc1d9fa024287&units=metric`);
                const chunks = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=c50708ebeb413467819fc1d9fa024287&units=metric`);
                const data = await chunks.json()
                setData(data)
            } catch (error) {
                console.log("Api Error:" + error);
            }
        };
        fetchWeather();
    }, [city])
    console.log("data:" + data);
    return data // this is data object
}
export default useWeather