// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../feature/counter/counter-slice";
import authReducer from "../feature/auth/userauth.jsx"; // ✅ correct import

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer, // ✅ fixed typo (was authredu)
  },
});
