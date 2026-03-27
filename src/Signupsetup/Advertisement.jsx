import React from 'react'
import news from "../Images/news.png"

const Advertisement = () => {
  return (
    <div className="mt-64">
      <div className="bg-blue-950 w-full h-[380px] flex items-center justify-center">
        <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-center gap-36 px-6">

          <div className="flex justify-center">
            <img
              src={news}
              alt=""
              className="h-[492px] object-contain relative left-10 -top-14"
            />
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-white font-bold text-4xl">
              Sign Up Newsletter
            </h1>

            <p className="text-white mt-6 max-w-xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Ex magnam a cumque tempora nulla, corporis quas laudantium nemo
              quaerat enim veritatis placeat est odit molestiae praesentium.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <div className="bg-white w-[320px] h-10 rounded-2xl flex items-center px-4">
                <p className="text-white">...</p>
              </div>

              <button className="h-10 px-6 bg-orange-500 text-white rounded-2xl hover:bg-orange-600 transition font-medium">
                Get Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Advertisement
