// src/reducers.js

import { combineReducers } from 'redux';

// Example of a simple reducer
const userReducer = (state = { user: null }, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    default:
      return state;
  }
};

// Combine reducers (if you have multiple reducers)
const rootReducer = combineReducers({
  user: userReducer, // Example reducer for user
});

export default rootReducer;
