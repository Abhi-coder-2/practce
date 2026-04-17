import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as yup from "yup"

const Registration = () => {
    const navigate = useNavigate()
    const schema = yup.object().shape({
        name:yup.string().required().trim(),
        email:yup.string().required().trim().email(),
        password:yup.string().required().trim(),
        profile:yup.mixed()
    })
    const {register,handleSubmit,formState:{errors}} = useForm({
        resolver:yupResolver(schema)
    })
    const handleRegister =async (data)=>{
        // console.log(data);
        const formData = new FormData();
        formData.append("name",data.name)
        formData.append("email",data.email)
        formData.append("password",data.password)
        formData.append("profile",data.profile[0])

        const res = await axios.post("http://localhost:8000/api/register",formData,{
            headers:{
                "Content-Type":"multipart/formdata"
            }
        })
        navigate("/view")

        
    }
  return (
    <>
    <div className="container">
        <div className="row">
            <div className="col-sm-4"></div>
            <div className="col-sm-4">
                <div className="border border-2 border-dark p-3 rounded">
                    <h3 className='text-center'>Registration Form</h3>
                    <form onSubmit={handleSubmit(handleRegister)} >
                    <input {...register("name")} type="text" className='mt-3 form-control' placeholder='Name' />
                    {errors.name && <p className='text-danger'>{errors.name.message}</p>}
                    <input {...register("email")} type="text" className='mt-3 form-control' placeholder='Email' />
                    {errors.email && <p className='text-danger'>{errors.email.message}</p>}
                    <input {...register("password")} type="text" className='mt-3 form-control' placeholder='Password' />
                    {errors.password && <p className='text-danger'>{errors.password.message}</p>}
                    <input {...register("profile")} type="file" className='mt-3 form-control' />
                    <input type="submit" className='mt-3 form-control' />
                    </form>
                </div>
            </div>
            <div className="col-sm-4"></div>
        </div>
    </div>
    </>
  )
}

export default Registration