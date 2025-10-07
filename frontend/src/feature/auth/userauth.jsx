// src/features/auth/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

// ✅ Safe parse helper
const getUserFromStorage = () => {
  try {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  } catch (err) {
    console.error("Error parsing user from localStorage", err);
    return null;
  }
};

const storedUser = getUserFromStorage();

const initialState = {
  user: storedUser,
  isAuthenticated: !!storedUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;   // just the user object
      console.log(action.payload);
    //   console.log(user);
      state.isAuthenticated = true;
      localStorage.setItem("user", JSON.stringify(action.payload)); // store safely
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("user");
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
