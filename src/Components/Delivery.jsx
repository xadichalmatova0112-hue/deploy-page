import React from 'react'
import { Link } from 'react-router-dom'
import { IoFlash } from "react-icons/io5"
import { FaPlay } from "react-icons/fa"
import PizzaImg from "../assets/pizza.png"

const Delivery = () => {
    return (
        <div className='container max-w-[100%] w-[90%] mx-auto py-12 text-white'>
            <div className="flex items-center justify-between gap-10 mt-20">
                
                <div className="w-1/2">
                    <h1 className="text-[65px] font-extrabold leading-[1.1]">
                        The Fastest <br />
                        <span className="inline-flex items-center gap-3">
                            Pizza <IoFlash className="text-[#FF6432]" /> Delivery
                        </span>
                    </h1>

                    <p className="text-[#A3A3A3] text-[18px] mt-6 max-w-[430px] leading-relaxed">
                        We will deliver juicy pizza for your family in 30 minutes, if the courier is late - <span className="text-white font-medium">pizza is free!</span>
                    </p>

                    <div className="mt-7">
                        <p className="text-[#A3A3A3] text-[16px] mb-3">Cooking process:</p>
                        <div className="relative w-[240px] h-[145px] rounded-2xl overflow-hidden cursor-pointer group">
                            <img
                                src={PizzaImg}
                                alt="Cooking process"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <div className="w-14 h-14 rounded-full bg-[#1E0C04]/90 border-2 border-[#FF6432] flex items-center justify-center text-[#FF6432] group-hover:scale-110 transition">
                                    <FaPlay className="ml-1 text-lg" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 flex items-center border border-[#FF6432] rounded-full w-[380px] p-1">
                        <Link
                            to="/menu"
                            className="w-1/2 py-3.5 text-center rounded-full font-semibold text-white bg-[linear-gradient(261.69deg,#FF6432_12.12%,#FFA228_86.72%)]"
                        >
                            To order
                        </Link>
                        <Link
                            to="/menu"
                            className="w-1/2 py-3.5 text-center rounded-full font-semibold text-[#FF6432] hover:text-[#FFA228] transition"
                        >
                            Pizza-Menu
                        </Link>
                    </div>
                </div>

                <div className="w-1/2 flex justify-end">
                    <div className="relative w-[450px] h-[540px]">
                        <img
                            src={PizzaImg}
                            alt="Pizza"
                            className="w-full h-full object-cover rounded-[60px] shadow-2xl"
                        />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Delivery
