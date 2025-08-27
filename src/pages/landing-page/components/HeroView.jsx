import React from 'react'
import heroImage from '../../../assets/images/Group 1.png'

export const HeroView = () => {
  return (
	<div className='flex flex-col-reverse mx-4 my-8 hero-section lg:mx-24 md:flex-row lg:flex-row'>
	  <div className='flex flex-col gap-4 text-center md:text-start md:w-1/2 lg:gap-7 md:items-start md:justify-center'>
		<p className=''>Welcome to DavsHealth</p>
		<p className='text-[#10217D] text-3xl md:text-2xl lg:text-4xl leading-[44px] capitalize font-bold'>where you can easily book doctors, hospitals, and find the nearest pharmacy!</p>
		<p>Our platform allows you to search for doctors and hospitals based on specialty, location, and availability.</p>
		<button className='px-8 py-2 border border-[#1BA9B5] rounded-xl text-white bg-[#1BA9B5] self-center md:self-start'>Get Started</button>
	  </div>
	  <div className='w-full md:w-1/2'>
		<img src={heroImage} alt="" width={'700'} height={'700'}/>
	  </div>
	</div>
  )
}


