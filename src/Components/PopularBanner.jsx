import React from 'react'

const PopularBanner = () => {
    return (
        <div className='container max-w-[100%] w-[90%] mx-auto my-12'>
            <div className='relative w-full h-[240px] rounded-[35px] overflow-hidden flex items-center justify-center'>
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4aCogxcnZ-PI0BWi0KMvPsg3gU08uWxXPrV6EtVBXXQ&s=10"
                    alt="Most Popular Pizza"
                    className='w-full h-full object-cover'
                />
                <div className='absolute inset-0 bg-black/55 flex items-center justify-center'>
                    <h3 className='text-[38px] font-medium tracking-wider uppercase text-white'>
                        MOST POPULAR PIZZA
                    </h3>
                </div>
            </div>
        </div>
    )
}

export default PopularBanner
