import React from 'react'
import { Link } from 'react-router-dom'

const EventsSection = () => {
    const eventsTop = [
        {
            id: 1,
            title: "HOW WE COOKING",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDlL_JRoCUGwsP-8PaOp0joqaGN1HeZImQG-Ffo_q1Nw&s=10",
        },
        {
            id: 2,
            title: "OUR BLOG",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe2Dcm9TWXhaV08pxxeJlYVHSrHoP5hf_9UrE4RM7Miw&s=10",
        },
    ]

    const eventsMiddle = [
        {
            id: 3,
            title: "TWO PIZZA FOR 1 PRICE",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjoMx13NoUX9kzDDZJTG_uB4RgbOLzh-drORJSxqC58A&s=10",
        },
        {
            id: 4,
            title: "KITCHEN TOUR",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN1iJaVcpxw6Obcxlw3GNCXwOcy4AYM4ltnBKlRIQq3Q&s=10",
        },
    ]

    const eventsBottom = [
        {
            id: 5,
            title: "FREE COFFEE FOR 3 PIZZA",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-LahuV_gBkhxPN3ZUBW-pMCqlNySBELfko4Hw4YTwGg&s=10",
        },
        {
            id: 6,
            title: "OUR INSTAGRAM",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRHI8OUHCSagp7ezXo6knmKW7HGaaQVIgNlIsNjN7kyw&s=10",
        },
        {
            id: 7,
            title: "WHERE ARE YOU CHOOSE US?",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ88T6qwGOeR2JI9sYPnS5dw31u8iZaBtUn3NU6ICL5bw&s=10",
        },
    ]

    const renderEventCard = (item) => (
        <div
            key={item.id}
            className='relative h-[240px] rounded-[30px] overflow-hidden group'
        >
            <img
                src={item.img}
                alt={item.title}
                className='w-full h-full object-cover group-hover:scale-105 transition duration-500'
            />
            <div className='absolute inset-0 bg-black/50 p-7 flex flex-col justify-between items-start'>
                <h3 className='text-[22px] font-bold uppercase max-w-[200px] leading-snug'>
                    {item.title}
                </h3>
                <Link
                    to="/events"
                    className='px-10 py-2.5 rounded-full font-semibold text-[15px] text-white bg-[linear-gradient(261.69deg,#FF6432_12.12%,#FFA228_86.72%)] hover:opacity-90 transition'
                >
                    More
                </Link>
            </div>
        </div>
    )

    return (
        <div className='container max-w-[100%] w-[90%] mx-auto py-16 text-white'>
            <div className='grid grid-cols-3 gap-6 items-end'>
                {eventsTop.map(renderEventCard)}

                <div className='text-right pl-6 pb-2'>
                    <h2 className='text-[55px] font-extrabold leading-none'>Events</h2>
                    <p className='text-[#A3A3A3] text-[15px] mt-4 leading-relaxed'>
                        There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!
                    </p>
                </div>
            </div>

            <div className='grid grid-cols-2 gap-6 mt-6'>
                {eventsMiddle.map(renderEventCard)}
            </div>

            <div className='grid grid-cols-3 gap-6 mt-6'>
                {eventsBottom.map(renderEventCard)}
            </div>
        </div>
    )
}

export default EventsSection
