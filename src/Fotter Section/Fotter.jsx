import React from 'react'

const Fotter = () => {
    return (
        <div className='max-w-6xl mx-auto mt-32 h-[410px]'>

            <div className='flex justify-between'>

                <div className='w-56'>
                    <h1 className='mb-5 font-medium text-3xl'>About</h1>
                    <p className='mb-6 text-sm'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea at sunt doloremque, recusandae dolore
                    </p>
                    <p className='text-orange-600 font-semibold text-2xl'>63 (540) 540 2560</p>
                </div>

                <div className="w-56 space-y-2">
                    <h1 className='mb-5 font-medium text-3xl'>Explore</h1>
                    <p className='text-sm'>About US</p>
                    <p className='text-sm'>Teams</p>
                    <p className='text-sm'>FAQ's</p>
                    <p className='text-sm'>Blog</p>
                    <p className='text-sm'>Contact</p>
                </div>

                <div className="w-56 space-y-2">
                    <h1 className='mb-5 font-medium text-3xl'>Contact Info</h1>
                    <p className='text-sm'>20/B Collarado Demnos Beach,New York</p>
                    <p className='text-sm'>63 (540) 540 2560</p>
                    <p className='text-sm'>vasaniyash964@gmail.com</p>
                </div>

                <div className="w-56 border p-5 bg-slate-200">
                    <h1 className="font-semibold mb-4 text-center text-xl">Opening Hour</h1>
                    <p>Monday–Friday</p>
                    <p className="text-sm text-gray-600">8:00 AM – 5:00 PM</p>
                    <p className="mt-2">Saturday</p>
                    <p className="text-sm text-gray-600">8:00 AM – 5:00 PM</p>
                    <p className="mt-2">Sunday</p>
                    <p className="text-sm text-gray-600">CLOESED</p>
                </div>

            </div>

            <hr className='mt-20 w-[80%] mx-auto' />
            <p className='text-center text-xs mt-10'>©2023-WordPress Theme by Code4rest</p>
        </div>
    )
}

export default Fotter
