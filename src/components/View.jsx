import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const View = () => {
  const [data,setData]  = useState([]);
  const Navigate = useNavigate();
  useEffect(()=>{
    fetchData();
  },[])
//---------------------------------------------
// fetchData
//---------------------------------------------
  const fetchData = async(req,res)=>{
    const result = await axios.get("http://localhost:8000/api/getUser");
    console.log(result.data,"$$$$$$$$$$$$$$$$$");
    
    
     setData(result?.data)
  }

//---------------------------------------------
// delete
//---------------------------------------------
   const deleteUser =async (id)=>{
   const result = await axios.delete(`http://localhost:8000/api/delete/${id}`)
   fetchData();
    
   }
//---------------------------------------------
// update
//---------------------------------------------
const updateUser = async(id)=>{
  Navigate("/update",{state:{id}})
  
}


  return (
    <>
    <div className="container-fluid">
      <div className="row">
        <div className="col-sm-1"></div>
        <div className="col-sm-10">
          <table className='table'>
          <thead className='table-dark'>
            <tr>
              <th>Sr.No.</th>
              <th>Name</th>
              <th>Email</th>
              {/* <th>Password</th> */}
              <th>Profile</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            
             {
            data.map((item,index)=>{
              return(<>
           <tr>
              <td>{item?._id}</td>
              <td>{item?.name}</td>
              <td>{item?.email}</td>
              {/* <td>{item?.password}</td> */}
              <td>
                <img className='profile' src={`http://localhost:8000/uploads/${item.profile}`} alt="" />
              </td>
              <td>
                <button onClick={()=>{deleteUser(item._id)}} className='btn btn-danger'>DEL</button>
                <button onClick={()=>{updateUser(item?._id)}} className='btn btn-warning ms-3'>Update</button>
              </td>
            </tr>

              </>)
            })
           }
          </tbody>
          </table>
        </div>
        <div className="col-sm-1"></div>
      </div>
    </div>
    </>
  )
}

export default View