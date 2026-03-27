import React from 'react'
import quote from "../Images/quote.png"

const Testinomal = () => {
    return (
        <div className='max-w-6xl mx-auto px-4'>
            <div className="text-center mt-20">
                <p className="text-sm text-black">Testimonial</p>
                <h1 className="mt-5 text-5xl font-bold leading-tight">
                    Our Client Say's
                </h1>
            </div>

            <div className='flex gap-6 mt-20'>

                <div className='w-[990px]  bg-transparent p-4 rounded-sm border-2 border-gray-100 '>
                    <img src={quote} alt='' />
                    <p className='pl-3 text-sm  text-black'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse recusandae aperiam minima dolorum sapiente illum provident molestiae et nihil quisquam, rerum ullam deleniti ea harum veniam! Explicabo quod quaerat voluptas.</p>

                    <h1 className='mt-9 font-semibold text-xl pl-8'>Malik Sello</h1>
                    <p className=' font-normal pl-8 text-black'>Owner</p>
                </div>

                <div className='w-[990px]  bg-transparent p-4 rounded-sm border-2 border-gray-100 '>
                    <img src={quote} alt='' />
                    <p className='pl-3 text-sm  text-black'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium aspernatur eius quia!</p>
                    <h1 className='mt-9 font-semibold text-xl pl-8' >Parkl Deno</h1>
                    <p className=' font-normal pl-8 text-black'>Owner</p>
                </div>

                <div className='w-[990px]  bg-transparent p-4 rounded-sm border-2 border-gray-100'>

                    <img src={quote} alt='' />
                    <p className='pl-3 text-sm  text-black'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse recusandae aperiam minima dolorum sapiente illum provident molestiae et nihil quisquam, rerum ullam deleniti ea harum veniam! Explicabo quod quaerat voluptas</p>
                    <h1 className='mt-9 font-semibold text-xl pl-8' >
                        Avenu Mark</h1>
                    <p className=' font-normal pl-8 text-black'>Owner</p>
                </div>


            </div>


        </div>
    )
}

export default Testinomal
