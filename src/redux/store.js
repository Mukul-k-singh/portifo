import { configureStore, createSlice } from '@reduxjs/toolkit';

// ===== Theme Slice =====
const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    isDark: true,
    activeSection: 'hero',
    isNavOpen: false,
  },
  reducers: {
    toggleTheme: (state) => {
      state.isDark = !state.isDark;
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
    setNavOpen: (state, action) => {
      state.isNavOpen = action.payload;
    },
  },
});

export const { toggleTheme, setActiveSection, setNavOpen } = themeSlice.actions;

// ===== Store Configuration =====
const store = configureStore({
  reducer: {
    theme: themeSlice.reducer,
  },
});

export default store;
