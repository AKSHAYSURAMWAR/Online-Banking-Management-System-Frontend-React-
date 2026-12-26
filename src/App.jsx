import { useState } from 'react'
import Login from './pages/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './pages/Register'
import CustomerDashboard from './pages/CustomerDashboard'
import CustomerProfile from './pages/CustomerProfile'
import CreateNewAccount from './pages/CreateNewAccount'
import SearchAccount from './pages/SearchAccount'
import MainDashboard from './pages/MainDashboard'
import AdminDashboard from './pages/AdminDashboard'

function App() {

  return (
    <>
      <BrowserRouter>
        
        <Routes>
          <Route path='/' element={<MainDashboard></MainDashboard>}></Route>

          <Route path='/login' element={<Login></Login>}></Route>

          <Route path='/register' element={<Register></Register>}></Route>
          <Route path='/customerDashboard/*' element={<CustomerDashboard></CustomerDashboard>}></Route>
          <Route path='/customerProfile' element={<CustomerProfile></CustomerProfile>}></Route>
          <Route path='/createNewAccount' element={<CreateNewAccount></CreateNewAccount>}></Route>
          <Route path='/searchAccount' element={<SearchAccount></SearchAccount>}></Route>
          <Route path='/mainDashboard' element={<MainDashboard></MainDashboard>}></Route>

          <Route path='/adminDashboard/*' element={<AdminDashboard></AdminDashboard>}> </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
