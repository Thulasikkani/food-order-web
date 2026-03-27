import { RestaurentData } from "../assets/RestaurentData.jsx";
import { useEffect, useState, useRef } from "react";
import Card from "./Card";
import { IoRestaurant } from "react-icons/io5";
import bg from '../assets/bg.avif'

function Body() {
  const [data, setData] = useState(
    RestaurentData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
  );
  const [Ddata] = useState(
    RestaurentData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
  );

  const cardsRef = useRef(null);

  function handleExplore() {
    cardsRef.current.scrollIntoView({ behavior: "smooth" });
  }

  function handleSearch() {
    const searchText = document.getElementById("searchInput").value;
    const result = Ddata.filter((element) =>
      element.info.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setData(result);
  }

  return (
    <div>
      {/* Hero Section */}
      <div
        className="h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/src/assets/bg.avif')" }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 text-center px-4">
          <div className="max-w-xl mt-10 sm:mt-20">
            <h1 className="font-[Montserrat] text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
              Your Food Your Way
              <span className="block text-gray-800 mt-2 text-lg sm:text-xl">
                Welcome to FoodExpress
              </span>
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto justify-center">
            <input
              type="text"
              id="searchInput"
              placeholder="Search Here"
              className="border-2 border-orange-700 shadow-lg rounded-2xl p-2 w-[80%] sm:w-[300px] text-center placeholder-gray-700 focus:outline-none"
              onChange={handleSearch}
            />
          </div>

          <button
            onClick={handleExplore}
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full shadow-lg cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            Explore more
          </button>
        </div>
      </div>

      {/* Restaurants Section */}
      <div ref={cardsRef} className="body px-4 sm:px-8 md:px-12 mt-10">
        <div className="mb-5 flex flex-col sm:flex-row gap-2 sm:gap-3 items-center">
          <p className="font-bold text-lg sm:text-xl md:text-2xl text-center sm:text-left">
            Top Restaurants Near You
          </p>
          <div className="text-2xl text-orange-600">
            <IoRestaurant />
          </div>
        </div>

        <div className="secondContainer flex flex-wrap justify-center gap-6 sm:gap-10 mt-6">
          {data.map((x) => (
            <Card key={x.info.id} val={x} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Body;
