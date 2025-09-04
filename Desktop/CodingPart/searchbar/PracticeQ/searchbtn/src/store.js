import { configureStore } from '@reduxjs/toolkit'; // or any store setup you're using
import rootReducer from './reducers'; // Adjust as needed for your setup

const store = configureStore({
  reducer: rootReducer, // or any other configuration
});

export default store; // Make sure you're exporting the store as default
