function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* About */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-orange-400">FoodExpress</h2>
          <p className="mt-3 text-gray-400 text-sm sm:text-base">
            FoodExpress delivers your favorite meals fast and fresh.
            Order from the best restaurants and enjoy quick delivery.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
            <li><a href="#">Home</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
            <li>Help Center</li>
            <li>Track Order</li>
            <li>Privacy Policy</li>
            <li>Terms</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-400 text-sm sm:text-base">📍 Chennai, India</p>
          <p className="text-gray-400 text-sm sm:text-base">📞 +91 98765 43210</p>
          <p className="text-gray-400 text-sm sm:text-base">📧 support@foodexpress.com</p>
        </div>

      </div>

      <div className="border-t border-gray-700 text-center py-4 text-gray-400 text-xs sm:text-sm">
        © 2026 FoodExpress. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
