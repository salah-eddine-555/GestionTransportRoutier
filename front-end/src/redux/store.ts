 import { configureStore, createSlice } from "@reduxjs/toolkit";


// creation d'un slice pour les trajet 
export const trajetSlice = createSlice({
    name: 'trajetSlice',
    initialState: [],
    reducers: {
        getData: (state: any, action: any) => {
            return action.payload;
        }
    }
})

export const {getData} = trajetSlice.actions;



// creation d'un store ; ici on configuer les slices  le store
export const store = configureStore({
    reducer: {
        trajetSlice: trajetSlice.reducer
    }
}
    
)