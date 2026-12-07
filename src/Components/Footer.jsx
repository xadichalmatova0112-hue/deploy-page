import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebook } from "react-icons/fa"
import { FiTwitter } from "react-icons/fi"

const Footer = () => {
    return (
        <footer className='bg-[#170A04] text-white pt-16 pb-12 mt-20'>
            <div className='container max-w-[100%] w-[90%] mx-auto'>
                <div className='flex justify-between items-start'>
                    <div>
                        <Link
                            to="/"
                            className="font-extrabold text-[32px] bg-[linear-gradient(261.69deg,#FF6432_12.12%,#FFA228_86.72%)] bg-clip-text text-transparent"
                        >
                            pizzashop
                        </Link>
                    </div>

                    <div className='flex gap-24'>
                        <div>
                            <h3 className='text-[#A3A3A3] text-[18px] font-medium mb-4'>Home</h3>
                            <ul className='flex flex-col gap-3 text-[#635954] text-[15px]'>
                                <li><Link to="/menu" className='hover:text-[#FF6432] transition'>To Order</Link></li>
                                <li><Link to="/about" className='hover:text-[#FF6432] transition'>About us</Link></li>
                                <li><Link to="/events" className='hover:text-[#FF6432] transition'>Events</Link></li>
                                <li><Link to="/menu" className='hover:text-[#FF6432] transition'>Menu</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className='text-[#A3A3A3] text-[18px] font-medium mb-4'>Events</h3>
                            <ul className='flex flex-col gap-3 text-[#635954] text-[15px]'>
                                <li><Link to="/events" className='hover:text-[#FF6432] transition'>3 Pizza 1 Free Coffee</Link></li>
                                <li><Link to="/events" className='hover:text-[#FF6432] transition'>2 Pizza for 1 Price</Link></li>
                                <li><Link to="/events" className='hover:text-[#FF6432] transition'>Kitchen Tour</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className='text-[#A3A3A3] text-[18px] font-medium mb-4'>Menu</h3>
                            <ul className='flex flex-col gap-3 text-[#635954] text-[15px]'>
                                <li><Link to="/menu" className='hover:text-[#FF6432] transition'>Show All</Link></li>
                                <li><Link to="/menu" className='hover:text-[#FF6432] transition'>Seaproducts</Link></li>
                                <li><Link to="/menu" className='hover:text-[#FF6432] transition'>Vegan</Link></li>
                                <li><Link to="/menu" className='hover:text-[#FF6432] transition'>Meat</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className='text-[#A3A3A3] text-[18px] font-medium mb-4'>About Us</h3>
                            <ul className='flex flex-col gap-3 text-[#635954] text-[15px]'>
                                <li><Link to="/about" className='hover:text-[#FF6432] transition'>Our History</Link></li>
                                <li><Link to="/about" className='hover:text-[#FF6432] transition'>Why We?</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className='flex justify-between items-center mt-16'>
                    <a
                        href="tel:+79373335533"
                        className='text-[20px] font-medium bg-[linear-gradient(261.69deg,#FF6432_12.12%,#FFA228_86.72%)] bg-clip-text text-transparent'
                    >
                        +7 (937) 333-55-33
                    </a>

                    <div className='flex items-center gap-5 text-[#FF6432] text-2xl'>
                        <a href="#"  className='hover:text-[#FFA228] transition'>
                            <FaInstagram />
                        </a>
                        <a href="#"  className='hover:text-[#FFA228] transition'>
                            <FiTwitter />
                        </a>
                        <a href="#" className='hover:text-[#FFA228] transition'>
                            <FaFacebook />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
