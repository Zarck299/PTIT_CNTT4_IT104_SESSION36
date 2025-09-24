import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUser, deleteUser, editUser } from "../store/slices/userSlice";
import type { User } from "../utils/types";
import type { RootState, AppDispatch } from "../store/store";
export default function StudentManager() {
  const result = useSelector((state: RootState) => state.user.users);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getAllUser());
  }, [dispatch]);

  const handleDelete=(id:number)=>{
    dispatch(deleteUser(id))
  }
  const handleEdit=(item:any)=>{
    let newName = prompt("Nhập tên mới: ");
    const newUser={...item,name:newName};
    dispatch(editUser(newUser))
  }

  return (
    <div>
      <h1>Quản lí user</h1>
      <ul>
        {result.map((item: User) => (
          <li key={item.id}>
            {item.name}
            <button onClick={()=>handleDelete(item.id)} >xóa</button>
          <button onClick={()=>handleEdit(item)} >Sửa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
