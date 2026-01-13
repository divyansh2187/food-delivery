import React from 'react'
import './Header.css'

const Header = () => {
  return (
    
   <div className="header px-[5vw] flex py-[5vw] w-full h-[60vw] sm:h-[40vw] md:h-[35vw] my-5 rounded-3xl bg-cover bg-no-repeat bg-center">
        <div className='textcontent self-end text-white w-[100%] flex flex-col gap-2 items-start text-shadow-black '>
            <h1 className='text-[6vw] font-bold sm:text-[4vw] '>order your favourite food here</h1>
            <p className='text-white text-[3vw] w-[75%] leading-tight sm:text-[1.5vw]'>Choose from the diverse menu of our restaurant—where every dish is crafted to satisfy every craving, from comfort classics to  bold new flavors</p>
            <button className='px-4 py-2 rounded-3xl  bg-white text-orange-500 font-bold hover:scale-95 transition-all duration-100 ease-in' >view menu</button>
        </div>
    </div>

  )
}

export default Header