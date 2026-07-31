"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ShoppingCart, ChevronDown, Search, User, LogOut } from "lucide-react";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSelector, useDispatch } from "react-redux";
import { logout } from '../redux/actions/userActions';
import AuthModal from "./AuthModel";
import { optimizeImageUrl } from "../lib/utils";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const debounceRef = useRef();

  const pathname = usePathname();
  const router = useRouter();

  const cartCount = useSelector((state) =>
    state.cart.cartItems.reduce((acc, item) => acc + item.qty, 0)
  );
  const userInfo = useSelector((state) => state.userLogin?.userInfo);
  const dispatch = useDispatch();
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const logoutHandler = () => {
    dispatch(logout());
    setProfileDropdown(false);
    setMobileOpen(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    {
      name: "Printers",
      dropdown: [
        { name: "Home Printer", path: "/product-category/home-printer" },
        { name: "Office Printer", path: "/product-category/office-printer" },
        { name: "Laser Printer", path: "/product-category/laser-printers" },
        { name: "Inkjet Printer", path: "/product-category/inkjet-printers" },
      ],
    },
    { name: "Ink & Toner", path: "/product-category/ink-toner" },
    { name: "Blogs", path: "/blogs" },
    { name: "Support", path: "/customer-service" },
  ];

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "unset";
  }, [mobileOpen]);

  const isActive = (path) => pathname === path;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
      setSearchOpen(false);
      setSearchTerm("");
      setSuggestions([]);
    }
  };

  // Fetch suggestions as user types
  useEffect(() => {
    if (!searchOpen) {
      setSuggestions([]);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (searchTerm.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setLoadingSuggestions(true);
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?search=${encodeURIComponent(searchTerm.trim())}&limit=5`);
        const data = await res.json();
        setSuggestions(Array.isArray(data.products) ? data.products : []);
      } catch {
        setSuggestions([]);
      }
      setLoadingSuggestions(false);
    }, 300);
    return () => debounceRef.current && clearTimeout(debounceRef.current);
  }, [searchTerm, searchOpen]);

  return (
    <>
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/80 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 md:h-24">

            {/* LOGO */}
            <Link href="/" aria-label="Home" className="flex items-center">
              <img
                src="/quickprintassistslogo.png"
                alt="Quick Print Assists Logo"
                width="180"
                height="65"
                className="h-12 w-auto sm:h-16 md:h-20 object-contain transition-transform duration-300 hover:scale-105"
                style={{ maxWidth: "180px" }}
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 lg:gap-10 font-semibold text-slate-700 text-sm lg:text-base">
              {navLinks.map((item, index) =>
                item.dropdown ? (
                  <div
                    key={index}
                    className="relative py-2"
                    onMouseEnter={() => setDropdownOpen(index)}
                    onMouseLeave={() => setDropdownOpen(null)}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1.5 text-slate-700 hover:text-[#2e5dd0] transition-colors duration-200 cursor-pointer"
                    >
                      {item.name}
                      <ChevronDown size={15} className={`transition-transform duration-200 ${dropdownOpen === index ? "rotate-180 text-[#2e5dd0]" : ""}`} />
                    </button>

                    {dropdownOpen === index && (
                      <div className="absolute left-0 top-full w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-100 p-2 transition-all duration-200 z-50 animate-in fade-in slide-in-from-top-2">
                        {item.dropdown.map((sub, i) => (
                          <Link
                            key={i}
                            href={sub.path}
                            className="block px-4 py-2.5 rounded-xl text-slate-600 hover:text-[#2e5dd0] hover:bg-blue-50/60 font-medium text-sm transition-all duration-150"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={index}
                    href={item.path}
                    className={`relative py-2 transition-colors duration-200 ${
                      isActive(item.path)
                        ? "text-[#2e5dd0] font-bold"
                        : "text-slate-700 hover:text-[#2e5dd0]"
                    }`}
                  >
                    {item.name}
                    {isActive(item.path) && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2e5dd0] rounded-full" />
                    )}
                  </Link>
                )
              )}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4 sm:gap-6">
              
              {/* Search Button */}
              <button
                className="p-2.5 rounded-full text-slate-600 hover:text-[#2e5dd0] hover:bg-slate-100/80 transition-all duration-200"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* Shopping Cart */}
              <Link
                href="/cart"
                className="relative p-2.5 rounded-full text-slate-600 hover:text-[#2e5dd0] hover:bg-slate-100/80 transition-all duration-200"
                aria-label="Shopping cart"
              >
                <ShoppingCart size={20} />
                {isMounted && userInfo && cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-[#2e5dd0] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-pulse">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Profile / Auth */}
              {isMounted && userInfo ? (
                <div className="hidden md:flex items-center relative">
                  <button
                    onClick={() => setProfileDropdown((open) => !open)}
                    className="flex items-center gap-2.5 bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 text-slate-800 px-4 py-2 rounded-full font-semibold transition-all duration-200"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#2e5dd0] text-white flex items-center justify-center font-bold text-xs uppercase shadow-sm">
                      {userInfo.firstName?.charAt(0) || userInfo.name?.charAt(0)}
                    </span>
                    <span className="text-sm">
                      {userInfo.firstName || userInfo.name}
                    </span>
                    <ChevronDown size={14} className="text-slate-500" />
                  </button>

                  {profileDropdown && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                      <Link
                        href="/profile"
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 font-medium hover:bg-slate-50 hover:text-[#2e5dd0] transition-colors"
                        onClick={() => setProfileDropdown(false)}
                      >
                        <User size={16} /> My Profile
                      </Link>
                      <button
                        onClick={logoutHandler}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-rose-600 font-medium hover:bg-rose-50/60 transition-colors border-t border-slate-100 mt-1"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setAuthOpen(true)}
                  className="hidden md:block bg-[#2e5dd0] hover:bg-blue-700 text-white text-sm px-5 py-2.5 rounded-full font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200"
                >
                  Login / Signup
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* SEARCH MODAL */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 backdrop-blur-sm p-4 pt-20 animate-in fade-in duration-200">
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white rounded-3xl shadow-2xl p-4 sm:p-6 flex flex-col gap-4 w-full max-w-lg border border-slate-100 relative"
          >
            <div className="flex items-center gap-3">
              <Search size={20} className="text-[#2e5dd0]" />
              <input
                autoFocus
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search printers, ink, toner..."
                className="flex-1 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#2e5dd0]/30 focus:border-[#2e5dd0] outline-none text-sm transition-all"
              />
              <button
                type="button"
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>

            {/* Suggestions List */}
            {searchTerm.trim().length > 1 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white/95 backdrop-blur-xl border border-slate-100 rounded-2xl shadow-xl z-50 max-h-72 overflow-y-auto p-2">
                {loadingSuggestions ? (
                  <div className="p-4 text-slate-500 text-center text-sm font-medium">Searching products...</div>
                ) : suggestions.length > 0 ? (
                  suggestions.map((product) => (
                    <div
                      key={product._id || product.slug}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors"
                      onClick={() => {
                        router.push(`/product/${product.slug || product._id}`);
                        setSearchOpen(false);
                        setSearchTerm("");
                        setSuggestions([]);
                      }}
                    >
                      <img
                        src={optimizeImageUrl(product.image || (product.images && product.images[0]) || "/printer.png", { width: 80 })}
                        alt={product.title}
                        className="w-10 h-10 object-contain rounded-lg border border-slate-100 p-1"
                        loading="lazy"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-slate-800 text-sm truncate">{product.title}</div>
                        <div className="text-xs text-slate-400 truncate">{product.brand}</div>
                      </div>
                      <span className="text-[#2e5dd0] font-bold text-sm">${product.price}</span>
                    </div>
                  ))
                ) : searchTerm.trim().length > 1 ? (
                  <div className="p-4 text-slate-400 text-center text-sm">No products found</div>
                ) : null}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#2e5dd0] text-white py-3 rounded-2xl font-semibold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 md:hidden animate-in fade-in duration-200">
          <div className="absolute top-0 left-0 w-full bg-white/95 backdrop-blur-2xl rounded-b-3xl shadow-2xl p-6 border-b border-slate-100">

            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Navigation</h2>
              <button 
                onClick={() => setMobileOpen(false)}
                className="p-2 text-slate-500 hover:text-slate-800 rounded-full hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((item, index) =>
                item.dropdown ? (
                  <div key={index} className="flex flex-col">
                    <button
                      onClick={() =>
                        setDropdownOpen(
                          dropdownOpen === index ? null : index
                        )
                      }
                      className="w-full flex justify-between items-center text-slate-700 font-semibold py-2.5 px-3 rounded-xl hover:bg-slate-50"
                    >
                      {item.name}
                      <ChevronDown size={18} className={`transition-transform ${dropdownOpen === index ? "rotate-180 text-[#2e5dd0]" : "text-slate-400"}`} />
                    </button>

                    {dropdownOpen === index && (
                      <div className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-blue-100 pl-3">
                        {item.dropdown.map((sub, i) => (
                          <Link
                            key={i}
                            href={sub.path}
                            onClick={() => setMobileOpen(false)}
                            className="text-slate-600 font-medium py-2 px-3 rounded-lg text-sm hover:text-[#2e5dd0]"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={index}
                    href={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`font-semibold py-2.5 px-3 rounded-xl transition-colors ${
                      isActive(item.path)
                        ? "text-[#2e5dd0] bg-blue-50/60"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              )}

              {/* Mobile Auth Actions */}
              <div className="mt-4 pt-4 border-t border-slate-100">
                {userInfo ? (
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 text-slate-800 py-3 px-4 rounded-2xl font-semibold"
                    >
                      <span className="w-8 h-8 rounded-full bg-[#2e5dd0] text-white flex items-center justify-center font-bold text-xs uppercase shadow-sm">
                        {userInfo.firstName?.charAt(0) || userInfo.name?.charAt(0)}
                      </span>
                      <span>{userInfo.firstName || userInfo.name}</span>
                    </Link>
                    <button
                      onClick={logoutHandler}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-rose-600 bg-rose-50/60 rounded-2xl hover:bg-rose-100/60 transition-colors"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setAuthOpen(true);
                    }}
                    className="w-full bg-[#2e5dd0] text-white py-3 rounded-2xl font-semibold shadow-md shadow-blue-500/20"
                  >
                    Login / Signup
                  </button>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
};

export default Header;