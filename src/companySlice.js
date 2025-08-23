import { createSlice } from "@reduxjs/toolkit";
import mockData from "./mockData";

const initialState = {
  companies: mockData,
  selectedCompany: null,
  selectedCerts: {},
};

const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    selectCompany: (state, action) => {
      state.selectedCompany = action.payload;
      state.selectedCerts = {};
    },
    toggleCert: (state, action) => {
      const certIndex = action.payload;
      state.selectedCerts[certIndex] = !state.selectedCerts[certIndex];
    },
    addCertificate: (state, action) => {
      if (state.selectedCompany !== null) {
        state.companies[state.selectedCompany].Certificates.push(action.payload);
      }
    },
    deleteCertificates: (state) => {
      if (state.selectedCompany !== null) {
        state.companies[state.selectedCompany].Certificates =
          state.companies[state.selectedCompany].Certificates.filter(
            (_, idx) => !state.selectedCerts[idx]
          );
        state.selectedCerts = {};
      }
    },
  },
});

export const { selectCompany, toggleCert, addCertificate, deleteCertificates } =
  companySlice.actions;

export default companySlice.reducer;
