"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShoppingCart,
  HelpCircle,
  User,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import ProductsMegaMenu from "./ProductsMegaMenu";
import BusinessTypesMegaMenu from "./BusinessTypesMegaMenu";
import PricingMegaMenu from "./PricingMegaMenu";
import ResourcesMegaMenu from "./ResourcesMegaMenu";

// 1️⃣ ROUTES Configuration
const ROUTES = [
  { name: "Products", key: "products", link: "/products" },
  { name: "Business Types", key: "business-types", link: "/business-types" },
  { name: "Pricing", key: "pricing", link: "/pricing" },
  { name: "Resources", key: "resources", link: "/resources" },
] as const;

const Navbar = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      setOpenMenu(null);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={navRef}>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all ${
          isScrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between py-3 px-6">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center">
                <img src="/mylogo.png" alt="KIPEPEO Logo" className="h-8 w-auto" />
              </div>
              <span className="text-lg font-bold">KIPEPEO</span>
            </Link>

            {/* 2️⃣ Dynamic Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              {ROUTES.map((route) => (
                <div
                  key={route.key}
                  onMouseEnter={() => setOpenMenu(route.key)}
                  onMouseLeave={() => setOpenMenu(null)}
                  className="flex items-center text-sm hover:underline gap-1 cursor-pointer relative"
                >
                  {route.name}
                  {openMenu === route.key ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <Link href="#" className="flex items-center hover:opacity-80 transition">
              <ShoppingCart className="w-5 h-5" />
            </Link>

            {!isScrolled ? (
              <>
                <Link href="#" className="flex items-center text-sm hover:underline gap-1">
                  <HelpCircle className="w-5 h-5" />
                  Help
                </Link>
                <Link href="#" className="flex items-center text-sm hover:underline gap-1">
                  <User className="w-5 h-5" />
                  Log in
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="#"
                  className="text-sm border border-black px-4 py-2 rounded-md hover:bg-gray-100 transition"
                >
                  Contact Sales
                </Link>
                <Link
                  href="#"
                  className="text-sm bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
                >
                  Shop
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* 3️⃣ Mega Menus via switch-case */}
      {ROUTES.map((route) => {
        if (openMenu === route.key) {
          switch (route.key) {
            case "products":
              return <ProductsMegaMenu key={route.key} />;
            case "business-types":
              return <BusinessTypesMegaMenu key={route.key} />;
            case "pricing":
              return <PricingMegaMenu key={route.key} />;
            case "resources":
              return <ResourcesMegaMenu key={route.key} />;
            default:
              return null;
          }
        }
        return null;
      })}
    </div>
  );
};

export default Navbar;
 