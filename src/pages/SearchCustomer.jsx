import React, { useEffect, useState } from 'react'
import '../css/SearchCustomer.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function SearchCustomer() {

    const [loading, setLoading] = useState(false);

    const [totalCustomer ,setTotalCustomer ] = useState(0);
    const [totalAccount, setTotalAccount] = useState(0);

    let navigate = useNavigate();

    async function getAllData() {
    try {
        let [customerResponse, accountResponse] = await Promise.all([
            axios.get('http://localhost:8080/getTotalCustomer'),
            axios.get('http://localhost:8080/getTotalAccount')
        ]);

        setTotalCustomer(customerResponse.data);
        setTotalAccount(accountResponse.data);

        console.log('getAllData');

    } catch (error) {
        console.log(error);
        alert('Unable to fetch dashboard data');
    }
}
    useEffect( () => {
        getAllData()
    },[])

    let [searchValue, setSearchValue ]= useState(0);
    let [customerData, setCustomerData] = useState(null);
   
    async function search() {
        try {
            let response = await axios.get(`http://localhost:8080/getAccountDetails/${searchValue}`);
            setCustomerData(response.data);
            console.log(response.data);

        } catch (error) {
            console.log(error);
            if (error.response?.status === 404) {
                alert("Account not found");
            } else {
                alert("Unable to fetch account details");
            }
        }
    }

    function handleAccountClick() {
        console.log("Account card clicked");
        navigate('/adminDashboard/updateCustomer', {
             state: {
                accountNo: customerData.accountNumber
            }
        });
       
    // Your logic here
    }

  return (
     <div className="search-customer-page">

            {/* Page Heading */}

            <div className="search-page-heading">

                <h2>Customer Management</h2>

                <p>
                    View and manage your bank customers.
                </p>

            </div>


            {/* Customer Statistics */}

            <div className="customer-stats">

                <div className="stats-card">

                    <div className="stats-icon">
                        👥
                    </div>

                    <div>
                        <p>Total Customers</p>

                        <h2>
                            {totalCustomer}
                        </h2>
                    </div>

                </div>


                <div className="stats-card">

                    <div className="stats-icon">
                        🏦
                    </div>

                    <div>
                        <p>Total Accounts</p>

                        <h2>
                            {totalAccount}
                        </h2>
                    </div>

                </div>

            </div>


            {/* Search Section */}

            <div className="customer-search-card">

                <h3>Search Customer</h3>

                <p>
                    Enter customer account number
                </p>

                    <div className="customer-search-form">

                        <input
                            type="text" inputMode="numeric"
                            placeholder="Enter account number"
                            onChange={(e) => setSearchValue(e.target.value)}
                        />

                        <button onClick={search}>Search </button>

                    </div>

            </div>

            {customerData != null && (
                customerData ?
                
                <div className="credit-account-card" onClick={handleAccountClick}>
                    <div className="credit-account-info">

                        <div>
                            <label>Account Holder</label>
                            <h3>{customerData.customer.firstName +" "+ customerData.customer.middleName +"" +customerData.customer.lastName}</h3>
                        </div>

                        <div>
                            <label>Account Number</label>
                            <h3>{customerData.accountNumber}</h3>
                        </div>

                        <div>
                            <label>Current Balance</label>
                            <h3>{customerData.balance} </h3>
                        </div>

                    </div>
                </div>
                :
                <div className="credit-account-card">
                    <div className="credit-account-info">
                        <h3>No Account Data Found</h3>
                    </div>
                </div>
            )}

        </div>
  )
}

export default SearchCustomer