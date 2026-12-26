import React from 'react'
import '../css/CreateNewAccount.css'
import { useForm } from 'react-hook-form'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateNewAccount() {

  let {register,handleSubmit} = useForm();
  const navigate = useNavigate();
  let getCustData =JSON.parse(localStorage.getItem('customerData') );


  async function createNewAcc(data) {

    try {

        let response = await axios.post(
            `http://localhost:8080/createNewBanKAcc/${encodeURIComponent(data.accountType)}/${data.balance}/${getCustData.id}`
        );

        console.log(response.status);
        console.log(response.data);

        if (response.status === 201) {

            alert(response.data);
            navigate('/searchAccount');

        }

    } catch (error) {

        console.log(error.response?.status);
        console.log(error.response?.data);

        alert(
            error.response?.data ||
            "Unable to create bank account"
        );
    }
}

  return (
    <div className="create-account-container">

      <div className="create-account-card">

          <h2>Create Bank Account</h2>
            <form onSubmit={handleSubmit(createNewAcc)}>
                <div className="form-group">
                    <label>Account Type</label>

                    <select className='form-select' {...register('accountType',{ required: true })}>
                        <option value="">-- Select Account Type --</option>
                        <option value="SAVINGS">Savings Account</option>
                        <option value="CURRENT">Current Account</option>
                        <option value="SALARY">Salary Account</option>
                        <option value="FIXED_DEPOSIT">Fixed Deposit Account</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Initial Amount (₹)</label>

                    <input
                        type="number"
                        value={3000}
                        {...register('balance')}
                        readOnly
                    />
                </div>

                <button type='submit'>
                    Create Account
                </button>
            </form>
      </div>

    </div>
  )
}

export default CreateNewAccount