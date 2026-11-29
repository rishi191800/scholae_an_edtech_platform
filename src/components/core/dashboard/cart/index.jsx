import { useSelector } from "react-redux";
import RenderCartCourses from "./RenderCartCourses";
import RenderTotalAmount from "./RenderTotalAmount";

const Cart = () => {

    const {total, totalItems} = useSelector((state) => state.cart);

    return (
        <div className="flex flex-col gap-y-3">
            <h1 className="text-richblack-5 text-2xl font-semibold">Your Cart</h1>
            <p className="text-richblack-100 mt-1">{totalItems} courses in cart</p>
            {
                total > 0 ? (
                    <div className="flex flex-col gap-y-3 sm:gap-y-5 md:gap-y-7 lg:gap-y-10">
                        <RenderCartCourses />
                        <RenderTotalAmount />
                    </div>
                ) : (<div className="mt-10"><p className="text-center">Your cart is empty</p></div>)
            }
        </div>
    );
};

export default Cart;