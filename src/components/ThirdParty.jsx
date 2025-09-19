import React from 'react'
import Limit from "../assets/Limit.png"
import Liquidity from "../assets/Liquidity.png"
import DCA from "../assets/DCA.png"

function ThirdParty() {
    return (
        <div className=' w-full min-h-screen ' >
            <div className=' w-full h-[30vh]  flex items-center justify-center flex-col ' >
                <div className='red-hat-display-medium text-[3.8vw] ' > Third Party Features </div>
                <div className='red-hat-display-small text-center w-[32vw] leading-[4vh] text-[1.5vw] tracking-wide ' >Choose the right plan to meet your SEO needs and start optimizing today.</div>
            </div>
            <div className=' w-full h-[60vh] grid grid-cols-3 gap-[8vh] mt-[10vh] ' >
                <AnimatedGradientCard name="Play Games" img={Limit} className="w-[25vw] h-[35vh] mt-[-5vh] " />
                <AnimatedGradientCard name="Liquidity Module" img={Liquidity} className="w-[25vw] h-[35vh] mt-[-5vh]  " />
                <AnimatedGradientCard name="DCA Module" img={DCA} className="w-[22vw] h-[40vh]  " />
            </div>
        </div>
    )
}

const AnimatedGradientCard = ({ name, img, className }) => {
    return (
        <div className="relative font-inter antialiased ">
            <section className="flex items-center justify-center">
                <div className="w-[25vw] h-[55vh] flex items-center justify-evenly absolute inset-0 z-0 !bg-[radial-gradient(125%_125%_at_50%_10%,_#000000_30%,_#0d1a36_100%)] flex-col hover:shadow-[0_0_40px_#0d1a36] duration-300 animate-border ">
                    <div className="red-hat-display tracking-wider w-[25vw] text-center leading-[5vh] text-white text-[2.3vw] h-[5vh] "> {name} </div>
                    <div className=' w-[30vw] h-[40vh] flex items-center justify-center ' >
                        <img className={className} src={img} alt="" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ThirdParty