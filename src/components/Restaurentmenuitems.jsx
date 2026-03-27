import noImage from "../assets/noImage.jpg"
import { LiaRupeeSignSolid } from "react-icons/lia"
import { IoMdArrowDropup, IoMdArrowDropdown } from "react-icons/io"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { addItem } from "../constant/cartSlice"

let img_link =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"

function Restaurentmenuitems({ value }) {
  const [foodList, setFoodList] = useState(false)
  const dispatch = useDispatch()

  const handleClick = () => setFoodList(!foodList)
  const handleSubmit = (item) => dispatch(addItem(item))

  return (
    <div className="mb-6">
      {/* CATEGORY HEADER */}
      <div
        className="flex justify-between items-center bg-red-600 text-white p-4 rounded-lg cursor-pointer hover:bg-red-700 transition duration-500"
        onClick={handleClick}
      >
        <div className="font-semibold text-base sm:text-lg">
          {value.card.card.title}
        </div>
        <div className="text-xl sm:text-2xl">
          {foodList ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
        </div>
      </div>

      {/* FOOD ITEMS */}
      {foodList && (
        <div className="flex flex-col px-4 sm:px-6 bg-white shadow-xl rounded-b-lg">
          {value.card.card.itemCards !== undefined ? (
            value.card.card.itemCards.map((x, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row justify-between p-4 gap-4 sm:gap-6 border-b border-gray-200 last:border-none"
              >
                {/* FOOD DETAILS */}
                <div className="flex flex-col justify-center gap-2 sm:w-[60%] w-full">
                  <div className="font-semibold text-base sm:text-lg">
                    {x.card.info.name}
                  </div>
                  <div className="flex items-center text-gray-700 text-sm sm:text-base">
                    <LiaRupeeSignSolid />
                    {x.card.info.price / 100}
                  </div>
                  <div className="text-green-600 text-xs sm:text-sm">
                    {x.card.info.itemAttribute?.vegClassifier}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    {x.card.info.description}
                  </div>
                </div>

                {/* IMAGE + BUTTON */}
                <div className="relative flex flex-col items-center sm:w-40 sm:h-28 w-full h-40">
                  <img
                    className="w-full h-full sm:w-40 sm:h-28 rounded-xl object-cover"
                    src={
                      x.card.info.imageId
                        ? img_link + x.card.info.imageId
                        : noImage
                    }
                    alt={x.card.info.name}
                  />
                  <button
                    className="mt-2 sm:mt-0 sm:absolute bottom-2 bg-red-500 text-white font-bold px-4 py-1 rounded-lg hover:bg-red-600 transition"
                    onClick={() => handleSubmit(x)}
                  >
                    ADD
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 text-gray-500">Menu loading...</div>
          )}
        </div>
      )}
    </div>
  )
}

export default Restaurentmenuitems
