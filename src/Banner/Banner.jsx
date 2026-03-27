import React from 'react'
import banner from "../Images/parr.jpg"

const Banner = () => {
  return (
    <div className='mt-20'>
      <div
        className="h-[480px] w-[100%] bg-cover bg-center relative"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <h1 className="text-white text-6xl font-semibold leading-tight">
            Best Air Cooling <br /> Services
          </h1>

          <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition font-semibold">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  )
}

export default Banner
