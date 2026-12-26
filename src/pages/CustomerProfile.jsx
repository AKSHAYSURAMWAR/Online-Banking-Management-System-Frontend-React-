import React, { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import '../css/CustomerProfile.css'
import '../css/Myprofile.css'
import axios from 'axios';


function CustomerProfile() {

  let cd = localStorage.getItem("customerData");
  let custData = JSON.parse(cd);
  console.log('accountNo CustomerProfile ');

  return (
    <>
        {/* My Profile Start */ }
            <div className="profile-page">

              {/* Profile Heading */}
              <div className="profile-heading">
                  <h2>My Profile</h2>
                  <p>View your personal information</p>
              </div>

              {/* Profile Card */ }
              <div className="profile-card" >

                  <div className="profile-header">

                      <div className="profile-avatar">
                          {}
                      </div>

                      <div>
                          <h3>{custData.firstName}</h3>
                          <p>Customer Account Holder</p>
                      </div>

                  </div>

                  {/* Personal Details */}
                  <div className="profile-section">

                      <h4>Personal Information</h4>

                      <div className="profile-grid">

                          <div className="profile-field">
                              <label>First Name</label>
                              <p>{custData.firstName}</p>
                          </div>

                          <div className="profile-field">
                              <label>Middle Name</label>
                              <p>{custData.middleName}</p>
                          </div>

                          <div className="profile-field">
                              <label>Last Name</label>
                              <p>{custData.lastName}</p>
                          </div>

                          <div className="profile-field">
                              <label>Age</label>
                              <p>{custData.age}</p>
                          </div>

                          <div className="profile-field">
                              <label>Gender</label>
                              <p>{custData.gender}</p>
                          </div>

                          <div className="profile-field">
                              <label>Date of Birth</label>
                              <p>{custData.dob}</p>
                          </div>

                      </div>

                  </div>

                  {/* Contact Details */}
                  <div className="profile-section">

                      <h4>Contact Information</h4>

                      <div className="profile-grid">

                          <div className="profile-field">
                              <label>Email Address</label>
                              <p>{custData.email}</p>
                          </div>

                          <div className="profile-field">
                              <label>Mobile Number</label>
                              <p>{custData.mobileNo}</p>
                          </div>

                      </div>

                  </div>

                  {/* Account Details */}
                  <div className="profile-section">

                      <h4>Account Information</h4>

                      <div className="profile-grid">

                          <div className="profile-field">
                              <label>Username</label>
                              <p>{custData.username}</p>
                          </div>

                          <div className="profile-field">
                              <label>Registration Date</label>
                              <p>{custData.signUpDate}</p>
                          </div>

                      </div>

                  </div>

              </div>
            </div>
            {/* My Profile Start */ }
    </>
    
  )
}

export default CustomerProfile