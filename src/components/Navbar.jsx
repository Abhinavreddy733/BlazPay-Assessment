import React from 'react'
import Logo from '../assets/Logo.png'

function Navbar() {
  return (
    <div className=' w-full h-[20vh] font-bold flex items-center justify-around bg-transparent ' >
        <div className=' w-[8vw] h-[5vh] ' >
            <img src={Logo} alt="" />
        </div>
        <div className='red-hat-display w-[25vw] h-[7vh] text-[1.3vw] flex items-center justify-evenly border-[1px] border-[#FF3503] rounded-l-4xl rounded-r-4xl ' >
            <div>Home</div>
            <div>About</div>
            <div>Blog</div>
        </div>
        <div className='bebas-neue-regular text-[1.4vw] shadow-[2px_1px_4px_0px_#FF3503] tracking-wide w-[13vw] h-[5vh] bg-[#191919] p-[1.8vw]  flex items-center justify-center rounded-l-3xl rounded-r-3xl ' >
            <button>Connect Wallet</button>
        </div>
    </div>
  )
}

export default Navbar