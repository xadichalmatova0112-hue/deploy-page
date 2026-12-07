import React from 'react'

const AboutSection = () => {
    const smallPizzas = [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIMTsPViC6uNPnHuhzF1tqN8dT8GOn1PzHKrHzD2KGNA&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRi43gPU_J-KkObOospt176sCdYaVfuxiLnL301coHMA&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIMTsPViC6uNPnHuhzF1tqN8dT8GOn1PzHKrHzD2KGNA&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRi43gPU_J-KkObOospt176sCdYaVfuxiLnL301coHMA&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS84xg9wcRSJzfFREdSvYyCgUo2eJmsIsacK8__8Gm34w&s=10",
    ]

    return (
        <div className='container max-w-[100%] w-[90%] mx-auto py-16 text-white'>
            <div className='flex items-center justify-between gap-12'>

                <div className='w-1/2'>
                    <h2 className='text-[55px] font-extrabold leading-none'>
                        About us
                    </h2>

                    <p className='text-[#A3A3A3] text-[16px] mt-6 max-w-[460px] leading-relaxed'>
                        In just a couple of years, we have opened 6 outlets in different cities: Kazan, Chelyabinsk, Ufa, Samara, Izhevsk, and in the future we plan to develop the network in other major cities of Russia.
                    </p>

                    <div className='flex items-center -space-x-5 my-8'>
                        {smallPizzas.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt="Pizza"
                                className='w-[95px] h-[95px] object-contain drop-shadow-xl'
                            />
                        ))}
                    </div>

                    <p className='text-[#A3A3A3] text-[16px] max-w-[460px] leading-relaxed'>
                        The kitchen of each point is at least: 400-500 sq. m. meters, hundreds of employees, smoothly performing work in order to receive / prepare / form / deliver customer orders on time.
                    </p>
                </div>

                <div className='w-1/2 flex justify-end'>
                    <div className='w-[460px] h-[520px] rounded-[35px] overflow-hidden shadow-2xl'>
                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ340yIAkYAvTxfpGG41kM8RbtEf11X54ii5WtB5UcoTg&s=10"
                            alt="About Pizza"
                            className='w-full h-full object-cover'
                        />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AboutSection
