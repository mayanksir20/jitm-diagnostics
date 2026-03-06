import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#003d79] text-white pt-12 pb-6 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-blue-800 pb-10">
        <div>
          <h4 className="font-bold text-yellow-400 mb-4 text-lg">About Us</h4>
          <p className="text-sm text-gray-300">Sakshi Diagnostics is committed to accuracy and patient care since 2026.</p>
        </div>
        <div>
          <h4 className="font-bold text-yellow-400 mb-4 text-lg">Quick Links</h4>
          <ul className="text-sm space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms of Service</li>
            <li className="hover:text-white cursor-pointer">Refund Policy</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-yellow-400 mb-4 text-lg">Services</h4>
          <ul className="text-sm space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Home Sample Collection</li>
            <li className="hover:text-white cursor-pointer">Corporate Wellness</li>
            <li className="hover:text-white cursor-pointer">Health Camps</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-yellow-400 mb-4 text-lg">Contact</h4>
          <p className="text-sm text-gray-300">📧 support@sakshilab.com</p>
          <p className="text-sm text-gray-300">📍 Greater Noida, UP, India</p>
        </div>
      </div>
      <p className="text-center text-xs text-gray-400 mt-6">© 2026 Sakshi Diagnostics Ltd. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;