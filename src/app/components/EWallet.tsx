import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, CreditCard } from 'lucide-react';

export function EWallet() {
  const transactions = [
    {
      id: 'TXN001',
      type: 'debit',
      description: 'Purchase - Homemade Strawberry Cake',
      amount: 250,
      date: '2025-12-09',
      status: 'completed'
    },
    {
      id: 'TXN002',
      type: 'credit',
      description: 'Sale - Engineering Textbook Bundle',
      amount: 1200,
      date: '2025-12-08',
      status: 'completed'
    },
    {
      id: 'TXN003',
      type: 'credit',
      description: 'Top Up via GCash',
      amount: 500,
      date: '2025-12-07',
      status: 'completed'
    },
    {
      id: 'TXN004',
      type: 'debit',
      description: 'Purchase - Coffee & Pastry Bundle',
      amount: 150,
      date: '2025-12-07',
      status: 'completed'
    },
    {
      id: 'TXN005',
      type: 'debit',
      description: 'Purchase - University Varsity Jacket',
      amount: 1500,
      date: '2025-12-05',
      status: 'completed'
    }
  ];

  const balance = 3450.50;

  return (
    <div className="flex-1 p-8">
      <div className="mb-8">
        <h2 className="text-gray-800 mb-2">E-Wallet</h2>
        <p className="text-gray-600">Manage your funds and transactions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-2 mb-4">
            <Wallet className="w-5 h-5" />
            <p className="text-sm opacity-90">Available Balance</p>
          </div>
          <p className="text-4xl mb-6">₱{balance.toFixed(2)}</p>
          <button className="w-full bg-white text-blue-600 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            Add Funds
          </button>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <ArrowDownLeft className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="text-gray-800 mb-2">Cash In</h4>
            <p className="text-sm text-gray-600">Add money to your wallet via GCash, bank transfer, or over-the-counter</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <ArrowUpRight className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="text-gray-800 mb-2">Cash Out</h4>
            <p className="text-sm text-gray-600">Transfer your earnings to your bank account or mobile wallet</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="text-gray-800 mb-2">Link Card</h4>
            <p className="text-sm text-gray-600">Connect your debit or credit card for instant payments</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Wallet className="w-6 h-6 text-orange-600" />
            </div>
            <h4 className="text-gray-800 mb-2">Auto Top-Up</h4>
            <p className="text-sm text-gray-600">Set up automatic top-up when balance is low</p>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-gray-800 mb-6">Transaction History</h3>
        <div className="space-y-4">
          {transactions.map(transaction => (
            <div key={transaction.id} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {transaction.type === 'credit' ? (
                    <ArrowDownLeft className="w-5 h-5 text-green-600" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div>
                  <p className="text-gray-800">{transaction.description}</p>
                  <p className="text-sm text-gray-500">{transaction.date} • {transaction.id}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`${
                  transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'credit' ? '+' : '-'}₱{transaction.amount.toFixed(2)}
                </p>
                <span className="text-xs text-gray-500 capitalize">{transaction.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-gray-800 mb-4">Linked Payment Methods</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-800">GCash</p>
                <p className="text-sm text-gray-500">•••• 1234</p>
              </div>
            </div>
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Primary</span>
          </div>
          <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors">
            + Add New Payment Method
          </button>
        </div>
      </div>
    </div>
  );
}
