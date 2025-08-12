'use client';

export default function BusinessTypesMegaMenu() {
  return (
    <div className="absolute top-[70px] left-0 right-0 bg-white shadow-md py-10 px-20 z-40">
      <div className="container mx-auto flex gap-20">

        {/* Left side with image and description */}
        <div className="flex flex-col gap-4 max-w-xs">
          <h2 className="text-2xl font-semibold">Business Types</h2>
          <p className="text-sm text-gray-600">
            Find the products tailored to the needs of your industry, and learn more about how we can help you.
          </p>
          <img
            src="/business.avif" // Replace this with your actual image path
            alt="Business Types Illustration"
            className="rounded-lg mt-4"
          />
        </div>

        {/* Right side with categories */}
        <div className="flex flex-1 justify-between text-sm text-gray-800">
          {/* Food and Beverage */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">FOOD AND BEVERAGE</h3>
            <a href="#">Food & drink</a>
            <a href="#">Bar & club</a>
            <a href="#">Coffee shop & restaurant</a>
            <a href="#">Food truck</a>
            <a href="#">Grocery shop</a>
            <a href="#">Market stall</a>
            <a href="#">Quick service restaurant</a>
          </div>

          {/* Retail */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">RETAIL</h3>
            <a href="#">Retail</a>
            <a href="#">Clothing shop</a>
            <a href="#">Gift shop</a>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">SERVICES</h3>
            <a href="#">Beauty salon</a>
            <a href="#">Charity</a>
            <a href="#">Contractor</a>
            <a href="#">Events</a>
            <a href="#">Healthcare</a>
            <a href="#">Hotel</a>
            <a href="#">Membership organisation</a>
            <a href="#">Professional services</a>
            <a href="#">Taxi</a>
          </div>

          {/* Large Businesses */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">LARGE BUSINESSES</h3>
            <a href="#">Enterprise</a>
            <a href="#">POS Pro for retail</a>
            <a href="#">POS Pro for restaurant</a>
            <a href="#">POS Pro for hospitality</a>
          </div>
        </div>

      </div>
    </div>
  );
}
