import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import *  as yup from 'yup'

const Update = () => {
    const [error,setError] = useState("");
    const [file,setFile] = useState(null);
    const Navigate = useNavigate();
    const {state} =  useLocation();
   const id = state.id;
    

    const schema = yup.object().shape({
        name:yup.string().required().trim().matches(/^[A-Za-z\s]+$/,"name should contain only character"),
        email:yup.string().required().trim().matches(/^[A-Za-z0-9.%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Enter Valid Email.."),
        password:yup.string().required().trim(),
        profile:yup.mixed()
    });
    const {register,handleSubmit,formState:{errors}} = useForm({
        resolver:yupResolver(schema)
    });
    const handleChange = (e)=>{
     const selectedFile = e.target.files[0];
     setError("");
     if (!selectedFile) {
      setError("Please select a file");
      return;
    }
    }
   
    
   
    const handleRegister= async(data)=>{
    // console.log(data,"################");
     const formData = new FormData();
     formData.append("name",data.name)
     formData.append("email",data.email)
     formData.append("password",data.password)
     formData.append("profile",data.profile[0])
     const res = await axios.put(`http://localhost:8000/api/update/${id}`,formData,{
        headers:{
            "Content-Type":"multipart/formdata"
        }
     });
     if(res?.data){
        Navigate("/view")
     }
     
     
    }
  return (
    <>
    <div className="container">
        <div className="row">
            <div className="col-sm-4"></div>
            <div className="col-sm-4">
                <div className="form-out border border-2 border-dark rounded p-3">
                 <form onSubmit={handleSubmit(handleRegister)}>
                    <input {...register("name")} type="text" className='form-control mt-3' placeholder='Enter your name' />
                    {errors.name && <p className='text-danger'>{errors.name.message}</p>}
                    <input {...register("email")} type="text" className='form-control mt-3' placeholder='Enter your email' />
                    {errors.email && <p className='text-danger'>{errors.email.message}</p>}
                     <input {...register("password")} type="text" className='form-control mt-3' placeholder='Enter your email' />
                    {errors.password && <p className='text-danger'>{errors.password.message}</p>}
                    <input {...register("profile")} onChange={handleChange} type="file" className='form-control mt-3'  />
                    {error && <p className='text-danger'>{error}</p>}
                    <input type="submit"  className='form-control mt-3 btn btn-warning text-light'  />
                    
                 </form>
                </div>
            </div>
            <div className="col-sm-4"></div>
        </div>
    </div>
    </>
  )
}

export default Update