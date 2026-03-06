import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Phone,
  MapPin,
  Menu,
  X,
  ChevronDown,
  User,
  LogOut,
  FileText,
  LogIn,
  ShoppingCart,
  ArrowRight, // Added for dropdown icon
} from "lucide-react";
import { useCart } from '../context/CartContext';

const Navbar = ({ isAdmin, setIsAdmin }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(null);

  // --- SEARCH LOGIC START ---
  const [searchTerm, setSearchTerm] = useState("");
  const [allTests, setAllTests] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  // Database se tests fetch karna
  useEffect(() => {
    fetch("http://localhost:5000/api/tests")
      .then((res) => res.json())
      .then((data) => setAllTests(data))
      .catch((err) => console.error("Navbar Search Error:", err));
  }, []);

  // Search input change hone par filter karna
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredResults([]);
      return;
    }
    const filtered = allTests.filter((test) =>
      test.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredResults(filtered);
  }, [searchTerm, allTests]);

  // Dropdown se test select karne par action
  const handleSelectTest = (test) => {
    setSearchTerm(""); // Input clear karein
    setShowDropdown(false);
    navigate(`/tests`); // Ya fir aap direct modal open karwane ka logic bhi de sakte hain
  };
  // --- SEARCH LOGIC END ---

  useEffect(() => {
    const storedUser = localStorage.getItem("jitm_user");
    if (storedUser && storedUser !== "undefined") {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Navbar Session Error:", error);
        localStorage.removeItem("jitm_user");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jitm_user");
    localStorage.removeItem("jitm_token");
    setUser(null);
    setIsProfileOpen(false);
    navigate("/");
    window.location.reload();
  };

  const { cart } = useCart();

  return (
    <header className="w-full sticky top-0 z-[100] bg-white font-sans shadow-sm">
      {/* --- TOP STRIP --- */}
      <div className="bg-[#6449b0] text-white py-2 px-4 md:px-12 flex justify-between items-center text-[11px] font-bold">
        <div className="flex gap-6">
          <span className="flex items-center gap-1">
            <Phone size={14} /> 24x7 Support: +91 98765 43210
          </span>
          <span className="hidden md:flex items-center gap-1">
            <MapPin size={14} /> Find a Lab
          </span>
        </div>
        <div className="flex gap-4 uppercase tracking-wider">
          <Link to="/reports" className="hover:text-[#ec2c7f]">Download Report</Link>
          <span className="opacity-50">|</span>
          <Link to="/feedback" className="hover:text-[#ec2c7f]">Feedback</Link>
        </div>
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        {/* LOGO SECTION */}
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsAdmin(false)}>
          <div className="bg-gradient-to-br from-[#8c2054] to-[#ec2c7f] p-2 rounded-lg text-white shadow-lg">
            <span className="text-2xl font-black">S</span>
          </div>
          <div className="leading-tight">
            <h1 className="text-xl font-black text-[#8c2054]">JITM</h1>
            <p className="text-[8px] font-bold text-[#6449b0] tracking-[3px] uppercase">Diagnostics</p>
          </div>
        </Link>

        {/* SEARCH BAR (LOGIC INTEGRATED) */}
        <div className="hidden lg:flex items-center flex-1 max-w-sm mx-8 relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowDropdown(true);
            }}
            placeholder="Search for Tests..."
            className="w-full bg-gray-100 border-none rounded-full py-2.5 px-6 pl-12 text-sm focus:ring-2 focus:ring-[#ec2c7f] outline-none transition-all"
          />
          <Search className="absolute left-4 text-gray-400" size={18} />

          {/* DROPDOWN RESULTS */}
          {showDropdown && filteredResults.length > 0 && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-2xl z-[110] max-h-64 overflow-y-auto border border-gray-100">
              {filteredResults.map((test) => (
                <div
                  key={test._id}
                  onClick={() => handleSelectTest(test)}
                  className="p-4 hover:bg-[#fdf2f7] flex justify-between items-center cursor-pointer border-b border-gray-50 last:border-0 group"
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-sm text-[#6449b0] group-hover:text-[#ec2c7f]">{test.name}</span>
                    <span className="text-[10px] text-[#8c2054] font-black italic">₹{test.price}</span>
                  </div>
                  <ArrowRight size={14} className="text-gray-300 group-hover:text-[#ec2c7f]" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MENU LINKS */}
        <div className="hidden xl:flex items-center gap-8 text-[#6449b0] font-bold text-xs">
          <Link to="/tests" className="hover:text-[#ec2c7f] flex items-center gap-1">
            BOOK A TEST <ChevronDown size={14} />
          </Link>
          <Link to="/packages" className="hover:text-[#ec2c7f]">PACKAGES</Link>
          <Link to="/about" className="hover:text-[#ec2c7f]">ABOUT US</Link>
        </div>

        {/* --- PROFILE & ACTION BUTTONS --- */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full font-black text-[11px] text-[#6449b0] bg-[#fdf2f7] hover:shadow-md transition-all active:scale-95 group border border-[#ec2c7f]/20"
            >
              <div className="bg-white p-1.5 rounded-full shadow-sm group-hover:bg-[#ec2c7f] transition-colors">
                <User size={14} className="text-[#8c2054] group-hover:text-white" />
              </div>
              <div className="text-left hidden sm:block leading-tight">
                <p className="text-[9px] opacity-60 uppercase">{user ? "Welcome" : "Hello"}</p>
                <p className="text-[11px] font-black uppercase tracking-tight">{user ? user.name : "Guest User"}</p>
              </div>
              <ChevronDown size={14} className={`transition-transform duration-300 ${isProfileOpen ? "rotate-180" : ""}`} />
            </button>

            {/* --- PROFILE DROPDOWN --- */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-60 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-[110] animate-in fade-in slide-in-from-top-2">
                <div className="p-4 bg-gradient-to-r from-[#fdf2f7] to-white">
                  <p className="text-[10px] font-bold text-[#8c2054] opacity-70 uppercase tracking-widest">{user ? "Logged In As" : "Current Status"}</p>
                  <p className="text-sm font-black text-[#6449b0] truncate">{user ? user.name : "Welcome, Guest"}</p>
                </div>
                <hr className="border-gray-100" />
                <div className="p-2">
                  <Link to="/profile" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-4 py-3 text-[12px] font-bold text-[#6449b0] hover:bg-[#fdf2f7] rounded-xl transition-all">
                    <User size={16} className="text-[#ec2c7f]" /> My Profile
                  </Link>
                  <Link to="/reports" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 px-4 py-3 text-[12px] font-bold text-[#6449b0] hover:bg-[#fdf2f7] rounded-xl transition-all">
                    <FileText size={16} className="text-[#ec2c7f]" /> My Reports
                  </Link>
                </div>
                <hr className="border-gray-100" />
                <div className="p-2">
                  {user ? (
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-[12px] font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all">
                      <LogOut size={16} /> Logout Account
                    </button>
                  ) : (
                    <button onClick={() => { navigate("/login"); setIsProfileOpen(false); }} className="w-full flex items-center justify-center gap-2 px-4 py-3 text-[12px] font-black text-white bg-gradient-to-r from-[#8c2054] to-[#ec2c7f] rounded-xl shadow-md hover:opacity-90 transition-all active:scale-95">
                      <LogIn size={16} /> LOGIN / SIGNUP
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* CART ICON */}
          <Link to="/cart" className="relative p-2 group">
            <ShoppingCart size={24} className="text-[#6449b0] group-hover:text-[#ec2c7f] transition-colors" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#ec2c7f] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {cart.length}
              </span>
            )}
          </Link>

          {/* MOBILE TOGGLE */}
          <button className="xl:hidden text-[#6449b0]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;