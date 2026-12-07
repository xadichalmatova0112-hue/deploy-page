import React from 'react'
import { Link } from 'react-router-dom'
import { AiOutlineShopping } from "react-icons/ai"

const Header = () => {
    return (
        <div className='container max-w-[100%] w-[90%] mx-auto pt-5'>
            <div className="navbar text-warning">
                <div className="navbar-start">
                    <Link
                        to="/"
                        className="font-extrabold text-[35px] bg-[linear-gradient(261.69deg,#FF6432_12.12%,#FFA228_86.72%)] bg-clip-text text-transparent"
                    >
                        pizzashop
                    </Link>
                </div>
                <div className="navbar-center">
                    <ul className="menu menu-horizontal flex gap-[40px]">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/menu">Menu</Link></li>
                        <li><Link to="/events">Events</Link></li>
                        <li><Link to="/about">About us</Link></li>
                    </ul>
                </div>
                <div className="navbar-end flex gap-5">


                    <button className='btn btn-warning rounded-full w-[150px]'>
                        Log in
                    </button>

                    <button className='rounded-full btn btn-warning text-xl'>
                        <AiOutlineShopping />

                    </button>
                </div>
            </div>
        </div>
    )
}

export default Header
