'use client';

export default function ProductsMegaMenu() {
  return (
    <div className="absolute top-[70px] left-0 right-0 bg-white shadow-md py-10 px-20 z-40">
      <div className="container mx-auto flex gap-20">
        
        {/* Left side with image and description */}
        <div className="flex flex-col gap-4 max-w-xs">
          <h2 className="text-2xl font-semibold">Products</h2>
          <p className="text-sm text-gray-600">
            From payment acceptance solutions to financial tools, discover our range of products and services.
          </p>
          <img
            src="/product.avif" // Replace with the correct path to your image
            alt="Products Illustration"
            className="rounded-lg mt-4"
          />
        </div>

        {/* Right side with product categories and links */}
        <div className="flex flex-1 justify-between text-sm text-gray-800">
          {/* POS Solutions */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">POS SOLUTIONS</h3>
            <a href="#">Take Payments</a>
            <a href="#">Card Readers</a>
            <a href="#">Point of sale</a>
            <a href="#">POS Pro</a>
            <a href="#">Self-service Kiosk</a>
            <a href="#">Tap to Pay</a>
          </div>

          {/* Digital Payments */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">DIGITAL PAYMENTS</h3>
            <a href="#">Invoices</a>
            <a href="#">Online Payments</a>
            <a href="#">Online Store</a>
            <a href="#">Payment Links</a>
            <a href="#">Bookings</a>
            <a href="#">Order & Pay</a>
          </div>

          {/* Manage Finances */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">MANAGE FINANCES</h3>
            <a href="#">Business Account</a>
            <a href="#">Mastercard</a>
            <a href="#">Cash Advance</a>
          </div>

          {/* Sell More */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">SELL MORE</h3>
            <a href="#">Gift Cards</a>
            <a href="#">Loyalty</a>
          </div>
        </div>
      </div>
    </div>
  );
}
