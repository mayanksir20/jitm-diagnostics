import React, { useState } from 'react';

const CheckoutModal = ({ test, finalPrice, isOpen, onClose, onConfirm }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', email: '' });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[100] flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        
        {/* Header */}
        <div className="bg-[#003d79] p-4 flex justify-between items-center text-white">
          <h3 className="font-bold text-lg">Complete Your Booking</h3>
          <button onClick={onClose} className="text-2xl font-black">&times;</button>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Left Side: Form */}
          <div className="p-6 flex-1 border-r border-gray-100">
            <h4 className="font-bold text-[#003d79] mb-4 uppercase text-xs tracking-widest">Patient Information</h4>
            <div className="space-y-4">
              <input 
                type="text" placeholder="Full Name" 
                className="w-full border p-3 rounded-lg text-sm outline-none focus:border-yellow-400"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="text" placeholder="Mobile Number" 
                className="w-full border p-3 rounded-lg text-sm outline-none focus:border-yellow-400"
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
              <textarea 
                placeholder="Full Address for Sample Collection" 
                className="w-full border p-3 rounded-lg text-sm outline-none focus:border-yellow-400 h-20"
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              ></textarea>
            </div>
          </div>

          {/* Right Side: Order Summary */}
          <div className="p-6 bg-gray-50 w-full md:w-72">
            <h4 className="font-bold text-[#003d79] mb-4 uppercase text-xs tracking-widest">Order Summary</h4>
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">{test.name}</span>
                <span className="font-bold">₹{test.price}</span>
              </div>
              <div className="flex justify-between text-sm text-green-600 font-bold">
                <span>Discount</span>
                <span>- ₹{test.price - finalPrice}</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-black text-[#003d79]">
                <span>Total</span>
                <span>₹{finalPrice}</span>
              </div>
            </div>

            {/* Payment Method */}
            <h4 className="font-bold text-[#003d79] mb-2 uppercase text-[10px]">Payment Method</h4>
            <div className="space-y-2 mb-6">
              <label className="flex items-center gap-2 text-xs cursor-pointer border p-2 rounded bg-white">
                <input type="radio" name="pay" defaultChecked /> Cash on Collection (COD)
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer border p-2 rounded bg-white opacity-50">
                <input type="radio" name="pay" disabled /> Online (Coming Soon)
              </label>
            </div>

            <button 
              onClick={() => onConfirm(formData)}
              className="w-full bg-[#ffcc00] text-[#003d79] font-black py-3 rounded-xl hover:shadow-lg transition-all active:scale-95"
            >
              CONFIRM BOOKING
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;