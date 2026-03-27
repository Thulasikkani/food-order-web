import { useParams } from "react-router";
import { RestaurentMenuData } from "../assets/RestaurentMenuData";
import { useEffect, useState } from "react";
import Restaurentmenuitems from "./Restaurentmenuitems";

let Restaurent = () => {
  let [resData, setresData] = useState(null);
  let urlId = useParams();

  let result = RestaurentMenuData.filter(
    (x) => x.data.cards[2].card.card.info.id === urlId.id
  );

  useEffect(() => setresData(result[0]), []);

  return resData == null ? (
    <div className="text-center mt-10">Loading....</div>
  ) : (
    <div className="resMenuContent mt-24 px-4 sm:px-8 md:px-16 lg:px-48 pt-8">
      {/* Restaurant Name */}
      <div className="resName text-center font-bold text-xl sm:text-2xl md:text-3xl pb-6">
        {resData.data.cards[0].card.card !== undefined
          ? resData.data.cards[0].card.card.text
          : resData.data.cards[2].card.card.info.name}
      </div>

      {/* Menu Items */}
      <div className="resMenu flex flex-col gap-4 sm:gap-6">
        {resData.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards.map(
          (x, idx) => (
            <Restaurentmenuitems key={idx} value={x} />
          )
        )}
      </div>
    </div>
  );
};

export default Restaurent;
