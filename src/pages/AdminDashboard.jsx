
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import '../css/CustomerProfile.css'
import '../css/Myprofile.css'
import '../css/Creditpage.css'
import SearchCustomer from './SearchCustomer'
import ShowAllCustomer from './ShowAllCustomer'
import UpdateCustomerDetails from './UpdateCustomerDetails'

function AdminDashboard() {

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
              <span>Admin</span>
              <span className="profile-icon">👤</span>
          </div>

      </header>

      <div className="dashboard-body">

          {/* Sidebar */}
          <aside className="sidebar">

              <h4>Admin Dashboard</h4>

              <NavLink to="/adminDashboard/searchCustomer">
                  ⚙️ Search Customer
              </NavLink>

              <NavLink to="/adminDashboard/showAllCustomer" >
                  🏠 All Customers
              </NavLink>

              <NavLink to="">
                  👤 Admin Profile
              </NavLink>

              <button className="logout-btn" onClick={logout}>
                  🚪 Logout
              </button>

          </aside>

          {/* Main Content */}
          <main className="dashboard-content">

            <Routes>
                <Route index element={<SearchCustomer></SearchCustomer>}></Route>
                <Route path='searchCustomer' element={<SearchCustomer></SearchCustomer>}></Route>
                <Route path='showAllCustomer' element={<ShowAllCustomer></ShowAllCustomer>}></Route>
                <Route path='updateCustomer' element={<UpdateCustomerDetails></UpdateCustomerDetails> }></Route>
                
            </Routes>

          </main>

      </div>

    </div>
  )
}

export default AdminDashboard