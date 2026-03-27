import { Link } from "react-router";
import { FcRating } from "react-icons/fc";

let img_link =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";

function Card(i) {
  return (
    <Link
      to={i.val.info.id}
      className="card w-full sm:w-[45%] md:w-[30%] lg:w-[19vw] h-auto overflow-hidden rounded-[0.8rem] p-[0.5rem] text-black shadow-2xl hover:bg-gray-100 shadow-gray-400 hover:scale-105 transition"
    >
      <img
        className="cardImg w-full h-[28vh] object-cover rounded-[0.8rem] mb-[0.3rem]"
        src={img_link + i.val.info.cloudinaryImageId}
        alt={i.val.info.name}
      />
      <div className="flex flex-col justify-evenly p-2">
        <div className="truncate font-bold text-sm sm:text-base md:text-lg">
          {i.val.info.name}
        </div>
        <div className="text-xs sm:text-sm md:text-base">
          {i.val.info.costForTwo}
        </div>
        <div className="rating flex gap-[3px] items-center text-xs sm:text-sm md:text-base">
          <div className="icon pt-[2px]">
            <FcRating />
          </div>
          <div>{i.val.info.avgRating}</div>
        </div>
        <div className="text-xs sm:text-sm md:text-base">
          {i.val.info.areaName}
        </div>
      </div>
    </Link>
  );
}

export default Card;
