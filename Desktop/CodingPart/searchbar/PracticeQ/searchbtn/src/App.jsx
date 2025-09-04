// import React from "react";
// import CustomerSearch from "./customer/CustomerSearch";
// // import CustomerHeader from "./customer/CustomerHeader";
// // import Loader from "./customer/Loader";
// // import CustomerImage from "./customer/CustomerImage";
// // import Pagination from "./customer/Pagination";
// // import Rating from "./customer/Rating";

// const App = () => {
//   return (
//     <div>
      
//       <Router>
//       < CustomerSearch />
     
      
//       </Router>
//     </div>
//   );
// };

// export default App; // Ensure this line is present


import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';  // Correctly import BrowserRouter
import CustomerSearch from './customer/CustomerSearch'; // Adjust the path as necessary

const App = () => {
  return (
    <Router>
      <CustomerSearch />
      {/* Other components that require routing */}
    </Router>
  );
};

export default App;
