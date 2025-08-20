import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { AddProfile,UpdateProfile } from './managerApi';

const initialState = {
  status: 'idle',
  data:{}
};

export const AddProfileAsync = createAsyncThunk(
  'manager/AddProfile',
  async (data) => {
    const response = await AddProfile(data);
    return response.data;
  }
);

export const UpdateProfileAsync = createAsyncThunk(
  'manager/UpdateProfile',
  async (update) => {
      console.log("idr to aya ",update)

    const response = await UpdateProfile(update);
    return response.data;
  }
);



export const managerSlice = createSlice({
  name: 'manager',
  initialState,
  reducers: {
   
  },
  extraReducers: (builder) => {
    builder
      .addCase(AddProfileAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(AddProfileAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.data = action.payload
      })
      .addCase(UpdateProfileAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(UpdateProfileAsync.fulfilled, (state, action) => {
        state.status = 'idle';
      })
       
  },
});


// export const selectAllProducts = (state) => state.product.products;
// export const selectBrands = (state) => state.product.brands;
// export const selectCategories = (state) => state.product.categories;
// export const selectProductById = (state) => state.product.selectedProduct;
export const selectProfileData = (state) => state.manager.data;

// export const selectTotalItems = (state) => state.product.totalItems;

export default managerSlice.reducer;
