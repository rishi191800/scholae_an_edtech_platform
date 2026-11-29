import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
    totalItems: localStorage.getItem('totalItems') ? JSON.parse(localStorage.getItem('totalItems')) : 0,

    total: localStorage.getItem('total') ? JSON.parse(localStorage.getItem('total')) : 0,

    cart: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [],
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, value) {
            const course = value.payload;
            const index = state.cart.findIndex((item) => item._id === course._id);
            // if the course is already added to cart and don't modify the quantity
            if (index >= 0) {
                toast.error("Course is already added to cart");
                return;
            }
            // if the course is not added in the cart
            state.cart.push(course);
            // update the total items in the cart
            state.totalItems++;
            state.total += course.price;
            // update in the localstorage
            localStorage.setItem("cart", JSON.stringify(state.cart));
            localStorage.setItem("total", JSON.stringify(state.total));
            localStorage.setItem("totalItems", JSON.stringify(state.totalItems));
            // show toast
            toast.success("Course added to cart");
        },
        removeFromCart(state, value) {
            const courseId = value.payload;
            const index = state.cart.findIndex((item) => item._id === courseId);
            if (index >= 0) {
                // if the course is found in the card remove it
                state.price -= state.cart[index].price;
                state.total -= state.cart[index].price;
                state.totalItems -= 1;
                state.cart.splice(index, 1);
                // update to localstorage
                localStorage.setItem('cart', JSON.stringify(state.cart));
                state.total <= 0 ? localStorage.setItem('total', JSON.stringify(0)) : localStorage.setItem('total', JSON.stringify(state.total));
                state.totalItems == 0 ? localStorage.setItem('totalItems', JSON.stringify(0)) : localStorage.setItem('totalItems', JSON.stringify(state.totalItems));
            }
            // show toast
            toast.success("Course removed form cart");
        },
        resetCart: (state) => {
            state.cart = []
            state.total = 0
            state.totalItems = 0
            // Update to localstorage
            localStorage.removeItem("cart")
            localStorage.removeItem("total")
            localStorage.removeItem("totalItems")
        },
        // Restore a previously saved cart (used after login)
        setCart: (state, action) => {
            const { cart, total, totalItems } = action.payload;
            state.cart = cart;
            state.total = total;
            state.totalItems = totalItems;
            localStorage.setItem("cart", JSON.stringify(cart));
            localStorage.setItem("total", JSON.stringify(total));
            localStorage.setItem("totalItems", JSON.stringify(totalItems));
        },
    }
});

export const { addToCart, removeFromCart, resetCart, setCart } = cartSlice.actions;
export default cartSlice.reducer;