import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import Facebook from "../assets/Facebook.png"
import YouTube from "../assets/YouTube.png"
import Twitter from "../assets/Twitter.svg"
import Linked from "../assets/LinkedIn.png"
import Logo from '../assets/Logo.png'

function Footer() {
  return (
    <div className=' w-[84vw] h-[75vh] flex flex-col items-center ' >
        <div className=' w-[78vw] h-[30vh] bg-white rounded-2xl flex items-center justify-around ' >
            <div className=' w-[30vw] h-full  flex flex-col items-center justify-center ' >
                <div className='red-hat-display-medium  text-black text-[1.8vw] ' >Subscribe to our newsletter.</div>
                <div className='red-hat-display-medium w-[22vw] text-gray-500 text-[1.1vw] ' >Lorem ipsum dolor sit amet consectetur id adipiscing elit at pharetra nec sed erat.</div>
            </div>
            <div className=' w-[35vw] flex items-center justify-center gap-[2vh] ' >
              <Input className={" w-[20vw] h-[6vh] rounded-l-3xl rounded-r-3xl border-2 border-black "} type="email" placeholder="Email" />
              <Button className=" w-[10vw] h-[6vh] rounded-l-3xl rounded-r-3xl bg-black text-white duration-300 hover:border-white hover:border-[1px] hover:bg-black hover:text-white " > Join Waitlist </Button>
            </div>
        </div>
        <div className=' w-[78vw] h-[20vh] flex items-center justify-around ' >
            <div className=' w-[60vw] h-[20vh] flex flex-col justify-center gap-[2vh] ' >
                <div className='red-hat-display-hero text-[1.7vw] w-[10vw] ' >Main Page </div>
                <div className='red-hat-display-medium w-[20vw] text-[1.3vw] flex gap-[2vw] ' >
                    <div>Home</div>
                    <div>About</div>
                    <div>Blog</div>
                    <div>Contact</div>
                </div>
            </div>
            <div className=' w-[20vw] h-[20vh] flex flex-col items-center justify-center ' >
                <div className=' w-[10vw] h-[5vh]  text-center ' >Follow Us</div>
                <div className=' w-[20vw] h-[3vh] flex items-center justify-center gap-[1vw] ' >
                    <img src={YouTube} alt="" />
                    <img src={Twitter} alt="" />
                    <img src={Linked} alt="" />
                    <img src={Facebook} alt="" />
                </div>
            </div>
        </div>
         <div className=' w-[84vw] h-[15vh] pl-[4vw] pr-[4vw] flex items-center justify-between bg-[#1E1E1E] ' >
            <div className=' w-[8vw] ' >
                <img src={Logo} alt="" />
            </div>
            <div className=' text-lg font-bold ' > Copyright © Blazpaylabs </div>
        </div>
    </div>
  )
}

export default Footer