// import { createSlice } from "@reduxjs/toolkit" ;




// const companySlice = createSlice({
//     name:"company",
//     initialState:{singleCompany:null,

//     },

//     reducers:{
//         // actions
//         setSingleCompany:(state,action)=>{
//             state.singleCompany= action.payload;
//         }
//     }
// });
// export const {setSingleCompany}= companySlice.actions;
// export default companySlice.reducer;





import { createSlice } from "@reduxjs/toolkit";

const companySlice = createSlice({
    name: "company",
    initialState: { singleCompany: null },
    companies:[],
    searchCompanyBtText:"",
    reducers: {
        // actions
        setSingleCompany: (state, action) => {
            state.singleCompany = action.payload;
        },
        setCompanies:(state,action)=>{
            state.companies = action.payload;
        },
        setSearchCompanyByText:(state, action)=>{
            state.searchCompanyBtText= action.payload;
        }
    }, // <-- Missing closing parenthesis issue
}); // Ensure proper closure of createSlice

export const { setSingleCompany, setCompanies, setSearchCompanyByText } = companySlice.actions;
export default companySlice.reducer;
