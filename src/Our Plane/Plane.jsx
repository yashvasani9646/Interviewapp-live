import React from 'react'

const Plane = () => {
    return (
        <div className='mt-[140px] bg-slate-100 pt-8  h-[730px]'>
            <div className="text-center mt-20">
                <p className="text-sm text-black">Our Plane</p>
                <h1 className="mt-5 text-5xl font-bold leading-tight">
                    Pricing Plane
                </h1>
            </div>


            <div className='flex gap-6 justify-center mt-[40px] text-center'>
                <div className='h-[400px] w-[310px]  bg-white p-4 rounded-sm border-2 border-gray-100 pt-8'>
                    <p className='font-semibold  text-2xl'>Small Plan</p><br />
                    <h1 className='font-bold text-5xl text-orange-500'>$40</h1>
                    <p className='text-sm/8 '> /Monthely<br />Full Access to the Library<br />Complete Documentation<br />24/7 Free Support<br />Cloud Storage Backup</p>
                    <button className='px-6 py-2 rounded-full font-medium  bg-blue-950 w-36 h-12 text-white hover:bg-neutral-500 hover:text-black mt-5'>
                        Click Me
                    </button>
                </div>


                <div className=' relative h-[400px] w-[310px] bg-white p-4 rounded-sm border-2 border-gray-100  pt-8'>


                    <div className="absolute top-0 right-0 w-48 h-20 overflow-hidden">
                        <div className="absolute top-6 right-[-32px] w-32 bg-slate-800 text-white  rotate-45 font-bold">
                            Popular
                        </div>
                    </div>

                    <p className='font-semibold  text-2xl'>Standard Plan</p><br />
                    <h1 className='font-bold text-5xl text-orange-500'>$60</h1>
                    <p className='text-sm/8'>/Monthely<br />Full Access to the Library<br />Complete Documentation<br />24/7 Free Support<br />Cloud Storage Backup</p>

                    <button className="px-6 py-2 bg-orange-500 font-medium  text-white w-36 h-12 rounded-full hover:bg-orange-600 transition mt-5">
                        Click Me
                    </button>
                </div>



                <div className='h-[400px]   w-[310px] bg-white p-4 rounded-sm border-2 border-gray-100  pt-8'>
                    <p className='font-semibold  text-2xl'>Premium Plan</p><br />
                    <h1 className='font-bold text-5xl text-orange-500'>$70</h1>
                    <p className='text-sm/8'>/Monthely<br />Full Access to the Library<br />Complete Documentation<br />24/7 Free Support<br />Cloud Storage Backup</p>
                    <button className='px-6 py-2 rounded-full font-medium  bg-blue-950 w-36 h-12 text-white hover:bg-neutral-500 hover:text-black mt-5'>
                        Click Me
                    </button>

                </div>

            </div>


        </div>
    )
}

export default Plane

