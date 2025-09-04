import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/SearchBar'
// import { SearchBar, FilterComponent } from './components/SearchBar';



// import FilterComponent from './components/FilterComponent';



createRoot(document.getElementById('root')).render(
  <StrictMode>
  <App />
  {/* <SearchBar />
      <FilterComponent /> */}
  </StrictMode>,
)

// main.jsx (or wherever you're importing)
// import { SearchBar, FilterComponent } from './components/SearchBar';

// const App = () => {
//   return (
//     <div>
//       <SearchBar />
//       <FilterComponent />
//     </div>
//   );
// };

export default App;

