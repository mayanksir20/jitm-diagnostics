import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TestCard from '../components/TestCard';
import CheckoutModal from '../components/CheckoutModal';

const Tests = () => {
  const [tests, setTests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTest, setSelectedTest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/api/tests').then(res => setTests(res.data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <h2 className="text-3xl font-black text-[#8c2054]">Available Tests</h2>
        <input 
          type="text" placeholder="Search tests..." 
          className="border-2 border-[#fdf2f7] p-4 rounded-2xl w-full md:w-96 outline-none focus:border-[#ec2c7f]"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {tests.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase())).map(test => (
          <TestCard key={test._id} test={test} onBook={(t) => { setSelectedTest(t); setIsModalOpen(true); }} discountMultiplier={1} />
        ))}
      </div>

      {selectedTest && (
        <CheckoutModal 
          test={selectedTest} 
          finalPrice={selectedTest.price} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onConfirm={() => alert("Booking Sent!")} 
        />
      )}
    </div>
  );
};

export default Tests;