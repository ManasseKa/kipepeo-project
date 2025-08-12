'use client';

export default function ResourcesMegaMenu() {
  return (
    <div className="absolute top-[70px] left-0 right-0 bg-white shadow-md py-10 px-20 z-40">
      <div className="container mx-auto flex gap-20">
        
        {/* Left side: Title, description, and image */}
        <div className="flex flex-col gap-4 max-w-xs">
          <div className="bg-gray-100 p-5 rounded-md">
            <h2 className="text-2xl font-semibold">Resources</h2>
            <p className="text-sm text-gray-600 mt-2">
              Tips and guides to help you grow your business. Discover all the things that SumUp can do for you.
            </p>
          </div>
          <img
             src="/resources.avif" // Replace this with your actual image path
            alt="Resources"
            className="rounded-lg"
          />
        </div>

        {/* Right side: Menu columns */}
        <div className="flex flex-1 justify-between text-sm text-gray-800">
          {/* Hubs */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">HUBS</h3>
            <a href="#">Business ideas</a>
            <a href="#">Starting a business</a>
            <a href="#">Running a business</a>
          </div>

          {/* Guides */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">GUIDES</h3>
            <a href="#">Business Guide <span aria-hidden="true">↗</span></a>
            <a href="#">Invoices Hub</a>
            <a href="#">Dictionary</a>
          </div>

          {/* About Us */}
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-600">ABOUT US</h3>
            <a href="#">Mission</a>
            <a href="#">Partners</a>
            <a href="#">Careers <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </div>
  );
}
