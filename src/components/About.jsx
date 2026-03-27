import { Link } from "react-router";
function About() {
  return (
    <div className="w-full">

      {/* Hero Section */}
      <section className="h-[60vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-red-500 to-orange-500 text-white">
        <h1 className="text-5xl font-bold mb-4">About FoodExpress</h1>
        <p className="max-w-xl text-lg">
          Bringing your favorite meals to your doorstep faster and fresher than ever.
        </p>
      </section>


      {/* Our Story */}
      <section className="py-20 px-10 text-center">
        <h2 className="text-4xl font-bold mb-6 text-red-600">Our Story</h2>
        <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
          FoodExpress started with a simple idea — make food delivery faster,
          easier, and more enjoyable. We partner with the best restaurants to
          bring delicious meals right to your home. Whether you're craving a
          quick snack or a full dinner, FoodExpress makes ordering simple and
          fast.
        </p>
      </section>


      {/* Features Section */}
      <section className="bg-gray-100 py-20 px-10">
        <h2 className="text-4xl font-bold text-center mb-12 text-red-600">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-white p-8 rounded-xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-3">Fast Delivery 🚀</h3>
            <p className="text-gray-600">
              Get your food delivered quickly with our optimized delivery network.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-3">Fresh Food 🍔</h3>
            <p className="text-gray-600">
              We partner with top restaurants to ensure quality and freshness.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-3">Easy Ordering 📱</h3>
            <p className="text-gray-600">
              Our simple interface makes ordering food quick and effortless.
            </p>
          </div>

        </div>
      </section>


      {/* Stats Section */}
      <section className="py-20 text-center">
        <h2 className="text-4xl font-bold mb-12 text-red-600">
          Our Impact
        </h2>

        <div className="flex justify-center gap-20 flex-wrap">

          <div>
            <h3 className="text-4xl font-bold text-orange-500">500+</h3>
            <p className="text-gray-600">Restaurants</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-orange-500">10k+</h3>
            <p className="text-gray-600">Happy Customers</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-orange-500">50k+</h3>
            <p className="text-gray-600">Orders Delivered</p>
          </div>

        </div>
      </section>


      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 py-16 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Order Delicious Food?
        </h2>
        <Link to="/" className="mt-4 bg-white text-red-600 px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition">
             Explore Menu
        </Link>
      </section>

    </div>
  );
}
export default About