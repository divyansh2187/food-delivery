import React, { useState } from 'react'
import { assets } from '../frontend_assets/assets'

const Nav = () => {
  const [menu, setmenu] = useState("home")
  return (
    <div className=' flex  py-2 h-20 px-0 justify-between items-center text-[15px] '>
      <img src={assets.logo}  className="w-20  sm:w-37.5"  alt="logo" />

      <ul className='hidden items-center gap-5 md:flex  text-gray-600 cursor-pointer'>
      <li onClick={()=>{setmenu("home")}} className={menu==="home"?"active":""}>home</li>
      <li onClick={()=>{setmenu("menu")}} className={menu==="menu"?"active":""}>menu</li>
      <li onClick={()=>{setmenu("mobile-app")}} className={menu==="mobile-app"?"active":""}>mobile-app</li>
      <li onClick={()=>{setmenu("contact us")}} className={menu==="contact us"?"active":""}>contact Us</li>
      </ul>

      <div  className='flex gap-4'>
       <div className="relative flex items-center" >
       <img src={assets.basket_icon} className="scale-75" alt="cart" />
      <div className="absolute top-0 right-0 h-2 w-2 bg-[tomato] rounded-full"></div>
</div>

        <button className='py-2  hover:bg-orange-600 hover:text-white hover:border-[tomato]  transition-all duration-500 px-6 rounded-3xl border border-[#0000006b]'>sign in</button>
      </div>
    </div>
  )
}

export default Nav
