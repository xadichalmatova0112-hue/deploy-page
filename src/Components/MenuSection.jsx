
import React, { useState } from 'react'
import { useCart } from '../Context/CartContext'

const MenuSection = () => {
    const { pizzas, addToCart } = useCart()
    const [category, setCategory] = useState("Show All")

    return (
        <div className="w-[90%] mx-auto py-16 text-white">

            <h2 className="text-[50px] font-bold text-center mb-10 ">
                Menu
            </h2>

            <div className="flex justify-between mb-20 ">
                <button onClick={() => setCategory("Show All")}>
                    Show All
                </button>

                <button onClick={() => setCategory("Meat")}>
                    Meat
                </button>

                <button onClick={() => setCategory("Vegetarian")}>
                    Vegetarian
                </button>

                <button onClick={() => setCategory("Sea products")}>
                    Sea products
                </button>

                <button  onClick={() => setCategory("Mushroom")}>
                    Mushroom
                </button>
            </div>

            <div className="grid grid-cols-4 gap-7">

                {pizzas && pizzas.map((elem) => {

                    if (category !== "Show All" && elem.category !== category) {
                        return null
                    }

                    return (
                        <div key={elem.id} className="bg-[#210A01] rounded-[30px] p-6 text-center">

                            <img
                                src={elem.img}
                                alt={elem.name}
                                className="w-[160px] h-[160px] object-contain mx-auto"
                            />

                            <h3 className="text-[22px] font-semibold mt-4">
                                {elem.name}
                            </h3>

                            <p className="text-[#A3A3A3] mt-3">
                                {elem.definition}
                            </p>

                            <p className="text-[22px] font-bold mt-6">
                                ${elem.price}
                            </p>

                            <button
                                onClick={() => addToCart(elem)}
                                className='w-full py-3 mt-6 rounded-full font-semibold text-white bg-[linear-gradient(261.69deg,#FF6432_12.12%,#FFA228_86.72%)] hover:opacity-90 transition cursor-pointer'
                            >
                                Order Now
                            </button>

                        </div>
                    )
                })}

            </div>
        </div>
    )
}

export default MenuSection
