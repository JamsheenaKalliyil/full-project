import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../../utils/urls";
import { viewUsers } from "../../redux/authSlice";
import './viewAllUsers.css'

const ViewAllUsers=()=>{
    const users=useSelector((state)=>state.auth.users)
    const token=localStorage.getItem('token');
const dispatch=useDispatch();
 useEffect(()=>{
    const fetchUsers=async()=>{
      try {
        const response=await axios.get(`${BASE_URL}/auth/view-all`,
            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
        )

        dispatch(viewUsers(response.data.users))
      } catch (error) {
        console.log(error)
      }
    
    }
    fetchUsers();
 },[dispatch,token])

    return(
        <div className="viewall-wrap">
        <table>
            <thead>
                <tr>
                  <th>Sl No</th>
                <th>Name</th>
                <th>Email</th>
                </tr>
                
            </thead>
            <tbody>
                {users.filter((user)=>user.role=='user').map((user,index)=>(
                    <tr key={user._id}>
                    <td>{index+1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    </tr>
                ))
                }
            </tbody>
        </table>
        </div>
    )
}

export default ViewAllUsers