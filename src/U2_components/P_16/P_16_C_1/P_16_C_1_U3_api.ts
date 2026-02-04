export async function fetchProductPackages(): Promise<any[]> {
  console.log('API Call: Fetching product packages from ProductCatalogService');
  
  return Promise.resolve([
    { id: 'pkg_1', name: 'Starter Pack', price: 9.99, diamondAmount: 100, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '100 diamonds.' },
    { id: 'pkg_2', name: 'Value Pack', price: 29.99, diamondAmount: 500, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '500 diamonds.' },
    { id: 'pkg_3', name: 'Pro Pack', price: 99.99, diamondAmount: 2000, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '2000 diamonds.' },
    { id: 'pkg_4', name: 'Mega Pack', price: 149.99, diamondAmount: 3500, gifUrl:'/static/images/P_16/P_16_E_6.gif', description: '3500 diamonds.' },
    { id: 'pkg_5', name: 'Giant Pack', price: 199.99, diamondAmount: 5000, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '5000 diamonds.' },
    { id: 'pkg_6', name: 'Ultimate Pack', price: 299.99, diamondAmount: 10000, gifUrl: '/static/images/P_16/P_16_E_6.gif', description: '10000 diamonds.' },
  ]);
}
