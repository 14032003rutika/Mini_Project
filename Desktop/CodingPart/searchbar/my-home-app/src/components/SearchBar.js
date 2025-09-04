import React from 'react';
import Link from 'next/link';

const Searchbar = () => {
  const searchOptions = [
    {
      label: 'Search by Name',
      icon: (
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0"></path>
        </svg>
      ),
      href: '/search-by-name',
    },
    {
      label: 'Search by Pincode',
      icon: (
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a3 3 0 01-4.243 0l-4.243-4.243a3 3 0 010-4.243m4.243 4.243L13.414 7.146a3 3 0 014.243 0l4.243 4.243a3 3 0 010 4.243z"></path>
        </svg>
      ),
      href: '/search-by-pincode',
    },
    {
      label: 'Search by Address',
      icon: (
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m4 0h1m2 0h1m1 0h1"></path>
        </svg>
      ),
      href: '/search-by-address',
    },
  ];

  return (
    <div className="bg-gray-100 p-4 rounded-md">
      <div className="flex items-center justify-between">
        <div className="flex space-x-4">
          {searchOptions.map((option) => (
            <Link key={option.label} href={option.href}>
              <a className="flex items-center text-gray-700 hover:text-blue-500">
                {option.icon}
                {option.label}
              </a>
            </Link>
          ))}
        </div>
        <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">Search</button>
      </div>
    </div>
  );
};

export default Searchbar;