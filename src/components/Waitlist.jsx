import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'

function Waitlist() {
  return (
    <div className="w-full h-screen flex items-center justify-center  ">
      <div className="h-[70vh] w-[70vw] flex flex-col items-center justify-center bg-black relative overflow-hidden border-[1px] rounded-2xl border-[#222222] ">
        {/* Grid lines */}
        <div
          className="absolute inset-0 z-0 
            bg-[linear-gradient(to_right,rgba(75,85,99,0.4)_1px,transparent_1px),linear-gradient(to_bottom,rgba(75,85,99,0.4)_1px,transparent_1px)] 
            [background-size:80px_80px]
            mask-image-[linear-gradient(to_bottom,rgba(255,255,255,1),rgba(255,255,255,0))] 
            [-webkit-mask-image:linear-gradient(to_bottom,rgba(255,255,255,1),rgba(255,255,255,0))]"
        />

        {/* Radial gradient overlay */}
        <div
          className=" absolute inset-0 z-10 
            bg-[radial-gradient(ellipse_80%_75%_at_50%_10%,rgba(20,66,120,0.5),transparent_70%)]"
        />
        <div className='relative z-20 bg-rd-400 w-full h-full flex flex-col items-center justify-center ' >
            <div className='red-hat-display leading-[10vh] w-[30vw] bg-ble-400 text-center text-[5vw] ' >
                Join Blaz Ai Today
            </div>
            <div className=' w-[30vw] mt-[5vh] flex gap-[5vh] ' >
              <Input className={" w-[20vw] h-[6vh] "} type="email" placeholder="Email" />
              <Button className=" w-[10vw] h-[6vh] bg-white text-black duration-300 hover:border-white hover:border-[1px] hover:bg-black hover:text-white " > Join Waitlist </Button>
            </div>
            <div className='red-hat-display-small text-[1.2vw] mt-[3vh] text-gray-400 ' >No credit card required - 7-days free trial</div>
        </div>
      </div>
    </div>
  )
}

export default Waitlist
