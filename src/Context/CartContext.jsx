import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [pizzas, setPizzas] = useState([]);
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const getPizzas = async () => {
        try {
            let res = await fetch("http://localhost:3000/pizzas");
            let req = await res.json();
            setPizzas(req);
        } catch (err) {
            setError("Server bilan ulanishda xatolik");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getPizzas();
    }, []);

    const addToCart = (pizza) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === pizza.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === pizza.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...pizza, quantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    };

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                pizzas,
                cart,
                loading,
                error,
                addToCart,
                removeFromCart,
                totalItems,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export function useCart() {
    return useContext(CartContext);
}
