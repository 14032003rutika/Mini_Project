//import { configureStore } from '@reduxjs/toolkit';
//import brandSliceReducer from './slices/brand';
//import categorySliceReducer from './slices/category';
//import customerSliceReducer from './slices/customer';
//import userSliceReducer from './slices/authSlice';
//import stockSliceReducer from './slices/stock';

// const store = configureStore({
//   reducer: {
//     brand: brandSliceReducer,
//     category: categorySliceReducer,
//     customer: customerSliceReducer,
//     stock: stockSliceReducer,
//     auth: userSliceReducer,
//   },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware({
//       serializableCheck: false, // Disables the serializable state invariant middleware
//     }),
//   devTools: true,
// });

// export default store;


// store.js

import { configureStore } from '@reduxjs/toolkit'; // or any store setup you're using
import rootReducer from './reducers'; // Adjust as needed for your setup

const store = configureStore({
  reducer: rootReducer, // or any other configuration
});

export default store; // Make sure you're exporting the store as default


// // reducers.js

// import { combineReducers } from 'redux';

// const rootReducer = combineReducers({
//   // Your reducers will go here
// });

// export default rootReducer;
