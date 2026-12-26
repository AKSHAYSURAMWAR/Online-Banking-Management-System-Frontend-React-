import React, { useState } from 'react'
import '../css/Login.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';

function Login() {

  let [username , setUsername]= useState('');
  let [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  async function customerLogin(e) {

    e.preventDefault();

    console.log('customerLogin');

    if (username === 'ADMIN' && password === 'ADMIN123') {

        navigate('/adminDashboard');

    } else {

        try {
            setError('');
            let response = await axios.get(
                `http://localhost:8080/loginIntoBankApp/${encodeURIComponent(username)}/${encodeURIComponent(password)}`
            );
            console.log(username);
            console.log(password);
            console.log(response.status);
            console.log(response);
            if (response.status === 200 && response.data != '') {

                console.log(response.data);

                localStorage.setItem("customerData",JSON.stringify(response.data));

                navigate('/searchAccount');

            }else{
              alert('Register First');
              setError('Unable to fetch customer details')
            }

        } catch (error) {
            console.log(error);
            setError('Unable to fetch customer details');
        }
      }
  }

  return (
    <div>
        <div className='login-container'>
          <div className='login-card'>
            <h2 className='text-center mb-4'>Login Page </h2>  

            <form onSubmit={customerLogin}>
              <div className='mb-3'>
                <label className='form-label'>Username</label>
                <input type='text' className='form-control' placeholder='Enter Username' onChange={ (e) => setUsername(e.target.value)}/>
              </div>

              <div className='mb-3'>
                <label className='form-label'>Password</label>
                <input type='password' className='form-control' placeholder='Enter Password' onChange={ (e)=> setPassword(e.target.value)}/>
              </div>

              <button className='btn btn-primary w-100 mb-3'>Login</button>
            </form>
            

            <p >Don't have an account? <Link to='/register'>Register</Link> </p>

            {error && (
                    <p className="customer-error">
                        {error}
                    </p>
                )}
          </div>   
            
        </div>
    </div>
  )
}

export default Login