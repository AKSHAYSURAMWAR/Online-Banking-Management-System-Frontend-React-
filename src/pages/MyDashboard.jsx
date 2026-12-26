import React from 'react'
import { NavLink } from 'react-router-dom'

function MyDashboard() {

    let accData =  JSON.parse(localStorage.getItem('getAccDataKey') );
    
  return (
    <div>
        <h2>Welcome to Your Dashboard</h2>

        <p>Manage your bank account easily.</p>

        {/* Account Details */}
        <div className="account-card">

            <h4>Account Balance</h4>

            <h1>₹{accData.balance}</h1>

            <p>Account Number: {accData.accountNumber}</p>

            <p>Account Type: {accData.accountType}</p>

        </div>

        {/* Quick Actions */}
        <div className="quick-actions">

            <div className="action-card">
                <h3>💰</h3>
                <h4>Deposit</h4>
                <NavLink to="/deposit">
                    Add Money
                </NavLink>
            </div>

            <div className="action-card">
                <h3>💸</h3>
                <h4>Withdraw</h4>
                <NavLink to="/withdraw">
                    Withdraw Money
                </NavLink>
            </div>

            <div className="action-card">
                <h3>🔄</h3>
                <h4>Transfer</h4>
                <NavLink to="/transfer">
                    Transfer Money
                </NavLink>
            </div>

        </div>

    
    </div>
  )
}

export default MyDashboard