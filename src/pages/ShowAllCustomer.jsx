import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/ShowAllCustomer.css';

function ShowAllCustomer() {

    const [customers, setCustomers] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const [error, setError] = useState('');

    // Fetch all customers
    useEffect(() => {
        async function getAllCustomers() {

            try {
                setError('');

                let response = await axios.get('http://localhost:8080/getAllCustomers');

                setCustomers(response.data);
                console.log(response.data);

            } catch (error) {
                    console.log(error);
                    setError('Unable to fetch customer details');
            }
        }

        getAllCustomers();
    }, []);


    // Search customer
    const filteredCustomers = customers.filter((customer) => {

        const fullName = [
            customer.firstName,
            customer.middleName,
            customer.lastName
        ].filter(Boolean).join(' ').toLowerCase();

        const search = searchValue.toLowerCase().trim();

        return (
            fullName.includes(search) ||
            (customer.email || '').toLowerCase().includes(search) ||
            String(customer.mobileNo || '').includes(search) ||
            (customer.username || '').toLowerCase().includes(search)
        );

    });


    // Format Date
    const formatDate = (date) => {

        if (!date) return 'N/A';

        return new Date(date).toLocaleDateString('en-IN');

    };


    return (

        <div className="all-customer-page">

            {/* Page Heading */}

            <div className="all-customer-heading">

                <h2>All Customers</h2>

                <p>
                    View and manage all registered bank customers.
                </p>

            </div>


            {/* Customer Count */}

            <div className="all-customer-count-card">

                <div className="customer-count-icon">
                    👥
                </div>

                <div>

                    <p>Total Registered Customers</p>

                    <h2>{customers.length}</h2>

                </div>

            </div>


            {/* Customer Search */}

            <div className="all-customer-search-card">

                <h3>Customer Directory</h3>

                <p>
                    Search customers using name 
                </p>

                <input
                    type="text"
                    placeholder="Search customer by name..."
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                />

                <div className="customer-result-count">
                    Showing {filteredCustomers.length} of {customers.length} customers
                </div>

            </div>


            {/* Customer Table */}

            <div className="all-customer-table-card">

                <h3>Customer Information</h3>

                {error && (
                    <p className="customer-error">
                        {error}
                    </p>
                )}

                    <div className="all-customer-table-container">

                        <table>

                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Customer Name</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Mobile Number</th>
                                    <th>Age</th>
                                    <th>Gender</th>
                                    <th>Date of Birth</th>
                                    <th>Registration Date</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredCustomers.length > 0 ? (

                                    filteredCustomers.map((customer, index) => (

                                        <tr key={customer.id ?? customer.customerId ?? index}>

                                            <td>{index + 1}</td>

                                            <td>
                                                {[
                                                    customer.firstName,
                                                    customer.middleName,
                                                    customer.lastName
                                                ].filter(Boolean).join(' ')}
                                            </td>

                                            <td>{customer.username || 'N/A'}</td>

                                            <td>{customer.email || 'N/A'}</td>

                                            <td>{customer.mobileNo || 'N/A'}</td>

                                            <td>{customer.age ?? 'N/A'}</td>

                                            <td>{customer.gender || 'N/A'}</td>

                                            <td>{formatDate(customer.dob)}</td>

                                            <td>{formatDate(customer.signUpDate)}</td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="9" className="no-customer">
                                            No customer records found.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

            </div>

        </div>

    );

}

export default ShowAllCustomer;
