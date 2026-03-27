import { Link } from "react-router";

function Error() {
  return (
    <div className="flex flex-col items-center justify-center h-screen px-4 text-center gap-6">
      <div className="font-bold text-xl sm:text-2xl md:text-3xl">
        Page Not Available
      </div>

      <Link to="/">
        <button className="bg-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg cursor-pointer hover:bg-red-600 transition">
          Return To Home Page
        </button>
      </Link>
    </div>
  );
}

export default Error;
