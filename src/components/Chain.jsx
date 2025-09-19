import React from 'react'
import Abstract from "../assets/Abstract.svg"
import ABI from "../assets/Abstract-Side.png"
import TRK from "../assets/Track-Side.png"
import Track from "../assets/Track.png"


function Chain() {
    return (
        <div className="w-full min-h-screen">
            <div className="w-full h-[20vh] flex items-center justify-center ">
                <div className="w-[35vw] text-center text-[2vw] leading-[5vh]">
                    Harness the power of AI, making search engine optimization intuitive and effective for all skill levels.
                </div>
            </div>

            <div className="w-full h-full grid grid-cols-[25vw_55vw] mt-[10vh] gap-[5vh] justify-center">
                <GradientCard name="Chain Abstraction" img={Abstract} className="w-[25vw] h-[35vh]" />
                <GradientCardBig name="Chain Abstraction" img={ABI} className="w-[55vw] h-[35vh]" />
                <GradientCardBig name="Chain Abstraction" img={Track} className="w-[55vw] h-[35vh]" />
                <GradientCard name="Chain Abstraction" img={ABI} className="w-[25vw] h-[35vh]" />
            </div>
        </div>
    )
}

const GradientCard = ({ name, img, className }) => {
    return (
        <div className="relative font-inter antialiased">
            <div className="w-full h-[55vh] flex items-center justify-evenly !bg-[radial-gradient(125%_125%_at_50%_10%,_#000000_40%,_#0d1a36_100%)] flex-col rounded-2xl">
                <div className="red-hat-display tracking-wider text-center leading-[5vh] text-white text-[2.3vw] h-[5vh]">
                    {name}
                </div>
                <div className="w-full h-[40vh] flex items-center justify-center">
                    <img className={className} src={img} alt="" />
                </div>
            </div>
        </div>
    )
}

const GradientCardBig = ({ name, img, className }) => {
    return (
        <div className="relative font-inter antialiased">
            <div className="w-full h-[55vh] flex items-center justify-evenly !bg-[radial-gradient(125%_125%_at_50%_10%,_#000000_40%,_#0d1a36_100%)] flex-col rounded-2xl">
                <div className="red-hat-display tracking-wider text-center leading-[5vh] text-white text-[2.3vw] h-[5vh]">
                    {name}
                </div>
                <div className="w-full h-[40vh] flex items-center justify-center">
                    {/* <img className={className} src={img} alt="" /> */}
                </div>
            </div>
        </div>
    )
}

export default Chain
