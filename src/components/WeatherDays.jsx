import React from 'react'

export default function WeatherDays({img,description,date,hour}) {
  return (
    <div className='flex border-b border-gray-400 p-4'>
            <div className='flex-1 flex justify-start items-center border-r-1 border-gray-400'>
                <label className='text-gray-400 text-sm'>{date}</label>
            </div>
            <div className='flex-1 flex border-r-1 border-gray-400 justify-center items-center'>
                <img src={img} alt="weather-img" className='w-7 mr-1 h-7' />
                <label className='text-gray-300 text-sm'>{description}</label>
            </div>
            <div className='flex-1 flex justify-end items-center'>
                <label className='text-gray-400 text-sm'>{hour}:00</label>
            </div>
        </div>
  )
}
