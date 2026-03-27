import React from 'react'
import Acpress from "../Images/ab-01.png"
import Acclient from "../Images/ab-02.jpg"

const Aboutusbanner = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 py-16 lg:py-20">

            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-36">

                {/* Images */}
                <div className="relative w-full lg:w-1/2 flex justify-center">

                    <img
                        src={Acpress}
                        alt=""
                        className="w-full max-w-sm lg:max-w-[420px] rounded-md"
                    />

                    <img
                        src={Acclient}
                        alt=""
                        className="
                            hidden lg:block
                            w-[320px]
                            rounded-md
                            absolute
                            -bottom-14
                            -right-16
                            shadow-lg
                        "
                    />
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 text-center lg:text-left">

                    <p className="text-sm text-black mb-2 font-mono">
                        About Us
                    </p>

                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        We Are Most Popular Repair Company
                    </h1>

                    <p className="text-black mb-4">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Excepturi nesciunt deserunt perspiciatis rerum itaque nemo 
                        odit corporis, reprehenderit vero exercitationem!
                    </p>
 
                    <div className="bg-gray-100 p-4 rounded-md mb-6 font-semibold">
                        "Contrary to popular belief, Lorem Ipsum is not simply random text."
                    </div>

                    <button className="bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition">
                        Read More
                    </button>

                </div>
            </div>
        </div>
    )
}

export default Aboutusbanner
