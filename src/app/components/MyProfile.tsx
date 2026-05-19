import { User, Mail, Phone, MapPin, Shield, Edit } from 'lucide-react';

interface MyProfileProps {
  userName: string;
  userType: 'buyer' | 'seller';
}

export function MyProfile({ userName, userType }: MyProfileProps) {
  return (
    <div className="flex-1 p-8">
      <div className="mb-8">
        <h2 className="text-gray-800 mb-2">My Profile</h2>
        <p className="text-gray-600">Manage your account information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl mb-4">
              {userName.charAt(0).toUpperCase()}
            </div>
            <h3 className="text-gray-800 mb-1">{userName}</h3>
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm mb-4">
              <Shield className="w-4 h-4" />
              Verified {userType === 'seller' ? 'Seller' : 'Buyer'}
            </span>
            <p className="text-sm text-gray-600 mb-4">
              Member since December 2025
            </p>
            <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Information Card */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-gray-800 mb-6">Personal Information</h3>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-50 rounded-lg">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Full Name</p>
                <p className="text-gray-800">{userName}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Email Address</p>
                <p className="text-gray-800">{userName.toLowerCase().replace(' ', '.')}@university.edu</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                <p className="text-gray-800">+63 912 345 6789</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-50 rounded-lg">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Campus Location</p>
                <p className="text-gray-800">Main Campus, Building A</p>
              </div>
            </div>
          </div>

          {userType === 'seller' && (
            <>
              <hr className="my-6" />
              <h3 className="text-gray-800 mb-6">Seller Information</h3>
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    ✓ Your student status has been verified. You can now list products on BUMarket.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-2xl text-blue-600 mb-1">12</p>
                    <p className="text-sm text-gray-600">Active Listings</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-2xl text-blue-600 mb-1">45</p>
                    <p className="text-sm text-gray-600">Total Sales</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-2xl text-blue-600 mb-1">4.8</p>
                    <p className="text-sm text-gray-600">Rating</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Security Section */}
      <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-gray-800 mb-4">Security Settings</h3>
        <div className="space-y-3">
          <button className="w-full text-left px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Change Password
          </button>
          <button className="w-full text-left px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Two-Factor Authentication
          </button>
          <button className="w-full text-left px-4 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
