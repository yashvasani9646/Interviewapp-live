import React from 'react'
import clock from "../Images/clock.svg"
import call from "../Images/call.svg"
import location from "../Images/locaation.svg"

const Navbar = () => {
    return (
        <div className="w-full bg-white border-b text-sm">
            <div
                className="
                max-w-6xl mx-auto px-4 py-3
                flex flex-col md:flex-row
                items-center md:justify-between
                gap-3
            "
            >
                {/* Top Text */}
                <p className="text-black font-semibold text-center md:text-left">
                    We Do Not Receive Extra Charges
                </p>

                {/* Info Section */}
                <div
                    className="
                    flex flex-col md:flex-row
                    items-center
                    gap-3 md:gap-6
                "
                >
                    <div className="flex items-center gap-2">
                        <img src={clock} alt="" className="w-3" />
                        <p className="text-black">Monday To Sunday</p>
                    </div>

                    <div
                        className="
                        flex items-center gap-2
                        md:border-x md:px-4
                    "
                    >
                        <img src={call} alt="" className="w-3" />
                        <p className="text-black">+1 558-88-558</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <img src={location} alt="" className="w-3" />
                        <p className="text-black">London</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
