const { createSlice } = require("@reduxjs/toolkit");

const initialState = {
  user: null,
  token: null,
  role: null,
  isAuthenticated: false,
  isHydrated: false, // 👈 to track if hydration finished
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.role = action.payload.role;
      state.isAuthenticated = true;
      state.isHydrated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
      state.isHydrated = true;
      sessionStorage.clear(); // clear storage on logout
    },
    hydrateAuth: (state) => {
      const user = JSON.parse(sessionStorage.getItem("user"));
      const token = sessionStorage.getItem("token");

      state.user = user || null;
      state.token = token || null;
      state.role = user?.role || null;
      state.isAuthenticated = !!token;
      state.isHydrated = true; // important (prevents false "Please login")
    },
    
  },
});

export const { setUser, logout, hydrateAuth } = authSlice.actions;
export default authSlice.reducer;
