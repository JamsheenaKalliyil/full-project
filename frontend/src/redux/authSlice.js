import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",

 initialState: {
  user: null,
   users:[],
   token:localStorage.getItem('token') || null

},

  reducers: {
    signUp(state, action) {
      state.users.push(action.payload)
     
    },

    signIn(state, action) {
      state.user = action.payload;

      state.token=action.payload.token
    },

    signOut(state) {
      state.user = null;
      state.token=null;
      localStorage.removeItem("token");
    },
    viewUsers(state,action){
       state.users=action.payload;
    }
   
  },
});

export const {
  signUp,
  signIn,
  signOut,
  viewUsers,
} = authSlice.actions;

export default authSlice.reducer;