import React from 'react'
import Manta from '../assets/Manta.svg'
import MNI from '../assets/MNI.svg'
import Movement from '../assets/movement.svg'
import Taiko from '../assets/Taiko.svg'
import Triangle from '../assets/Triangle.svg'
import ZetaChain from '../assets/ZetaChain.svg'

function Companies() {
  return (
    <div className=' w-full h-[20vh] flex flex-col items-center justify-center gap-[6vh] ' >
        <div className=' red-hat-display text-[1.5vw] ' >Supported by many companies <span className=' text-[#FE770D] ' >around the globe</span></div>
        <div className=' flex items-center gap-[4vw] ' > 
            <img className=' w-[10vw] '  src={Manta} alt="" /> 
            <img className=' w-[10vw] ' src={MNI} alt="" />
            <img className=' w-[10vw] ' src={Movement} alt="" />
            <img className=' w-[10vw] ' src={Taiko} alt="" />
            <img className=' w-[10vw] ' src={Triangle} alt="" />
            <img className=' w-[10vw] ' src={ZetaChain} alt="" />
        </div>
    </div>
  )
}

export default Companies