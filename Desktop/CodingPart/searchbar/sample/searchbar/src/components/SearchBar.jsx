// 'use client'

// import React from "react"
// import AiOutLineSearch from './AiOutLineSearch';
// import { FaSearch } from 'react-icons/fa'; // Import the search icon
// import { useState } from "react"
// import { words } from '../lib/data'



// const SearchBar = () => {

//     const [activeSearch, setActiveSearch] = useState([])

//     const handleSearch = (e) => {
//         if(e.target.value == ''){
//             return false
//         }
//         setActiveSearch(word.filter(w => w.includes(e.target.value)).slice(0,8))
//     }

//     return (
       
//         <form className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800'>
        
//             <div className="relative">
//                 <input type="search" placeholder="Product | Categories | Seller" className="w-full p-4 rounded-full bg-slate-800 " onChange={(e) => handleSearch(e)} />
//                 <button className="
//                 absolute right-1 top-1/2 -translate-y-1/2 p-4 bg-slate-900 rounded-full ">

//                 <AiOutLineSearch />
//                 <FaSearch />
              
//                 </button>
                
               
//             </div>
//             {
//                 activeSearch.length > 0 && (
//             <div className="absolute top-20 p-4 bg-slate-800 text-white w-full rounded-xl left-1/2 -translate-x-1/2 flex-col gap-2 ">
           
//            {
//             activeSearch.map(s => (
//                 <span>(s)</span>
//             ))
//            }
//             </div>
           
//                 )
// }

//         </form>
        
        
//     )
// }

  


//   export default SearchBar;


// import React, { useState } from 'react';
// import { MdOutlinePerson2, MdOutlineBrandingWatermark } from 'react-icons/md';
// import { FaSearch } from "react-icons/fa";
// import { Link, useNavigate } from 'react-router-dom';


// const SearchBox = ({ title, sellerId }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const navigate = useNavigate();
//   const path = window.location.pathname;

//   const submitHandler = (e) => {
//     e.preventDefault();
//     const trimmedSearchTerm = searchTerm.trim();

//     if (trimmedSearchTerm) {
//       if (path.includes(`/admin/seller/all-customers/${sellerId}`)) {
//         navigate(`/admin/seller/all-customers/${sellerId}?searchTerm=${trimmedSearchTerm}`);
//       } else if (path.includes(`/admin/seller/brand/${sellerId}`)) {
//         navigate(`/admin/seller/brand/${sellerId}?searchTerm=${trimmedSearchTerm}`);
//       } else {
//         navigate(`/admin/seller/${sellerId}`);
//       }
//     } else {
//       if (path.includes(`/admin/seller/all-customers/${sellerId}`)) {
//         navigate(`/admin/seller/all-customers/${sellerId}`);
//       } else if (path.includes(`/admin/seller/brand/${sellerId}`)) {
//         navigate(`/admin/seller/brand/${sellerId}`);
//       } else {
//         navigate(`/admin/seller/${sellerId}`);
//       }
//     }
//   };

//   return (
//     <>
//     {/* {title !== 'Customers Info' && (
//       <div className='flex ml-14 md:ml-0 lg:ml-0 justify-center lg:justify-end md:justify-end font-poppins'>
//         <Link
//           to={`/admin/seller/${sellerId}/brand/size`}
//           className=' no-underline bg-crimson text-white p-2 rounded-lg  text-center hover:bg-neutral-200 hover:text-black lg:mt-8 md:mt-8 mt-2 mr-14'
//         >
//           Add New Brand
//         </Link>

//       </div>
//     )} */}


//       <div className="flex flex-col md:flex-row items-center md:mt-12 mt-2  lg:mt-12 ml-8 mb-10 justify-between">
//         <div className="flex items-center lg:text-[17px] md:text-[16px] font-light p-0 bg-transparent rounded font-poppins ml-4 ">
//           {title === 'Customers Info' ? <MdOutlinePerson2 className="w-6 h-6 " /> : <MdOutlineBrandingWatermark className="w-6 h-6" />}

//           <span className="underline ml-2 py-4 mr-10 lg:mr-0 md:mr-0">{title}</span>
//         </div>
//         <form onSubmit={submitHandler} className="flex gap-1 mr-6">
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder="Search"
//             className="p-2 h-8 outline outline-black outline-1 rounded-lg w-48 focus:outline-crimson focus:outline-2"
//           />
//           <button
//             type="submit"
//             className="bg-transparent cursor-pointer hover:bg-neutral-200"
//           >
//             <FaSearch className="text-xl ml-2 text-black" />
//           </button>
//         </form>
//       </div>
//     </>
//   );
// };

// export default SearchBox;
