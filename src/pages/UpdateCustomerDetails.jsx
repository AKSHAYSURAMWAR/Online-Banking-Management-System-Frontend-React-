
import React, { useEffect, useState } from 'react'
import '../css/register.css'
import { useForm } from 'react-hook-form'
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

function UpdateCustomerDetails() {

    const { register, handleSubmit, reset } = useForm();

    const navigate = useNavigate();
    const location = useLocation();

    const accountNo = location.state?.accountNo;

    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Get customer details
    useEffect(() => {
        console.log(accountNo);
        async function getSingleData() {

            try {

                let response = await axios.get(
                    `http://localhost:8080/getAccountDetails/${accountNo}`
                );
                console.log(response.data.customer);
                reset(response.data.customer);

            } catch (error) {

                console.log(error);
                alert("Unable to fetch customer details");

            } finally {
                setIsLoading(false);
            }
        }

        if (accountNo) {
            getSingleData();
        } else {
            setIsLoading(false);
            alert("Account number not found");
        }

    }, [accountNo, reset]);


    // Update customer details
    async function submitCustomerDetails(data) {

        try {

            let response = await axios.put(
                'http://localhost:8080/updateCustomerDetails',
                data
            );

            if (response.status === 200) {

                alert('Customer Details Updated Successfully');

                setIsEditing(false);

                reset(response.data);

            }

        } catch (error) {

            console.log(error);
            alert('Unable to update customer details');

        }
    }


    return (

        <div className='register-container'>

            <div className='register-card'>

                {/* Header and Edit Button */}
                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2 className='register-header'>
                        Account Holder Details
                    </h2>

                    <button
                        type="button"
                        className="btn btn-warning"
                        onClick={() => setIsEditing(true)}
                        disabled={isEditing || isLoading}
                    >
                        Edit Details
                    </button>

                </div>


                {isLoading ? (

                    <h4>Loading Customer Details...</h4>

                ) : (

                    <form onSubmit={handleSubmit(submitCustomerDetails)}>

                        <div className='row mb-3'>

                            <div className='col-md-4'>
                                <label className='form-label'>First Name</label>

                                <input
                                    className='form-control'
                                    type='text'
                                    {...register("firstName")}
                                    readOnly={!isEditing}
                                />
                            </div>

                            <div className='col-md-4'>
                                <label className='form-label'>Middle Name</label>

                                <input
                                    className='form-control'
                                    type='text'
                                    {...register("middleName")}
                                    readOnly={!isEditing}
                                />
                            </div>

                            <div className='col-md-4'>
                                <label className='form-label'>Last Name</label>

                                <input
                                    className='form-control'
                                    type='text'
                                    {...register("lastName")}
                                    readOnly={!isEditing}
                                />
                            </div>

                        </div>


                        <div className='row mb-3'>

                            <div className='col-md-4'>
                                <label className='form-label'>Email</label>

                                <input
                                    type='email'
                                    className='form-control'
                                    {...register('email')}
                                    readOnly={!isEditing}
                                />
                            </div>

                            <div className='col-md-4'>
                                <label className='form-label'>Mobile Number</label>

                                <input
                                    type='tel'
                                    className='form-control'
                                    {...register('mobileNo')}
                                    readOnly={!isEditing}
                                />
                            </div>

                            <div className='col-md-4'>
                                <label className='form-label'>Age</label>

                                <input
                                    type='number'
                                    className='form-control'
                                    {...register('age')}
                                    readOnly={!isEditing}
                                />
                            </div>

                        </div>


                        <div className='row mb-3'>

                            <div className='col-md-6'>
                                <label className='form-label'>Date of Birth</label>

                                <input
                                    type='date'
                                    className='form-control'
                                    {...register('dob')}
                                    readOnly={!isEditing}
                                />
                            </div>

                            <div className='col-md-6'>
                                <label className='form-label'>Gender</label>

                                <select
                                    className='form-select'
                                    {...register('gender')}
                                    style={{
                                        pointerEvents: isEditing ? 'auto' : 'none'
                                    }}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="M">Male</option>
                                    <option value="F">Female</option>
                                    <option value="O">Other</option>
                                </select>
                            </div>

                        </div>


                        <div className='mb-3'>
                            <label className='form-label'>Username</label>

                            <input
                                type='text'
                                className='form-control'
                                {...register('username')}
                                readOnly={!isEditing}
                            />
                        </div>


                        {/* Update button only in edit mode */}

                        {isEditing && (

                            <div className='d-flex gap-2 mt-4'>

                                <button
                                    type='submit'
                                    className='btn btn-primary w-100'
                                >
                                    Update Details
                                </button>

                                <button
                                    type='button'
                                    className='btn btn-secondary w-100'
                                >
                                    Cancel
                                </button>

                            </div>

                        )}

                    </form>

                )}

            </div>

        </div>

    )
}

export default UpdateCustomerDetails
