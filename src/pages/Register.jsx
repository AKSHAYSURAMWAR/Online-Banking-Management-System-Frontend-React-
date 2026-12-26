import React from 'react'
import '../css/register.css'
import { useForm } from 'react-hook-form'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const {register,handleSubmit,formState:{errors}}  = useForm();

  const navigate = useNavigate();

  async function submitCustomerDetails(data){

    try {
        const response = await axios.post('http://localhost:8080/saveCustomerDetails',data);
        alert(response);
        navigate('/');
    } catch (error) {
        alert(error.response?.data || "Something went wrong");
    }
  }

  const fieldValidations = {

    firstName:{
        required:{value:true,message:"First name is required...!"},
        pattern:{value:/^[A-Z]/, message:"First character must be uppercase"}
    },
    middleName:{
        required:{value:true,message:"Middle name is required...!"},
        pattern:{value:/^[A-Z]/, message:"First character must be uppercase"}
    },
    lastName:{
        required:{value:true,message:"Last name is required...!"},
        pattern:{value:/^[A-Z]/, message:"First character must be uppercase"}
    },
    email:{ 
        required:{value:true,message:"Email is required"}, 
        pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/, message:"Invalid Email format"} 
    },
    mobileNo:{ 
        required:{value:true,messsage:"Contact is required"}, 
        pattern:{value:/^[789]\d{9}$/, message:"Must be 10 digits and starts with 7,8 or 9"} 
    }, 
    age:{ 
        required:{value:true,message:"Age is required"}, 
        min:{value:18,message:"Age should > 18"}, 
        max:{value:60, message:"Age should < 60"} 
    },
    dob:{
        required:{value:true,message:"DOB is required"}, 
    },
    username:{
        required:{value:true,message:"Username is required"},
    },
    password:{
        required:{value:true,message:"Password is required"},
    },
    gender:{
        required:{value:true,message:"Select Gender"},
    } 

  }

  return (
        <div>
            <div className='register-container'>

                <div className='register-card'>

                    <h2 className='text-center mb-4 register-header'>
                        Create Account
                    </h2>

                    <form onSubmit={handleSubmit(submitCustomerDetails)}>

                        {/* First Name, Middle Name, Last Name */}
                        <div className='row mb-3'>

                            <div className='col-md-4'>
                                <label className='form-label'>First Name</label>
                                <input
                                    className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                                    type='text'
                                    placeholder='First Name'
                                    {...register("firstName", fieldValidations.firstName)}
                                />
                                {errors.firstName && (
                                    <small className='error-message'>
                                        <i className="bi bi-exclamation-circle-fill"></i>
                                        {errors.firstName.message}
                                    </small>
                                )}
                            </div>

                            <div className='col-md-4'>
                                <label className='form-label'>Middle Name</label>
                                <input
                                    className={`form-control ${errors.middleName ? 'is-invalid' : ''}`}
                                    type='text'
                                    placeholder='Middle Name'
                                    {...register("middleName", fieldValidations.middleName)}
                                />
                                {errors.middleName && (
                                    <small className='error-message'>
                                        <i className="bi bi-exclamation-circle-fill"></i>
                                        {errors.middleName.message}
                                    </small>
                                )}
                            </div>

                            <div className='col-md-4'>
                                <label className='form-label'>Last Name</label>
                                <input
                                    className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                                    type='text'
                                    placeholder='Last Name'
                                    {...register("lastName", fieldValidations.lastName)}
                                />
                                {errors.lastName && (
                                    <small className='error-message'>
                                        <i className="bi bi-exclamation-circle-fill"></i>
                                        {errors.lastName.message}
                                    </small>
                                )}
                            </div>

                        </div>

                        {/* Email, Mobile, Age */}
                        <div className='row mb-3'>

                            <div className='col-md-4'>
                                <label className='form-label'>Email</label>
                                <input
                                    type='email'
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                    placeholder='Enter Email'
                                    {...register('email', fieldValidations.email)}
                                />
                                {errors.email && (
                                    <small className='error-message'>
                                        <i className="bi bi-exclamation-circle-fill"></i>
                                        {errors.email.message}
                                    </small>
                                )}
                            </div>

                            <div className='col-md-4'>
                                <label className='form-label'>Mobile Number</label>
                                <input
                                    type='tel'
                                    className={`form-control ${errors.mobileNo ? 'is-invalid' : ''}`}
                                    placeholder='Enter Mobile Number'
                                    {...register('mobileNo', fieldValidations.mobileNo)}
                                />
                                {errors.mobileNo && (
                                    <small className='error-message'>
                                        <i className="bi bi-exclamation-circle-fill"></i>
                                        {errors.mobileNo.message}
                                    </small>
                                )}
                            </div>

                            <div className='col-md-4'>
                                <label className='form-label'>Age</label>
                                <input
                                    type='number'
                                    className={`form-control ${errors.age ? 'is-invalid' : ''}`}
                                    placeholder='Enter Age'
                                    {...register('age', fieldValidations.age)}
                                />
                                {errors.age && (
                                    <small className='error-message'>
                                        <i className="bi bi-exclamation-circle-fill"></i>
                                        {errors.age.message}
                                    </small>
                                )}
                            </div>

                        </div>

                        {/* DOB and Gender */}
                        <div className='row mb-3'>

                            <div className='col-md-6'>
                                <label className='form-label'>Date of Birth</label>
                                <input
                                    type='date'
                                    className={`form-control ${errors.dob ? 'is-invalid' : ''}`}
                                    {...register('dob', fieldValidations.dob)}
                                />
                                {errors.dob && (
                                    <small className='error-message'>
                                        <i className="bi bi-exclamation-circle-fill"></i>
                                        {errors.dob.message}
                                    </small>
                                )}
                            </div>

                            <div className='col-md-6'>
                                <label className='form-label'>Gender</label>
                                <select
                                    className={`form-select ${errors.gender ? 'is-invalid' : ''}`}
                                    {...register('gender', fieldValidations.gender)}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="M">Male</option>
                                    <option value="F">Female</option>
                                    <option value="O">Other</option>
                                </select>
                                {errors.gender && (
                                    <small className='error-message'>
                                        <i className="bi bi-exclamation-circle-fill"></i>
                                        {errors.gender.message}
                                    </small>
                                )}
                            </div>

                        </div>

                        {/* Username */}
                        <div className='mb-3'>
                            <label className='form-label'>Username</label>
                            <input
                                type='text'
                                className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                                placeholder='Create Username'
                                {...register('username', fieldValidations.username)}
                            />
                            {errors.username && (
                                <small className='error-message'>
                                    <i className="bi bi-exclamation-circle-fill"></i>
                                    {errors.username.message}
                                </small>
                            )}
                        </div>

                        {/* Password */}
                        <div className='mb-3'>
                            <label className='form-label'>Password</label>
                            <input
                                type='password'
                                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                placeholder='Enter Password'
                                {...register('password', fieldValidations.password)}
                            />
                            {errors.password && (
                                <small className='error-message'>
                                    <i className="bi bi-exclamation-circle-fill"></i>
                                    {errors.password.message}
                                </small>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div className='mb-4'>
                            <label className='form-label'>Confirm Password</label>
                            <input
                                type='password'
                                className='form-control'
                                placeholder='Confirm Password'
                            />
                        </div>

                        <button className='btn btn-primary w-100'>
                            Submit
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default Register