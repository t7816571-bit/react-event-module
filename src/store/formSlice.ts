import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentStep: 1,
  step1Data: {},
  step2Data: {},
  step3Data: {},
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    saveStep1(state, action) {
      state.step1Data = action.payload;
      state.currentStep = 2;
    },
    saveStep2(state, action) {
      state.step2Data = action.payload;
      state.currentStep = 3;
    },
    saveStep3(state, action) {
      state.step3Data = action.payload;
    },
    resetForm() {
      return initialState;
    },
  },
});

export const {
  saveStep1,
  saveStep2,
  saveStep3,
  resetForm,
} = formSlice.actions;

export default formSlice.reducer;
