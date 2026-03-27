import React from 'react'
import { HiBanknotes } from "react-icons/hi2";

const Aboutus = () => {
    return (
        <div className="relative">

            <div className="
                flex flex-col md:flex-row
                items-center justify-center
                gap-4
                md:relative md:bottom-14
                px-4
            ">

                {/* Box 1 */}
                <div className="
                    bg-orange-600
                    w-full md:w-96
                    h-24 md:h-28
                    flex items-center justify-center
                    gap-3
                ">
                    <HiBanknotes className="text-white text-5xl md:text-7xl" />
                    <span className="font-bold text-white text-center md:text-left">
                        Residential Repair Service
                    </span>
                </div>

                {/* Box 2 */}
                <div className="
                    bg-blue-950
                    w-full md:w-96
                    h-24 md:h-28
                    flex items-center justify-center
                    gap-3
                ">
                    <HiBanknotes className="text-white text-5xl md:text-7xl" />
                    <span className="font-bold text-white text-center md:text-left">
                        Commercial Repair Service
                    </span>
                </div>

            </div>
        </div>
    )
}

export default Aboutus
