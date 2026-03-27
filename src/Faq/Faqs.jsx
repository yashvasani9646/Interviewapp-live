import React from 'react'
import Faq1 from "../Images/faq-1.jpg"
import Faq2 from "../Images/faq-2.jpg"


const Faqs = () => {
    return (
        <div className="pt-20 mx-auto font-sans bg-slate-100 h-[900px]  ">

            <div className="text-center">
                <p className="text-sm text-black">FAQ's</p>
                <h1 className="mt-5 text-5xl font-bold leading-tight">
                    Why Choose Our <br /> Services
                </h1>
            </div>

            <div className='flex mt-24 gap-12 justify-center  max-w-6xl '>
                <div className='w-[512px]' >
                    <h1 className="bg-white p-4 rounded-md  mb-6 font-semibold  text-2xl"> Where Does It Come From?</h1>

                    <div className="bg-white p-4 rounded-md  mb-6 ">
                        <h1 className='font-semibold text-2xl'>  Where Can I get some?   </h1>

                     
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis autem ipsa, et nam quisquam molestias! </p>
                    </div>



                    <h1 className="bg-white p-4 rounded-md  mb-6 font-semibold text-2xl  ">
                        What is Lorem Ipsum</h1>
                    <h1 className="bg-white p-4 rounded-md  mb-6 font-semibold text-2xl ">
                        Why do we use it?</h1>
                </div>

                <div className='relative'>
                    <div className='absolute -bottom-[52px]  w-[290px]'  > <img src={Faq1} alt='' className='h-[450px]' />  </div>
                    <div className='absolute -bottom-[54px] -right-[448px] w-[240px]' ><img src={Faq2} alt='' />     </div>

                </div>


            </div>

        </div>




    )
}

export default Faqs
