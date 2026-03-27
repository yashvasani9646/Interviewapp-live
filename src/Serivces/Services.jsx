import React from 'react'
import Heatingfan from "../Images/what  we do image.jpg"
import teams from "../Images/02.jpg"
import men from "../Images/03.jpg"

const Services = () => {
    return (
        <div className="mt-40 max-w-6xl mx-auto font-sans">

            <div className="text-center">
                <p className="text-sm text-black">What We Do</p>
                <h1 className="mt-5 text-4xl font-bold leading-tight">
                    Air Conditioning <br /> Services
                </h1>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">

                <div className="max-w-sm w-full bg-white p-6 rounded-xl shadow-sm">
                    <img
                        src={Heatingfan}
                        alt=""
                        className="h-80 object-contain mx-auto"
                    />
                    <h2 className="mt-4 text-lg font-semibold">
                        Heating & Water
                    </h2>
                    <p className="mt-2 text-sm text-black">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>

                <div className="max-w-sm w-full p-6">
                    <img
                        src={teams}
                        alt=""
                        className="h-80 object-contain mx-auto"
                    />
                    <h2 className="mt-4 text-lg font-semibold">
                        Heating & Water
                    </h2>
                    <p className="mt-2 text-sm text-black">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>

                <div className="max-w-sm w-full p-6">
                    <img
                        src={men}
                        alt=""
                        className="h-80 object-contain mx-auto"
                    />
                    <h2 className="mt-4 text-lg font-semibold">
                        Heating & Water
                    </h2>
                    <p className="mt-2 text-sm text-black">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>

            </div>

        </div>
    )
}

export default Services
