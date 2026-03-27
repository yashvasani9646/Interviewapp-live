import React from 'react'

const Rule = () => {
    return (
        <div className='p-20 '>
            <div className='max-w-6xl mx-auto px-4 grid grid-cols-2  '>

                <div lassName="pb-10 border-b border-gray-300">
                    <h2 className='font-bold text-5xl'>Warranty Repair <br /> and Serivice For <br />5 Year</h2>
                    <p className='text-sm  mt-2'>
                        Duis nunc sodales conubia ad laoreet aliquet nostra.<br />
                        Eleifend lacinia praesent hendrerit quisque penatibus erat.<br />
                        At pulvinar integer semper ridiculus
                    </p>
                </div>

                <div className='grid grid-cols-2'>
                    <div className="pr-10 pb-10 border-r border-b border-gray-200">
                        <h3 className="text-4xl font-bold text-orange-500">190</h3>
                        <p className="text-sm text-gray-600">Private Houses</p>
                    </div>

                    <div className="pl-10 pb-10 border-b border-gray-200">
                        <h3 className="text-4xl font-bold text-orange-500">421</h3>
                        <p className="text-sm text-gray-600">Air Conditioners</p>
                    </div>



                    <div className="pr-10 pt-10 border-r border-gray-200">
                        <h3 className="text-4xl font-bold text-orange-500">250</h3>
                        <p className="text-sm text-gray-600">Heating Systems</p>
                    </div>

                    <div className="pl-10 pt-10">
                        <h3 className="text-4xl font-bold text-orange-500">20</h3>
                        <p className="text-sm text-gray-600">Ventilation Systems</p>
                    </div>


                </div>

            </div>
            <hr className='mt-20 w-[80%]  mx-auto' />

        </div>

    )
}

export default Rule
