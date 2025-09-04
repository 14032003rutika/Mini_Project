'use client'
import React from 'react';
import Image from 'next/image';
//import { useNavigate } from "react-router-dom";
//import { useParams } from "react-router-dom";

const Searchbar = () => {
  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-sm">
      <div className="flex justify-between items-center">
       
        <div className="flex space-x-4">
          <div className="flex items-center">
            <Image src="./location-icon.svg" alt="Search Icon" width={20} height={20} />
            <input type="text" placeholder="Users" className="border border-gray-300 rounded-md px-3 py-1 ml-2" />
          </div>

          <div className="flex items-center">
            <Image src="/location-icon.svg" alt="Location Icon" width={20} height={20} />
            <input type="text" placeholder="Categories" className="border border-gray-300 rounded-md px-3 py-1 ml-2" />
          </div>

          <div className="flex items-center">
            <Image src="/address-icon.svg" alt="Address Icon" width={20} height={20} />
            <input type="text" placeholder="Products" className="border border-gray-300 rounded-md px-3 py-1 ml-2" />
          </div>

          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-4 rounded-md">
            Search
          </button>
          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-4 rounded-full">
            Filter
          </button>
        </div>
      </div>
      
    </div>
   
  );
};
  
  export default Searchbar;
  
  
  
