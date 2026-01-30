import React from 'react'
// import sun from './assets/sun.png'

export default function WeatherComponent({img,time,temp}) {
    return (
        <div className='hourly-forecast-div border-r-1 border-gray-400 flex flex-col items-center p-1 w-1/8 flex-shrink-0'>
            <label className='time-label text-gray-400 text-sm font-semibold mb-2 block'>{time}</label>
            <img src={img} alt="rainy-img" width='40%' className='mb-2' />
            <label className='hourly-temp text-lg text-white font-bold'>{temp}&deg;C</label>
        </div>
    )
}

