import React from 'react'
import Swap from "../assets/Swap.png"
import Bridge from "../assets/Bridge3.png"
import NftBuy from "../assets/NFT-Buy.png"
import Phone from "../assets/Phone2.png"
import Receive from "../assets/Receive.png"
import Flat from "../assets/Flat.png"

function Features() {
    return (
        <div className='w-full min-h-screen flex flex-col items-center justify-center pt-[10vh] ' >
            <div className='red-hat-display-hero text-[4vw]  ' > Blaz Ai features </div>
            <div className=' w-full h-full grid grid-cols-3 mt-[10vh] gap-[5vh] ' >
                <AnimatedGradientCard name="Swap AI" img={Swap} className="w-[7vw] h-[12vh]  " />
                <AnimatedGradientCard name="Swap AI" img={Bridge} className="w-[18vw] h-[38vh] object-fill" />
                <AnimatedGradientCard name="Buy / Sell NFT" img={NftBuy} className="w-[18vw] h-[36vh] object-fill  " />
                <AnimatedGradientCard name="Track Portfolio" img={Phone} className="w-[9vw] h-[35vh] object-fill  " />
                <AnimatedGradientCard name="Send / Receive Crypto" img={Receive} className="w-[12vw] h-[25vh] object-fill " />
                <AnimatedGradientCard name="Fiat on/off Ramp" img={Flat} className="w-[20vw] h-[45vh] relative object-fill  " />
            </div>
        </div>
    )
}

const AnimatedGradientCard = ({ name, img , className }) => {
    return (
        <div className="relative font-inter antialiased ">
            <section className="flex justify-center">
                <div className="w-[25vw] h-[55vh] flex items-center justify-evenly absolute inset-0 z-0 !bg-[radial-gradient(125%_125%_at_50%_10%,_#000000_40%,_#0d1a36_100%)] flex-col hover:shadow-[0_0_40px_#0d1a36] duration-300 animate-border ">
                    <div className="red-hat-display tracking-wider w-[20vw] text-center leading-[5vh] text-white text-[2.3vw] h-[5vh] "> {name} </div>
                    <div className=' w-[25vw] h-[40vh] flex items-center justify-center ' >
                        <img className={className} src={img} alt="" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Features