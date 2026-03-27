import { useSelector, useDispatch } from "react-redux"
import { removeItem } from "../constant/cartSlice"
import { LiaRupeeSignSolid } from "react-icons/lia"
import { MdDeleteForever } from "react-icons/md"
import { Link } from "react-router"

let img_link =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"

let Cart = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector((store) => store.cart.cartList)

  const handleClick = (item) => {
    dispatch(removeItem(item))
  }

  // Calculate total
  const totalAmount = cartItems.reduce((total, item) => {
    return total + item.card.info.price / 100
  }, 0)

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">Your Cart is Empty 🛒</h1>
        <Link to="/">
          <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-5 sm:px-6 py-2 sm:py-3 rounded-xl hover:bg-red-600 transition cursor-pointer">
            Explore Food
          </button>
        </Link>
      </div>
    )
  }

  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-32 py-6 flex flex-col lg:flex-row gap-8 lg:gap-16 mt-10">

      {/* CART ITEMS */}
      <div className="flex-1">
        <div className="font-bold text-xl sm:text-2xl mb-6 flex items-center gap-2">
          🛒 YOUR CART ITEMS
        </div>

        {cartItems.map((x, i) => (
          <div key={i} className="mb-6">
            <div className="flex flex-col sm:flex-row pb-6 p-4 bg-white shadow-xl rounded-xl hover:shadow-2xl transition gap-6">
              {/* FOOD DETAILS */}
              <div className="flex flex-col justify-center gap-2 sm:w-[60%] w-full">
                <div className="font-semibold text-base sm:text-lg">{x.card.info.name}</div>
                <div className="flex items-center text-gray-700 text-sm sm:text-base">
                  <LiaRupeeSignSolid />
                  {x.card.info.price / 100}
                </div>
                <div className="text-xs sm:text-sm text-green-600">
                  {x.card.info.itemAttribute?.vegClassifier}
                </div>
                <div className="text-xs sm:text-sm text-gray-500">
                  {x.card.info.description}
                </div>
              </div>

              {/* IMAGE + BUTTON */}
              <div className="relative w-full sm:w-40 h-40 sm:h-28 flex-shrink-0">
                <img
                  className="w-full h-full rounded-xl object-cover"
                  src={
                    x.card.info.imageId
                      ? img_link + x.card.info.imageId
                      : "https://via.placeholder.com/150"
                  }
                  alt={x.card.info.name}
                />

                {/* DELETE BUTTON */}
                <button
                  className="absolute top-1 right-1 text-red-600 text-xl sm:text-2xl hover:scale-110 transition"
                  onClick={() => handleClick(x)}
                >
                  <MdDeleteForever />
                </button>

                {/* QUANTITY (STATIC FOR NOW) */}
                <div className="flex bg-red-500 absolute justify-between rounded-lg w-[5.5rem] left-2 bottom-2">
                  <button className="w-[2rem] hover:bg-red-600 rounded-l-lg text-white font-bold">-</button>
                  <div className="text-white flex items-center justify-center">1</div>
                  <button className="w-[2rem] hover:bg-red-600 rounded-r-lg text-white font-bold">+</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ORDER SUMMARY */}
      <div className="lg:w-80 w-full">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">Order Summary</h2>
          <div className="flex justify-between text-gray-600 mb-2">
            <span>Items</span>
            <span>{cartItems.length}</span>
          </div>
          <div className="border-t my-4"></div>
          <div className="flex justify-between text-base sm:text-lg font-bold">
            <span>Total Amount</span>
            <span className="text-red-500">₹{totalAmount}</span>
          </div>
          <Link to="/paymentsuccess">
            <button className="w-full mt-5 bg-gradient-to-r from-red-500 to-orange-500 text-white py-2 sm:py-3 rounded-xl font-semibold hover:scale-105 transition cursor-pointer">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
