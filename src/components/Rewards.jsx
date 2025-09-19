import React from 'react'
import Games from "../assets/Games.png"
import Quiz from "../assets/Quiz.png"
import Mint from "../assets/Mint.png"
import NFT from "../assets/NFT.png"
import Leaderboard from "../assets/Leader.png"
import Calculator from "../assets/Calculator.png"

function Rewards() {
    return (
        <div className=' w-full min-h-screen ' >
            <div className=' w-full h-[30vh]  flex items-center justify-center flex-col ' >
                <div className='red-hat-display-medium text-[3.8vw] tracking-wider ' > Rewards Dashoard </div>
                <div className='red-hat-display-small text-center w-[32vw] leading-[4vh] text-[1.5vw] tracking-wide ' >Hear firsthand how our solutions have boosted online success for users like you.</div>
            </div>
            <div className=' w-full min-h-screen grid grid-cols-2 mt-[5vh] gap-[8vh] ' >
                <AnimatedGradientCard name="Play Games" img={Games} className="w-[20vw] h-[40vh]  " />
                <AnimatedGradientCard name="Play Quiz" img={Quiz} className="w-[20vw] h-[40vh]  " />
                <AnimatedGradientCard name="Mint & Stake" img={Mint} className="w-[30vw] h-[40vh] mt-[5vh] " />
                <AnimatedGradientCard name=" NFT Marketplace " img={NFT} className="w-[20vw] h-[35vh] mt-[8vh] " />
                <AnimatedGradientCard name="Leaderboard" img={Leaderboard} className="w-[30vw] h-[40vh] mt-[5vh] " />
                <AnimatedGradientCard name="Rewards Calculator" img={Calculator} className="w-[20vw] h-[35vh]  " />
            </div>
        </div>
    )
}

const AnimatedGradientCard = ({ name, img, className }) => {
    return (
        <div className="relative font-inter antialiased ">
            <section className="flex items-center justify-center">
                <div className="w-[35vw] h-[52vh] flex items-center justify-evenly absolute inset-0 z-0 !bg-[radial-gradient(125%_125%_at_50%_10%,_#000000_40%,_#0d1a36_100%)] flex-col hover:shadow-[0_0_40px_#0d1a36] duration-300 animate-border ">
                    <div className="red-hat-display tracking-wider w-[25vw] text-center leading-[5vh] text-white text-[2.3vw] h-[5vh] "> {name} </div>
                    <div className=' w-[30vw] h-[40vh] flex items-center justify-center ' >
                        <img className={className} src={img} alt="" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Rewards