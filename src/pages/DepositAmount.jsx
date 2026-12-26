import axios from 'axios';
import React, { useState } from 'react'

function DepositAmount() {

    const [accData, setAccData] = useState(JSON.parse(localStorage.getItem('getAccDataKey')));

    const [creditAmount, setCreditAmount] = useState(0);

   async function saveCreditAmount(e) {
        e.preventDefault();

        let transactionType = 'CREDIT';

        try {
            
            let response = await axios.post(`http://localhost:8080/creditAndDebitAmmount/${accData.id}/${transactionType}/${creditAmount}` );
            console.log(response.data);
            
            try {
                let updatedAccount = await axios.get(`http://localhost:8080/getAccountDetails/${accData.accountNumber}`);
                setAccData(updatedAccount.data);
                localStorage.setItem('getAccDataKey',JSON.stringify(updatedAccount.data));

                alert('Amount credited successfully');
            } catch (refreshError) {
                console.log(refreshError);
                alert('Transaction completed, but unable to refresh account details.');
            }
            setCreditAmount(0);
        } catch (error) {
            console.log(error.response?.status);
            console.log(error.response?.data);
            alert(error.response?.data || 'Unable to complete credit transaction');
            setCreditAmount(0);
        }
    }
  return (
    <div className="credit-page">

        {/* Page Heading */}

        <div className="credit-page-heading">

            <h2>Credit Amount</h2>

            <p>Deposit money into your bank account.</p>

        </div>


        {/* Account Details */}

        <div className="credit-account-card">

            <h4>Account Details</h4>

            <div className="credit-account-info">

                <div>
                    <label>Account Holder</label>
                    <h3>{accData.customer.firstName +' '+accData.customer.middleName+' '+accData.customer.lastName}</h3>
                </div>

                <div>
                    <label>Account Number</label>
                    <h3>{accData.accountNumber}</h3>
                </div>

                <div>
                    <label>Current Balance</label>
                    <h3>{accData.balance} </h3>
                </div>

            </div>

        </div>


        {/* Credit Form */}

        <div className="credit-form-card">

            <h3>Deposit Money</h3>

            <p>Enter the amount you want to credit to your account.</p>

            <form onSubmit={saveCreditAmount}>

                <div className="credit-form-group">
                    <label>Credit Amount (₹)</label>

                    <input
                        type="number"
                        placeholder="Enter amount"
                        value={creditAmount}
                        onChange={(e) => setCreditAmount(e.target.value)}
                        min="1"
                        step="1"
                        required
                    />
                </div>

                <button type="submit" className="credit-submit-btn">
                    Credit Amount
                </button>

            </form>

        </div>

    </div>
  )
}

export default DepositAmount