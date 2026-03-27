import { AiFillInstagram } from "react-icons/ai";
import { TbBrandLinkedinFilled } from "react-icons/tb";
import { FaFacebook, FaPinterest, FaXTwitter } from "react-icons/fa6";

let Contact = () => {
  return (
    <div className="px-20 py-16 flex flex-col md:flex-row gap-16 justify-between mt-10">

      {/* LEFT SIDE */}
      <div className="max-w-lg">
        <h1 className="text-5xl font-bold">Customer Support</h1>

        <p className="text-xl mt-6 text-gray-500 font-semibold cursor-pointer hover:text-red-600 transition">
          Email: support@foodexpress.com
        </p>

        <h2 className="text-3xl font-bold mt-8 text-gray-900">Find us on</h2>

        {/* SOCIAL ICONS */}
        <div className="flex gap-5 mt-5 text-red-600 text-3xl">

          <div className="cursor-pointer hover:scale-125 hover:text-blue-600 transition">
            <TbBrandLinkedinFilled />
          </div>

          <div className="cursor-pointer hover:scale-125 hover:text-pink-600 transition">
            <AiFillInstagram />
          </div>

          <div className="cursor-pointer hover:scale-125 hover:text-blue-500 transition">
            <FaFacebook />
          </div>

          <div className="cursor-pointer hover:scale-125 hover:text-red-500 transition">
            <FaPinterest />
          </div>

          <div className="cursor-pointer hover:scale-125 hover:text-black transition">
            <FaXTwitter />
          </div>

        </div>

        <h3 className="text-2xl font-bold text-gray-900 mt-10">
          Corporate Office
        </h3>

        <div className="text-gray-600 mt-3 space-y-1">
          <p>No. 42, 3rd Floor, Block B, Food Express Tech Park</p>
          <p>Outer Ring Road, Marathahalli</p>
          <p>Bengaluru – 560037, Karnataka, India</p>
          <p>CIN: L62000KA2021PLC145678</p>
        </div>

        <button className="mt-6 cursor-pointer bg-gradient-to-r from-red-500 to-orange-500 text-white hover:bg-red-700 font-semibold px-6 py-2 rounded-full shadow-lg transition hover:scale-105">
          Get Direction
        </button>
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="w-full md:w-[35vw] bg-white p-8 rounded-2xl shadow-2xl">

        <h2 className="text-2xl font-bold mb-6">Get in touch</h2>

        <input
          type="text"
          placeholder="Enter Name"
          className="w-full p-4 rounded-xl border border-gray-200 mb-4 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-4 rounded-xl border border-gray-200 mb-4 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
        />

        <textarea
          placeholder="Enter Message"
          className="w-full p-4 rounded-xl border border-gray-200 h-[150px] mb-4 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
        />

        <button className="w-full cursor-pointer bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:scale-105 transition">
          Submit
        </button>

        <p className="text-center text-gray-500 mt-4 text-sm">
          By contacting us you agree to the
          <span className="text-red-600 font-semibold cursor-pointer"> Terms</span>
          and
          <span className="text-red-600 font-semibold cursor-pointer"> Conditions</span>
          and
          <span className="text-red-600 font-semibold cursor-pointer"> Privacy Policy</span>
        </p>

      </div>

    </div>
  );
};

export default Contact;