import React from 'react'
import test1 from "../Images/01.jpg"
import test2 from "../Images/02.jpg"
import test3 from "../Images/04.jpg"



const Testinomal2 = () => {
    return (
        <div className='max-w-6xl mx-auto px-4 h-[500px] '>
            <div className="text-center mt-20">
                <p className="text-sm text-black">Testimonial</p>
                <h1 className="mt-5 text-5xl font-bold leading-tight">
                    Our Client Say's
                </h1>

            </div>

            <div className='flex mt-12 gap-4  justify-center'>

                <div className='w-[325px] h-[355px] text-sm/7 border-2 border-gray-300  relative'>
                    <img
                        src={test1}
                        alt=""
                        className="w-[322px] h-[220px] object-cover "
                    />
                    <div className='border border-orange-500 w-[94px] text-center bg-orange-500 text-white font-semibold p-1 rounded-3xl  absolute top-[10px] left-[24px] '>
                        08 Nov
                    </div>
                    <div className='px-5 mt-3 '>
                        <p className='font-normal'>Admin | 0 Comments</p>
                        <h1 className='font-semibold text-xl'>It iS a long establis.....</h1>
                        <p className='font-normal'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo totam officia....
                        </p></div>

                </div>

                <div className='w-[325px] h-[355px] text-sm/7 border-2 border-grey-500 relative'>
                    <img
                        src={test2}
                        alt=""
                        className="w-[322px] h-[220px] object-cover rounded-lg"
                    />

                    <div className='border border-orange-500 w-[94px] text-center bg-orange-500 text-white font-semibold p-1 rounded-3xl  absolute top-[10px] left-[24px] '>
                        08 Nov
                    </div>

                    <div className='px-5 mt-3 '>
                        <p className='font-normal'>Admin | 0 Comments</p>
                        <h1 className='font-semibold text-xl'>It iS a long establis.....</h1>
                        <p className='font-normal'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo totam officia....
                        </p>
                    </div>

                </div>

                <div className='w-[325px] h-[355px] text-sm/7 border-2 border-gray-300 relative'>
                    <img
                        src={test3}
                        alt=""
                        className="w-[320px] h-[220px] object-cover rounded-lg"
                    />
                    <div className='border border-orange-500 w-[94px] text-center bg-orange-500 text-white font-semibold p-1 rounded-3xl  absolute top-[10px] left-[24px] '>
                        08 Nov
                    </div>

                    <div className='px-5 mt-3 '>
                        <p className='font-normal'>Admin | 0 Comments</p>
                        <h1 className='font-semibold text-xl'>It iS a long establis.....</h1>
                        <p className='font-normal'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo totam officia....
                        </p>
                    </div>
                </div>




            </div>
        </div>
    )
}

export default Testinomal2
