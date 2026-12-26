import React, { useEffect, useState } from 'react'
import { NavLink, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import '../css/CustomerProfile.css'
import '../css/Myprofile.css'
import '../css/Creditpage.css'
import axios from 'axios';
import CustomerProfile from './CustomerProfile'
import MyDashboard from './MyDashboard'
import DepositAmount from './DepositAmount'
import TransactionHistory from './TransactionHistory'
import WithdrawAmount from './WithdrawAmount'

function CustomerDashboard() {

  let datacust =  localStorage.getItem('customerData');
  let jsonDataCust = JSON.parse(datacust);

  let navigate = useNavigate();

  function logout(){
        let result = window.confirm('Do you want to logout?');
        if (result) {
            localStorage.removeItem('customerData');
            localStorage.removeItem('getAccDataKey');
            navigate('/');
        }
    }

  return (
    <div className="customer-dashboard">

      {/* Header */}
      <header className="dashboard-header">

          <h2>AK BANK</h2>

          <div className="header-right">
              <span>{jsonDataCust.firstName}</span>
              <span className="profile-icon">👤</span>
          </div>

      </header>

      <div className="dashboard-body">

          {/* Sidebar */}
          <aside className="sidebar">

              <h3>My Account</h3>

              <NavLink to="/customerDashboard/myDashboard">
                  🏠 Dashboard
              </NavLink>

              <NavLink to="/customerDashboard/profile">
                  👤 My Profile
              </NavLink>

              <NavLink to="/customerDashboard/depositAmount">
                  💰 Deposit
              </NavLink>

              <NavLink to="/customerDashboard/withdrawAmount">
                  💸 Withdraw
              </NavLink>

              <NavLink to="/customerDashboard/transactions">
                  📋 Transaction History
              </NavLink>

              <NavLink to="/">
                  ⚙️ Settings
              </NavLink>

              <button className="logout-btn" onClick={logout}>
                  🚪 Logout
              </button>

          </aside>

          {/* Main Content */}
          <main className="dashboard-content">

            <Routes>
                <Route index element={<MyDashboard></MyDashboard>}></Route>
                <Route path='myDashboard' element={<MyDashboard></MyDashboard>}></Route>
                <Route path='profile' element={<CustomerProfile></CustomerProfile>}></Route>
                <Route path='depositAmount' element={<DepositAmount></DepositAmount>}></Route>
                <Route path='transactions' element={<TransactionHistory></TransactionHistory>}></Route>
                <Route path='withdrawAmount' element={<WithdrawAmount></WithdrawAmount>}></Route>

                
            </Routes>

            

            

            {/* Transaction History div Start*/}

            {/* Recent Transactions */}
                

                {/*Credit Page start */}
                
    
                {/*Credit Page End */}

          </main>

      </div>

    </div>
    
  )
}

export default CustomerDashboard