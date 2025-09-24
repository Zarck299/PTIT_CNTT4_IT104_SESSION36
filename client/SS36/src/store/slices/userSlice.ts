import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import axios from "axios"
//hàm lấy dữ liệu trên server(json server)
export const getAllUser = createAsyncThunk("getAllUser", async ()=>{
    try{
        const response = await axios.get("https://localhost:8080/user");
        return response.data
    } catch(error){
        console.log(error);
    }
})
//hàm xóa user
export const deleteUser = createAsyncThunk("get/deleteUser",
    async (id: number) =>{
        try{
            const response = await axios.get(`https://localhost:8080/user${id}`);
            return response.data
        } catch(error){
            console.log(error);
        }
    }
)
//hàm cập nhật user
export const editUser = createAsyncThunk("get/editUser",async (newUser:any)=>{
    console.log("New",newUser);
    
    try {
        const res =await axios.put(`http://localhost:8080/users/${newUser.id}`,newUser)
        // console.log("111",res);
        return res.data;
        
    } catch (error) {
        console.log(error)
    }
})
const userSlice = createSlice({
    name: "user",
    initialState:{
        users:[]
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(getAllUser.pending, ()=>{
            console.log("đang xử lí quá trình...");
        })
        .addCase(getAllUser.fulfilled, (state:any, action)=>{
            state.users = action.payload
        })
        .addCase(getAllUser.rejected, ()=>{
            console.log("Thất bại!");
        })
        .addCase(deleteUser.fulfilled, (state:any, action)=>{
            state.users = state.users.filter((user:any) =>{
                user.id !== action.payload
            })
        })
    }
})
export default userSlice.reducer