import { Link } from "react-router";

function Paymentsuccess() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6 px-4">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-red-500 text-center">
        Payment Not Available
      </h1>

      <p className="text-gray-600 text-center max-w-sm sm:max-w-md text-sm sm:text-base">
        This page is not integrated with the backend yet.
      </p>

      <Link to="/">
        <button className="bg-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg cursor-pointer hover:bg-red-600 transition">
          Back to Home
        </button>
      </Link>
    </div>
  );
}

export default Paymentsuccess;
