
import axios from 'axios';
import React, { useState } from 'react';

function WithdrawAmount() {

    const [accData, setAccData] = useState(
        JSON.parse(localStorage.getItem('getAccDataKey'))
    );

    const [debitAmount, setDebitAmount] = useState(0);

    async function saveDebiteAmount(e) {

        e.preventDefault();

        console.log('saveDebitAmount ' + debitAmount);

        let transactionType = 'DEBIT';

        try {
            let response = await axios.post(
                `http://localhost:8080/creditAndDebitAmmount/${accData.id}/${transactionType}/${debitAmount}`
            );

            console.log(response.status);
            console.log(response.data);
            let updatedAccount = await axios.get(
                `http://localhost:8080/getAccountDetails/${accData.accountNumber}`
            );
            setAccData(updatedAccount.data);

            localStorage.setItem(
                'getAccDataKey',
                JSON.stringify(updatedAccount.data)
            );

            alert('Amount debited successfully');
            setDebitAmount(0);

        } catch (error) {

            console.log(error.response?.status);
            console.log(error.response?.data);

            alert(
                error.response?.data ||
                "Unable to complete transaction"
            );
            setDebitAmount(0);
        }
    }

    return (
        <div className="credit-page">

            <div className="credit-page-heading">
                <h2>Debit Amount</h2>
                <p>Withdraw money from your bank account.</p>
            </div>

            <div className="credit-account-card">

                <h4>Account Details</h4>

                <div className="credit-account-info">

                    <div>
                        <label>Account Holder</label>
                        <h3>
                            {accData.customer.firstName + ' ' +
                            accData.customer.middleName + ' ' +
                            accData.customer.lastName}
                        </h3>
                    </div>

                    <div>
                        <label>Account Number</label>
                        <h3>{accData.accountNumber}</h3>
                    </div>

                    <div>
                        <label>Current Balance</label>
                        <h3>₹ {accData.balance}</h3>
                    </div>

                </div>

            </div>

            <div className="credit-form-card">

                <h3>Withdraw Money</h3>

                <p>Enter the amount you want to debit from your account.</p>

                <form onSubmit={saveDebiteAmount}>

                    <div className="credit-form-group">

                        <label>Debit Amount (₹)</label>

                        <input
                            type="number"
                            placeholder="Enter amount"
                            value={debitAmount}
                            onChange={(e) => setDebitAmount(e.target.value)}
                            min="1"
                            step="1"
                            required
                        />

                    </div>

                    <button type="submit" className="credit-submit-btn">
                        Debit Amount
                    </button>

                </form>

            </div>

        </div>
    );
}

export default WithdrawAmount;
