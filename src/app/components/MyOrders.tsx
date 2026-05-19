import { Package, Clock, CheckCircle, XCircle } from 'lucide-react';

interface MyOrdersProps {
  userType: 'buyer' | 'seller';
}

export function MyOrders({ userType }: MyOrdersProps) {
  const orders = [
    {
      id: 'ORD001',
      product: 'Homemade Strawberry Cake',
      seller: 'Maria Santos',
      buyer: 'John Doe',
      price: 250,
      status: 'pending',
      date: '2025-12-09',
      location: 'Main Campus Building A'
    },
    {
      id: 'ORD002',
      product: 'Engineering Textbook Bundle',
      seller: 'Carlos Reyes',
      buyer: 'Jane Smith',
      price: 1200,
      status: 'confirmed',
      date: '2025-12-08',
      location: 'Engineering Building'
    },
    {
      id: 'ORD003',
      product: 'University Varsity Jacket',
      seller: 'Sofia Garcia',
      buyer: 'Mike Johnson',
      price: 1500,
      status: 'completed',
      date: '2025-12-05',
      location: 'Student Housing'
    },
    {
      id: 'ORD004',
      product: 'Coffee & Pastry Bundle',
      seller: 'Cafe Luna',
      buyer: 'Sarah Williams',
      price: 150,
      status: 'cancelled',
      date: '2025-12-07',
      location: 'Library Ground Floor'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'confirmed':
        return <Package className="w-5 h-5 text-blue-500" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex-1 p-8">
      <div className="mb-8">
        <h2 className="text-gray-800 mb-2">
          {userType === 'buyer' ? 'My Orders' : 'Orders Received'}
        </h2>
        <p className="text-gray-600">
          {userType === 'buyer' 
            ? 'Track your reservations and purchases' 
            : 'Manage orders from your customers'}
        </p>
      </div>

      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {getStatusIcon(order.status)}
                <div>
                  <h4 className="text-gray-800">{order.product}</h4>
                  <p className="text-sm text-gray-600">Order #{order.id}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs uppercase tracking-wide ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">
                  {userType === 'buyer' ? 'Seller' : 'Buyer'}
                </p>
                <p className="text-sm text-gray-800">
                  {userType === 'buyer' ? order.seller : order.buyer}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Price</p>
                <p className="text-sm text-gray-800">₱{order.price.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Date</p>
                <p className="text-sm text-gray-800">{order.date}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Location</p>
                <p className="text-sm text-gray-800">{order.location}</p>
              </div>
            </div>

            <div className="flex gap-3">
              {order.status === 'pending' && (
                <>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    {userType === 'buyer' ? 'Contact Seller' : 'Confirm Order'}
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    Cancel
                  </button>
                </>
              )}
              {order.status === 'confirmed' && (
                <>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                    {userType === 'buyer' ? 'Mark as Received' : 'Mark as Complete'}
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    Message
                  </button>
                </>
              )}
              {order.status === 'completed' && (
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  View Details
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
