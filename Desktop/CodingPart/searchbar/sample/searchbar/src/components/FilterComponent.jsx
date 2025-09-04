// import { useState } from 'react';

// const FilterComponent = () => {
//   // State to manage filter visibility and selected filters
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [selectedFilters, setSelectedFilters] = useState({
//     price: null,
//     brand: [],
//     rating: null,
//   });

//   // Available filter options
//   const priceOptions = [
//     { label: 'Under ₹500', value: 'under_500' },
//     { label: '₹500 - ₹1000', value: '500_1000' },
//     { label: '₹1000 - ₹2000', value: '1000_2000' },
//     { label: 'Above ₹2000', value: 'above_2000' },
//   ];

//   const brandOptions = ['Nike', 'Adidas', 'Puma', 'Reebok'];

//   const ratingOptions = [1, 2, 3, 4, 5];

//   // Toggle the visibility of the filter options
//   const toggleFilter = () => {
//     setIsFilterOpen(!isFilterOpen);
//   };

//   // Handle price filter change
//   const handlePriceChange = (event) => {
//     setSelectedFilters({
//       ...selectedFilters,
//       price: event.target.value,
//     });
//   };

//   // Handle brand filter change
//   const handleBrandChange = (event) => {
//     const brand = event.target.value;
//     setSelectedFilters((prevFilters) => {
//       const updatedBrands = prevFilters.brand.includes(brand)
//         ? prevFilters.brand.filter((b) => b !== brand) // Deselect if already selected
//         : [...prevFilters.brand, brand]; // Add brand if not already selected

//       return {
//         ...prevFilters,
//         brand: updatedBrands,
//       };
//     });
//   };

//   // Handle rating filter change
//   const handleRatingChange = (event) => {
//     setSelectedFilters({
//       ...selectedFilters,
//       rating: Number(event.target.value),
//     });
//   };

//   // Reset all filters
//   const resetFilters = () => {
//     setSelectedFilters({
//       price: null,
//       brand: [],
//       rating: null,
//     });
//   };

//   return (
//     <div className="p-4">
//       {/* Filter Button */}
//       <button
//         onClick={toggleFilter}
//         className="bg-blue-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-blue-700 transition"
//       >
//         Filter
//       </button>

//       {/* Filter Options Panel */}
//       {isFilterOpen && (
//         <div className="mt-4 bg-white p-4 rounded-lg shadow-lg">
//           {/* Price Filter */}
//           <div className="mb-4">
//             <h3 className="font-semibold text-lg">Price</h3>
//             <div className="space-y-2">
//               {priceOptions.map((option) => (
//                 <label key={option.value} className="block">
//                   <input
//                     type="radio"
//                     name="price"
//                     value={option.value}
//                     checked={selectedFilters.price === option.value}
//                     onChange={handlePriceChange}
//                     className="mr-2"
//                   />
//                   {option.label}
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* Brand Filter */}
//           <div className="mb-4">
//             <h3 className="font-semibold text-lg">Brand</h3>
//             <div className="space-y-2">
//               {brandOptions.map((brand) => (
//                 <label key={brand} className="block">
//                   <input
//                     type="checkbox"
//                     value={brand}
//                     checked={selectedFilters.brand.includes(brand)}
//                     onChange={handleBrandChange}
//                     className="mr-2"
//                   />
//                   {brand}
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* Rating Filter */}
//           <div className="mb-4">
//             <h3 className="font-semibold text-lg">Rating</h3>
//             <div className="space-y-2">
//               {ratingOptions.map((rating) => (
//                 <label key={rating} className="block">
//                   <input
//                     type="radio"
//                     name="rating"
//                     value={rating}
//                     checked={selectedFilters.rating === rating}
//                     onChange={handleRatingChange}
//                     className="mr-2"
//                   />
//                   {rating} Stars
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* Reset Filters Button */}
//           <div className="mt-4">
//             <button
//               onClick={resetFilters}
//               className="bg-gray-300 text-gray-700 py-2 px-4 rounded-md shadow-md hover:bg-gray-400 transition"
//             >
//               Reset Filters
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Display Selected Filters */}
//       <div className="mt-4">
//         <h4 className="font-semibold text-lg">Selected Filters:</h4>
//         <p>Price: {selectedFilters.price || 'None'}</p>
//         <p>Brand: {selectedFilters.brand.length > 0 ? selectedFilters.brand.join(', ') : 'None'}</p>
//         <p>Rating: {selectedFilters.rating || 'None'}</p>
//       </div>
//     </div>
//   );
// };


// export default FilterComponent