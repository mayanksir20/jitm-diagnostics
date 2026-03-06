import React from 'react';

const TestCard = ({ test, onBook, discountMultiplier }) => {
  const finalPrice = (test.price * discountMultiplier).toFixed(0);
  const hasCoupon = discountMultiplier < 1;

  return (
    <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 group relative">
      {/* Pink Discount Badge */}
      {hasCoupon && (
        <div className="absolute top-4 right-4 bg-[#ec2c7f] text-white text-[10px] font-black px-3 py-1 rounded-full z-10 shadow-lg animate-bounce">
          10% OFF
        </div>
      )}

      <div className="p-8">
        <div className="w-14 h-14 bg-[#fdf2f7] rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
          <span style={{ color: '#8c2054' }}>🩸</span>
        </div>
        
        <h3 className="text-xl font-bold text-[#6449b0] mb-2 group-hover:text-[#8c2054] transition-colors">
          {test.name}
        </h3>
        
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          Get accurate results with our advanced diagnostic technology.
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-[10px] font-bold text-[#8c2054] bg-[#fdf2f7] px-2 py-1 rounded-md tracking-tighter uppercase">NABL Accredited</span>
        </div>
      </div>

      <div className="px-8 py-6 bg-gray-50 flex items-center justify-between border-t border-gray-100">
        <div>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Investment</span>
          <div className="flex items-center gap-2">
            {hasCoupon && <strike className="text-gray-300 text-sm">₹{test.price}</strike>}
            <span className="text-2xl font-black text-[#8c2054]">₹{finalPrice}</span>
          </div>
        </div>
        
        <button 
          onClick={() => onBook(test, finalPrice)}
          className="bg-[#6449b0] hover:bg-[#ec2c7f] text-white p-3 rounded-2xl transition-all shadow-lg active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  );
};

export default TestCard;