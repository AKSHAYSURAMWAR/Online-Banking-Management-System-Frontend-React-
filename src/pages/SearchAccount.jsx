import React, { useState } from 'react'
import '../css/Dashboard.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';

function SearchAccount() {
  let [accountNo , setAccountNo] = useState('');
  
    let navigate = useNavigate();
  
    async function searchAccount() {

    if (accountNo.trim() !== '' && accountNo.trim().length === 10) {

        try {
            let response = await axios.get(`http://localhost:8080/getAccountDetails/${accountNo}`);
            if (response.data != null) {
                console.log(response.data);
                localStorage.setItem('getAccDataKey',JSON.stringify(response.data));
                navigate('/customerDashboard', {
                    state: response.data
                });
            }
        } catch (error) {
            console.log(error);
            if (error.response?.status === 404) {
                alert("Invalid Account Number");
            } else {
                alert("Unable to fetch account details");
            }
        }

    } else {
        alert('Verify your Account No');
    }
}
  
    return (
      <div>
          
  
          <div className='dashboard-container'>
            
            <div className='dashboard-card'>
  
              <h2 className='text-center mb-4'>Customer Dashboard</h2>
              <p className='text-start'>Search your bank account to continue</p>
              <input type='text' 
                      className='form-control ' 
                      placeholder='Enter 10 digit account number'
                      onChange={ (e) => setAccountNo(e.target.value)}       
              />
              <button onClick={searchAccount}>Search Account</button>
  
              <div className='create-account'>
                <p>Don't have an account? 
                  <Link to="/createNewAccount">
                       Create New Account
                  </Link>
                </p>
              </div>
  
            </div>
  
          </div>
      </div>
    )
}

export default SearchAccount