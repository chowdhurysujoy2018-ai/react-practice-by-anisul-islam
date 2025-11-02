import React, {useState} from 'react'
import CountryApiData from './CountryAPi.json'


function UseEffectFetchCountryApp() {
  
  
  return (
    <div className='flex flex-wrap gap-[20px] justify-center max-w-[1600px] m-auto py-[20px]'>
      {CountryApiData.map((countryData, index)=>(
        <div key={index} className='bg-[#333333] w-[24%] text-[#fff] text-center py-[30px] px-[15px] rounded-[10px]'>
            <img src={countryData.flag} alt={countryData.name} className='h-[200px] m-auto mb-[10px] content'/>
            <h3 className='my-[6px] text-[20px] capitalize font-[600]'>{countryData.name}</h3>
            <h3 className='my-[6px] text-[20px] capitalize font-[600]'>{countryData.population}</h3>
            <h3 className='my-[6px] text-[20px] capitalize font-[600]'>{countryData.capital}</h3>
            <h3 className='my-[6px] text-[20px] capitalize font-[600]'>{countryData.languages}</h3>
        </div>
      ))}
    </div>
  )
}

export default UseEffectFetchCountryApp 