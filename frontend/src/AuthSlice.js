import {createAsyncThunk ,createSlice} from '@reduxjs/toolkit'
import axiosClint from './utils/AxiosClint.js'


export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData ,{rejectWithValue})=>{
    try{
      const response = await axiosClint.post('/user/register',userData)
      return response.data.user
    }catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong" }
      );
     }
  }
)

export const loginUser = createAsyncThunk(
   'auth/login',
  async (credentials ,{rejectWithValue})=>{
    try{
      const response = await axiosClint.post('/user/login',credentials)
      return response.data.user
    }catch (error) {
       return rejectWithValue(
         error.response?.data || { message: "Something went wrong" }
       );
      }
  }
)

export const checkAuth = createAsyncThunk(
   'auth/check',
  async (_ ,{rejectWithValue})=>{
    try{
      const {data } = await axiosClint.get('/user/check')
      console.log(data);
      
      return data.user

      
    }catch (error) {
       return rejectWithValue(
         error.response?.data || { message: "Something went wrong" }
       );
      }
  }
)

export const logoutUser = createAsyncThunk(
   'auth/logout',
  async (_ ,{rejectWithValue})=>{
    try{
       await axiosClint.post('/user/logout')
      return null
    }catch (error) {
       return rejectWithValue(
         error.response?.data || { message: "Something went wrong" }   
       );
      }
  }
)


const authSlice = createSlice({
  name:'Auth',
  initialState:{
    user:null,
    isAuthenticated:false,
    loading:false,
    error:null
  },
  reducers:{

  },
  extraReducers:(builder)=>{
    builder
 

    //register user cases
    .addCase(registerUser.pending,(state)=>{
      state.loading=true;
      state.error=null;
    })

    .addCase(registerUser.fulfilled,(state,action)=>{
      state.loading=false;
      state.isAuthenticated=true;   //iske jagah ham true bhi likh sakte hai kyunki payload ek object hai uske andar data hoga to ! karne par false ho jayega dubara not operator lagane par wo true ho jayega
      state.user = action.payload;
    })

    .addCase(registerUser.rejected,(state,action)=>{
      state.loading=false;
      state.error = action.payload?.message || 'something went wrong'
      state.isAuthenticated=false;
      state.user = null;
    })


    //login user cases
    .addCase(loginUser.pending,(state)=>{
      state.loading=true;
      state.error=null;
    })

    .addCase(loginUser.fulfilled,(state,action)=>{
      state.loading=false;
      state.isAuthenticated=action.payload.auth;  
      state.user = action.payload;
    })

    .addCase(loginUser.rejected,(state,action)=>{
      state.loading=false;
      state.error = action.payload?.message || 'something went wrong'
      state.isAuthenticated=false;
      state.user = null;
    })


    //  checkAuth user cases
    .addCase(checkAuth.pending,(state)=>{
      state.loading=true;
      state.error=null;
    })

    .addCase(checkAuth.fulfilled,(state,action)=>{ 
      state.loading=false;
      state.isAuthenticated=action.payload.auth;    
      state.user = action.payload;
    })

    .addCase(checkAuth.rejected,(state,action)=>{
      state.loading=false;
      state.error = action.payload?.message || 'something went wrong'
      state.isAuthenticated=false;
      state.user = null;
    })


     //logout user cases
    .addCase(logoutUser.pending,(state)=>{
      state.loading=true;
      state.error=null;
    })

    .addCase(logoutUser.fulfilled,(state,action)=>{
      state.loading=false;
      state.isAuthenticated=false;   
      state.user = null;
      state.error=null;
    })

    .addCase(logoutUser.rejected,(state,action)=>{
      state.loading=false;
      state.error = action.payload?.message || 'something went wrong'
      state.isAuthenticated=false;
      state.user = null;
    })
    



  }

})

export default authSlice.reducer;