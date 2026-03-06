import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { useCart } from "../context/CartContext";
import {
  Search,
  MapPin,
  Activity,
  ShieldCheck,
  Clock,
  ArrowRight,
  X,
} from "lucide-react";

// Swiper Styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import Slider1 from "../image/Slider (1).avif";
import Slider2 from "../image/Slider (2).jpeg";
import Slider3 from "../image/Slider (3).jpg";
import Slider4 from "../image/Slider (4).jpeg";

import BloodTest from "../image/blood-test.png";
import Diabetes from "../image/Diabetes-test.png";
import Heart from "../image/Heart-test.png";
import Vitamins from "../image/Vitamins-test.png";
import FullBody from "../image/FullBody-test.png";
import Covid from "../image/Covid-test.png";

const Home = () => {
  // --- Logic for Search & Find ---
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [allTests, setAllTests] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);

  // Fetching tests from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/tests")
      .then((res) => res.json())
      .then((data) => setAllTests(data))
      .catch((err) =>
        console.log("Backend not connected, using dummy logic", err),
      );
  }, []);

  // Filtering results as user types
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredResults([]);
      return;
    }
    const filtered = allTests.filter((test) =>
      test.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
    setFilteredResults(filtered);
  }, [searchTerm, allTests]);

  const handleFindNow = () => {
    if (filteredResults.length > 0) {
      setSelectedTest(filteredResults[0]);
      setShowDropdown(false);
    } else {
      alert("No test found! Please try another name.");
    }
  };

  const sliderImages = [Slider1, Slider2, Slider3, Slider4];
  return (
    <div className="bg-[#fcf8fa]">
      {/* --- HERO SECTION: SLIDER LEFT + SEARCH RIGHT --- */}
      <div className="relative bg-[#6449b0] overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#8c2054] skew-x-[-15deg] translate-x-32 hidden lg:block"></div>

        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* LEFT SIDE: IMAGE SLIDER */}
            <div className="lg:col-span-7 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 h-[350px] md:h-[450px]">
              <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                autoplay={{ delay: 4000 }}
                pagination={{ clickable: true }}
                loop={true}
                className="h-full w-full"
              >
                {sliderImages.map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="relative h-full w-full">
                      <img
                        src={img}
                        className="w-full h-full object-cover"
                        alt="Slide"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
                        <h2 className="text-3xl font-black italic">
                          Advanced Diagnostic Solutions
                        </h2>
                        <p className="opacity-80 text-sm font-bold uppercase tracking-widest">
                          Trusted by Experts, Chosen by Millions
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* RIGHT SIDE: QUICK BOOKING BOX */}
            <div className="lg:col-span-5">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-t-8 border-[#ec2c7f] relative">
                <div className="mb-6">
                  <h3 className="text-2xl font-black text-[#6449b0] italic flex items-center gap-2">
                    <Activity className="text-[#ec2c7f]" /> Quick Booking
                  </h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                    Book Blood Tests & Health Packages
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="relative group">
                    <Search
                      className="absolute left-4 top-4 text-gray-300 group-focus-within:text-[#ec2c7f] transition-colors"
                      size={20}
                    />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setShowDropdown(true);
                      }}
                      placeholder="Search for tests (e.g. CBC, Lipid Profile)"
                      className="w-full p-4 pl-12 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#ec2c7f]/20 focus:bg-white outline-none font-bold transition-all"
                    />

                    {/* SEARCH DROPDOWN */}
                    {showDropdown && filteredResults.length > 0 && (
                      <div className="absolute w-full mt-2 bg-white rounded-2xl shadow-2xl z-[100] max-h-60 overflow-y-auto border border-gray-100">
                        {filteredResults.map((test) => (
                          <div
                            key={test._id}
                            onClick={() => {
                              setSelectedTest(test);
                              setSearchTerm(test.name);
                              setShowDropdown(false);
                            }}
                            className="p-4 hover:bg-gray-50 flex justify-between items-center cursor-pointer border-b last:border-0"
                          >
                            <span className="font-bold text-sm text-[#6449b0]">
                              {test.name}
                            </span>
                            <ArrowRight size={14} className="text-[#ec2c7f]" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                      <MapPin
                        className="absolute left-4 top-4 text-[#ec2c7f]"
                        size={20}
                      />
                      <select className="w-full p-4 pl-12 bg-gray-50 rounded-2xl border-none outline-none font-bold appearance-none cursor-pointer hover:bg-gray-100 transition-colors">
                        <option>Greater Noida</option>
                        <option>Delhi NCR</option>
                      </select>
                      <div className="absolute right-4 top-5 pointer-events-none">
                        <ArrowRight
                          size={14}
                          className="rotate-90 text-gray-400"
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleFindNow}
                      className="bg-[#8c2054] hover:bg-[#ec2c7f] text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-[#8c2054]/20 transition-all active:scale-95 whitespace-nowrap"
                    >
                      FIND NOW
                    </button>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
                  <div className="text-center">
                    <p className="text-lg font-black text-[#6449b0]">10L+</p>
                    <p className="text-[9px] font-bold text-gray-400 uppercase">
                      Happy Patients
                    </p>
                  </div>
                  <div className="text-center border-l border-gray-100">
                    <p className="text-lg font-black text-[#6449b0]">500+</p>
                    <p className="text-[9px] font-bold text-gray-400 uppercase">
                      Expert Tests
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- ICON CATEGORIES --- */}
      <div className="max-w-7xl mx-auto -mt-8 relative z-20 px-6">
        <div className="bg-white rounded-[2rem] shadow-xl p-8 grid grid-cols-3 md:grid-cols-6 gap-6 border border-gray-100">
          {[
            { n: "Blood Test", i: BloodTest },
            { n: "Diabetes", i: Diabetes },
            { n: "Heart", i: Heart },
            { n: "Vitamins", i: Vitamins },
            { n: "Full Body", i: FullBody },
            { n: "COVID-19", i: Covid },
          ].map((cat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center group cursor-pointer"
            >
              {/* Circle Container */}
              <div className="w-16 h-16 rounded-full bg-[#fdf2f7] flex items-center justify-center group-hover:bg-[#ec2c7f] transition-all shadow-sm overflow-hidden p-3">
                <img
                  src={cat.i}
                  alt={cat.n}
                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition-all"
                />
              </div>

              {/* Text */}
              <span className="mt-3 text-[10px] font-black text-[#6449b0] uppercase text-center group-hover:text-[#ec2c7f]">
                {cat.n}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* --- SERVICES SECTION --- */}
      <div className="max-w-7xl mx-auto py-20 px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-[#6449b0] italic">
            Precision Diagnostics for{" "}
            <span className="text-[#8c2054]">Better Living.</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#ec2c7f] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              t: "Home Collection",
              d: "Accurate testing from the comfort of your home by certified experts.",
              i: <Activity className="text-[#ec2c7f]" size={28} />,
            },
            {
              t: "Digital Reports",
              d: "Secure, encrypted reports delivered via WhatsApp within 24 hours.",
              i: <ShieldCheck className="text-[#ec2c7f]" size={28} />,
            },
            {
              t: "Expert Pathologists",
              d: "Detailed consultation and insights from our MD Pathology team.",
              i: <Clock className="text-[#ec2c7f]" size={28} />,
            },
          ].map((s, idx) => (
            <div
              key={idx}
              className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-transparent hover:border-[#ec2c7f]/20 transition-all group hover:-translate-y-2"
            >
              <div className="bg-[#fdf2f7] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                {s.i}
              </div>
              <h3 className="font-black text-[#6449b0] text-xl mb-3 italic">
                {s.t}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {s.d}
              </p>
              <Link
                to="/tests"
                className="text-[#8c2054] font-black text-[10px] flex items-center gap-2 uppercase tracking-widest hover:text-[#ec2c7f]"
              >
                Book Now <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* --- TEST DETAIL MODAL --- */}
      {selectedTest && (
        <div className="fixed inset-0 bg-black/60 z-[1000] flex items-center justify-center p-6 backdrop-blur-md">
          <div className="bg-white rounded-[3rem] w-full max-w-lg p-10 relative shadow-2xl border-t-[12px] border-[#ec2c7f]">
            <button
              onClick={() => setSelectedTest(null)}
              className="absolute right-8 top-8 text-gray-400 hover:text-[#8c2054]"
            >
              <X size={28} />
            </button>
            <span className="bg-[#fdf2f7] text-[#ec2c7f] px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
              Quick View
            </span>
            <h2 className="text-3xl font-black text-[#6449b0] mt-4 mb-2 italic">
              {selectedTest.name}
            </h2>
            <div className="bg-gray-50 p-6 rounded-2xl my-6">
              <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-2">
                Total Payable
              </p>
              <p className="text-[#ec2c7f] text-4xl font-black">
                ₹{selectedTest.price}
              </p>
            </div>
            <button
              onClick={() => {
                addToCart(selectedTest);
                setSelectedTest(null);
                setSearchTerm("");
              }}
              className="w-full bg-[#8c2054] text-white py-5 rounded-2xl font-black shadow-xl hover:bg-[#ec2c7f] transition-all flex items-center justify-center gap-3 uppercase"
            >
              Add to Cart & Book <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}

      {/* --- DOWNLOAD BANNER --- */}
      <div className="bg-gradient-to-br from-[#6449b0] to-[#8c2054] py-16 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 text-white">
          <div className="md:w-1/2">
            <span className="bg-white/10 px-4 py-1 rounded-full text-[10px] font-black tracking-[4px] uppercase border border-white/20">
              Mobile App
            </span>
            <h2 className="text-4xl md:text-5xl font-black mt-6 mb-4">
              Your Health, <br /> In Your Pocket.
            </h2>
            <p className="text-lg opacity-80 mb-10 font-medium">
              Download the JITM app to track history and get live updates.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 border border-white/10 hover:bg-gray-900 transition-all">
                <div className="text-right leading-none">
                  <p className="text-[10px] opacity-60">GET IT ON</p>
                  <p className="text-lg">Google Play</p>
                </div>
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="w-56 h-[400px] bg-white rounded-[3rem] border-[10px] border-black/10 shadow-2xl relative rotate-3 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-[#ec2c7f] to-[#8c2054] flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 bg-white rounded-2xl mb-4 flex items-center justify-center text-[#8c2054] text-3xl font-black">
                  S
                </div>
                <p className="text-white font-black">JITM Diagnostics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
