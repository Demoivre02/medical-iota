import React from 'react'
import { Slider } from './slider'
import {Search} from './search'

export  function TopNav() {
  return (
    <div className='flex justify-between items-center md:w-[90%] w-[95%] mx-auto'>
        <div className='flex items-center justify-center'>
            <Slider />
            <img src='images/DavsHealth.png' alt='logo' />
        </div>

        <Search/>

        <div>
            <img src='images/badgs.png' alt='notification' />
        </div>
        
    </div>
  )
}
