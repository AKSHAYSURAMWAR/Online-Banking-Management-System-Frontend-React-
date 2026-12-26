import axios from 'axios'
import React, { useEffect, useState } from 'react'

 function TransactionHistory() {

    let accData =  JSON.parse(localStorage.getItem('getAccDataKey') );

    const [transactionList, setTransactionList] = useState([]);


    async function getTransactions() {

    try {

        let response = await axios.get(`http://localhost:8080/getTransactionHistory/${accData.id}`);

        setTransactionList(response.data);
        console.log(response.data);

    } catch (error) {

        console.log(error.response?.status);
        console.log(error.response?.data);

        alert(
            error.response?.data ||
            "Unable to fetch transaction history"
        );
    }
}

    useEffect( () => {
        getTransactions();
    } ,[] );

  return (
    <div className="transaction-section">

        <h3>Recent Transactions</h3>

        <table>
            <thead>
                <tr>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Acter Balance</th>

                </tr>
            </thead>

            <tbody>
                { transactionList.map( (transactions) => (
                    <tr key={transactions.id}>
                        <td>{transactions.transactionType}</td>
                        <td>{transactions.transactionDate}</td>
                        <td className="credit">{transactions.amount}</td>
                        <td>{transactions.balanceAfter}</td>
                        
                    </tr>
                ))}
                

                
            </tbody>
        </table>

    </div>
    
  )
}

export default TransactionHistory