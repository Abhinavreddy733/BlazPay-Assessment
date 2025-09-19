import React from 'react'
import Blaze from "../assets/Blaze2.png"



function BlazAI() {
    return (
        <div className=' w-full h-screen ' >
            <div className=' w-full h-[30vh]  flex items-center justify-center flex-col mt-[8vh] ' >
                <div className='red-hat-display-medium text-[3.8vw] tracking-wider ' > Introducing Blaz AI </div>
                <div className='red-hat-display-small text-center w-[32vw] leading-[4vh] text-[1.5vw] tracking-wide ' >Hear firsthand how our solutions have boosted online success for users like you.</div>
            </div>
            <div className="w-full h-[70vh] flex items-center justify-center">
                <div className="w-[80vw] h-[48vh] flex items-center justify-evenly relative">
                    {/* Gradient top border */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#484848] to-transparent"></div>

                    {/* Gradient bottom border */}
                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#484848] to-transparent"></div>

                    {/* Left fade border */}
                    <div className="absolute top-[-12vh] left-25 w-[1px] h-[70vh] bg-gradient-to-b from-transparent via-[#484848] to-transparent"></div>

                    {/* Right fade border */}
                    <div className="absolute top-[-12vh] right-170 w-[1px] h-[70vh] bg-gradient-to-b from-transparent via-[#484848] to-transparent"></div>

                    {/* Content */}
                    <div className="w-[20vw] h-[70vh] flex items-center justify-center">
                        <img
                            className="w-[15vw] rounded-[4vw] shadow-[9px_4px_131px_27px_#FE770D80]"
                            src={Blaze}
                            alt=""
                        />
                    </div>

                    <div className="w-[35vw] flex flex-col gap-[2vh]">
                        <div className="text-[2.2vw] tracking-wide font-bold">
                            ”This product has completely transformed how I manage my projects and deadlines”
                        </div>
                        <div>
                            <div className="font-bold">Talia Taylor</div>
                            <div>Digital Marketing Director @ Quantum</div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default BlazAI