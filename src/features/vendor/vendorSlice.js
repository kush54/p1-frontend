// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
// import {AddVendor,toggleVendorStatus} from "./vendorApi"

// const initialState = {
//   status: 'idle',
//   pos:null
// };

// export const AddVendorAsync = createAsyncThunk(
//   'vendor/AddVendor',
//   async (vendor) => {
//     const response = await AddVendor(vendor);
//     return response.data;
//   }
// );

// export const toggleVendorStatusAsync = createAsyncThunk(
//   'vendor/AddVendor',
//   async (vendor) => {
//     const response = await AddVendor(vendor);
//     return response.data;
//   }
// );

// export const vendorSlice = createSlice({
//   name: 'vendor',
//   initialState,
//   reducers: {

//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(AddVendorAsync.pending, (state) => {
//         state.status = 'loading';
//       })
//       .addCase(AddVendorAsync.fulfilled, (state, action) => {
//         state.status = 'idle';
//         state.pos = "inactive"
//       })
//   },
// });

// export const selectPos = (state) => state.vendor.pos;

// export default vendorSlice.reducer;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AddVendor, makeChangeVendorStatus,toggleVendorProduct } from "./vendorApi";

const initialState = {
  status: "idle",
  pos: null,
  id: null,
};

// Add Vendor
export const AddVendorAsync = createAsyncThunk(
  "vendor/AddVendor",
  async (vendor) => {
    const response = await AddVendor(vendor);
    return response; // response already has the doc
  }
);

export const toggleVendorProductAsync = createAsyncThunk(
  "vendor/toggleVendorProduct",
  async (data) => {
    const response = await toggleVendorProduct(data);
    return response; // response already has the doc
  }
);

// Make Change Vendor Status
export const makeChangeVendorStatusAsync = createAsyncThunk(
  "vendor/makeChangeVendorStatus",
  async ({ influencerId, vendorId }) => {
    console.log("idr", vendorId, influencerId);

    const response = await makeChangeVendorStatus(influencerId, vendorId);
    return response;
  }
);

export const vendorSlice = createSlice({
  name: "vendor",
  initialState: {
    status: "idle",
    pos: null,
  },
  reducers: {
    setPos: (state, action) => {
      state.pos = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add Vendor
      .addCase(AddVendorAsync.pending, (state) => {
        state.status = "loading";
      })
      .addCase(AddVendorAsync.fulfilled, (state, action) => {
        state.status = "idle";
        state.pos = "inactive"; // or set based on backend response
        console.log(action.payload.vendor._id);
        localStorage.setItem("vendorId",action.payload.vendor._id)
        localStorage.setItem("InfluencerId",action.payload.InfluencerId)
        console.log(action.payload.InfluencerId)
        state.id = action.payload.vendor._id
      })

      // Make Change Vendor Status
      .addCase(makeChangeVendorStatusAsync.pending, (state) => {
        state.status = "loading";
      })
      .addCase(makeChangeVendorStatusAsync.fulfilled, (state, action) => {
        state.status = "idle";
        console.log(action.payload.vendor);
        state.pos = action.payload.vendor.inactive;

        console.log(state.pos);
      })
      .addCase(toggleVendorProductAsync.pending, (state) => {
        state.status = "loading";
      })
      .addCase(toggleVendorProductAsync.fulfilled, (state, action) => {
        state.status = "idle";
        console.log(action.payload);
      });
  },
});
export const { setPos } = vendorSlice.actions;

export const selectPos = (state) => state.vendor.pos;
export const selectVid = (state) => state.vendor.id;
export default vendorSlice.reducer;
