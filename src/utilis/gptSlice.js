import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
  name: "gpt",
  initialState: {
    showGptSearch: true,
    languageValue:"English"
  },
  reducers: {
    gptSearch: (state) => {
      state.showGptSearch = !state.showGptSearch;
    },
    setlanguege:(state,actions)=>{
        state.languageValue=actions.payload
    }
  },
});

export const { gptSearch ,setlanguege} = gptSlice.actions;

export default gptSlice.reducer;