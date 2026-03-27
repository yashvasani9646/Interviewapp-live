import React, { useState } from 'react'
import Logo from "../Images/logo.svg"
import { HiOutlineMenu, HiX } from "react-icons/hi"

const Navbar = () => {
    const [open, setOpen] = useState(false)

    return (
        <nav className="bg-white border-b">
            <div className="max-w-6xl mx-auto px-4">
                
                {/* Top Bar */}
                <div className="flex items-center justify-between h-20">
                    
                    {/* Logo */}
                    <img src={Logo} alt="" className="h-12" />

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex gap-8 cursor-pointer">
                        <li className="font-medium hover:text-red-500">Home</li>
                        <li className="font-medium hover:text-red-500">Pages</li>
                        <li className="font-medium hover:text-red-500">About</li>
                        <li className="font-medium hover:text-red-500">Blog</li>
                        <li className="font-medium hover:text-red-500">Contact</li>
                    </ul>

                    {/* Desktop Button */}
                    <button className="hidden md:block rounded-full font-medium bg-blue-950 w-36 h-12 text-white hover:bg-neutral-500 hover:text-black">
                        Get A Quote
                    </button>

                    {/* Mobile Menu Button */}
                    <button 
                        className="md:hidden text-2xl"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <HiX /> : <HiOutlineMenu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {open && (
                    <div className="md:hidden pb-4">
                        <ul className="flex flex-col gap-4 text-center">
                            <li className="font-medium hover:text-red-500">Home</li>
                            <li className="font-medium hover:text-red-500">Pages</li>
                            <li className="font-medium hover:text-red-500">About</li>
                            <li className="font-medium hover:text-red-500">Blog</li>
                            <li className="font-medium hover:text-red-500">Contact</li>
                        </ul>

                        <button className="mt-4 w-full rounded-full font-medium bg-blue-950 h-12 text-white hover:bg-neutral-500 hover:text-black">
                            Get A Quote
                        </button>
                    </div>
                )}

            </div>
        </nav>
    )
}

export default Navbar
