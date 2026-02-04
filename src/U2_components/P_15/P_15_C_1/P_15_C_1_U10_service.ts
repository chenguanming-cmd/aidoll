// Service: TransactionService



// This is a mock of a service call.

// In a real application, this would use axios, fetch, or a similar library

// to make a request to a backend API endpoint.

export async function getTransactions() {

  console.log('Fetching transactions from the backend...');

  // Simulating a network delay

  await new Promise(resolve => setTimeout(resolve, 1000));

  

  // Returning mock data that matches the IRecord interface

  return Promise.resolve([

    { orderId: 'TXN001', quantity: 10, assetUnit: 'Points', date: '2025-08-10' },

    { orderId: 'TXN002', quantity: 5, assetUnit: 'Credits', date: '2025-08-09' },

    { orderId: 'TXN003', quantity: 25, assetUnit: 'Points', date: '2025-08-08' },

  ]);

}