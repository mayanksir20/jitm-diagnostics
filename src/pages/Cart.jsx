import React, { useState } from "react";
import { useCart } from "../context/CartContext";
// ShieldCheck ko yahan add kar diya hai
import {
  Trash2,
  Tag,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  const [coupon, setCoupon] = useState("");
  const [isApplied, setIsApplied] = useState(false);

  // Subtotal Calculation
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);

  // Coupon Logic: Agar code "JITM10" hai toh 10% discount (Example)
  const discount =
    isApplied && coupon.toUpperCase() === "JITM10" ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#fcf8fa] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-[#fdf2f7] rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={40} className="text-[#ec2c7f]" />
        </div>
        <h2 className="text-2xl font-black text-[#6449b0] mb-2 uppercase italic">
          Cart is Empty
        </h2>
        <p className="text-gray-400 font-bold text-sm mb-8">
          Choose a test to start your health journey.
        </p>
        <Link
          to="/"
          className="bg-[#8c2054] text-white px-8 py-4 rounded-2xl font-black shadow-lg hover:bg-[#ec2c7f] transition-all"
        >
          BROWSE TESTS
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcf8fa] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-black text-[#6449b0] mb-12 italic tracking-tight">
          Your <span className="text-[#ec2c7f]">Health Cart</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Side: Test List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item._id}
                className="bg-white p-6 rounded-[2rem] shadow-sm flex justify-between items-center border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#fdf2f7] rounded-2xl flex items-center justify-center text-[#ec2c7f] font-black italic">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-[#6449b0] text-lg leading-tight">
                      {item.name}
                    </h4>
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">
                      Ready for Collection
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <p className="text-[#8c2054] font-black text-xl">
                    ₹{item.price}
                  </p>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Price Details & Coupon */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-t-8 border-[#8c2054] relative overflow-hidden">
              <div className="mb-6">
                <h3 className="text-xl font-black text-[#6449b0] italic flex items-center gap-2">
                  <Tag className="text-[#ec2c7f]" size={20} /> Apply Coupon
                </h3>
                <div className="mt-4 relative">
                  <input
                    type="text"
                    value={coupon}
                    placeholder="ENTER CODE (JITM10)"
                    className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#ec2c7f]/20 outline-none font-black text-xs uppercase"
                    onChange={(e) => {
                      setCoupon(e.target.value);
                      setIsApplied(false);
                    }}
                  />
                  <button
                    onClick={() => setIsApplied(true)}
                    className="absolute right-2 top-2 bg-[#6449b0] text-white px-4 py-2 rounded-xl text-[10px] font-black hover:bg-[#ec2c7f] transition-all"
                  >
                    APPLY
                  </button>
                </div>
                {isApplied && coupon.toUpperCase() === "JITM10" && (
                  <p className="text-green-500 text-[10px] font-bold mt-2 uppercase">
                    ✓ Coupon JITM10 Applied!
                  </p>
                )}
              </div>

              <div className="space-y-4 border-t border-gray-100 pt-6">
                <div className="flex justify-between text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  <span>Subtotal ({cart.length} Tests)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[11px] font-bold text-green-500 uppercase tracking-widest">
                  <span>Discount</span>
                  <span>- ₹{discount}</span>
                </div>
                <div className="flex justify-between font-black text-[#6449b0] text-2xl border-t pt-4">
                  <span>Total</span>
                  <span className="text-[#ec2c7f]">₹{total}</span>
                </div>
              </div>

              <button className="w-full mt-8 bg-[#8c2054] text-white py-5 rounded-2xl font-black shadow-lg shadow-[#8c2054]/20 hover:bg-[#ec2c7f] transition-all flex items-center justify-center gap-3 active:scale-95">
                PROCEED TO CHECKOUT <ArrowRight size={18} />
              </button>
            </div>

            <div className="bg-[#fdf2f7] p-6 rounded-[2rem] border border-[#ec2c7f]/10">
              <div className="flex gap-3">
                <ShieldCheck className="text-[#ec2c7f]" size={20} />
                <p className="text-[10px] font-bold text-[#8c2054]/60 leading-relaxed uppercase">
                  Secure checkout with SSL encryption. Your health data is 100%
                  private.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
