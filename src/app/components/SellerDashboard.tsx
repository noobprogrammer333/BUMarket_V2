import { useState } from 'react';
import { 
  DollarSign, 
  Star, 
  Calendar, 
  AlertTriangle,
  Clock,
  MapPin,
  CheckCircle,
  RefreshCw,
  Package,
  PauseCircle,
  LayoutDashboard,
  MessageCircle,
  Box,
  CalendarDays,
  User,
  Settings,
  LogOut,
  ChevronDown,
  X,
  Upload,
  Save
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SellerDashboardProps {
  userName: string;
  onLogout: () => void;
}

// Mock data for today's meet-ups
const todaysMeetups = [
  {
    id: 1,
    time: '1:00 PM',
    location: 'Main Library',
    buyer: 'Sarah Chen',
    item: 'Scientific Calculator',
    itemImage: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=200',
    status: 'pending'
  },
  {
    id: 2,
    time: '3:30 PM',
    location: 'Student Center',
    buyer: 'Mark Rodriguez',
    item: 'Engineering Textbook',
    itemImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=200',
    status: 'pending'
  },
  {
    id: 3,
    time: '5:00 PM',
    location: 'Cafeteria',
    buyer: 'Emma Wilson',
    item: 'Campus Hoodie',
    itemImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200',
    status: 'pending'
  }
];

// Mock data for recent messages
const recentMessages = [
  {
    id: 1,
    buyer: 'John Davis',
    message: 'Is this still available?',
    time: '5 min ago',
    unread: true
  },
  {
    id: 2,
    buyer: 'Lisa Wong',
    message: 'Can we meet at 2pm instead?',
    time: '15 min ago',
    unread: true
  },
  {
    id: 3,
    buyer: 'Michael Brown',
    message: 'Thanks! See you tomorrow.',
    time: '1 hour ago',
    unread: false
  }
];

export function SellerDashboard({ userName, onLogout }: SellerDashboardProps) {
  const [isAvailable, setIsAvailable] = useState(true);
  const [completedMeetups, setCompletedMeetups] = useState<number[]>([]);
  const [activeView, setActiveView] = useState<'dashboard' | 'messages' | 'inventory' | 'schedule' | 'profile' | 'settings'>('dashboard');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  
  // Profile form state
  const [profileData, setProfileData] = useState({
    displayName: userName,
    bio: 'Engineering Student | Selling old books and school supplies',
    locations: {
      cafeteria: true,
      library: true,
      gate1: false,
      studentCenter: true
    },
    paymentMethods: {
      gcash: '',
      maya: ''
    }
  });

  const handleMarkComplete = (id: number) => {
    setCompletedMeetups([...completedMeetups, id]);
  };

  const handleSaveProfile = () => {
    // Save profile logic here
    setShowEditProfileModal(false);
  };

  const unreadCount = recentMessages.filter(m => m.unread).length;

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'messages', label: 'Messages', icon: MessageCircle, badge: unreadCount },
    { id: 'inventory', label: 'My Inventory', icon: Box },
    { id: 'schedule', label: 'Meet-up Schedule', icon: CalendarDays },
    { id: 'profile', label: 'Shop Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <span>
              <span className="font-bold text-black text-[32px] font-[Archivo_Black]">BU</span>
              <span className="font-bold text-blue-600 text-[32px] font-[Archivo_Black]">M</span>
              <span className="text-blue-600 text-[24px]">arket</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Seller Dashboard</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'profile') {
                    setShowEditProfileModal(true);
                  } else {
                    setActiveView(item.id as any);
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                {item.badge && item.badge > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full min-w-[20px] text-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-200">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-slate-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-slate-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h1 className="text-slate-900">Welcome back, {userName}!</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-sm">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Verified Student
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {/* Status Toggle */}
                <div className="flex items-center gap-3 bg-slate-100 rounded-2xl p-1">
                  <button
                    onClick={() => setIsAvailable(true)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm ${
                      isAvailable
                        ? 'bg-emerald-500 text-white shadow-lg'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <span>🟢</span>
                    <span>Available</span>
                  </button>
                  <button
                    onClick={() => setIsAvailable(false)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm ${
                      !isAvailable
                        ? 'bg-red-500 text-white shadow-lg'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <span>🔴</span>
                    <span>In Class</span>
                  </button>
                </div>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 hover:bg-slate-50 rounded-xl p-2 transition-colors"
                  >
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1765648636065-fd5c0884b629?w=200"
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-100"
                    />
                    <ChevronDown className="w-4 h-4 text-slate-600" />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-10">
                      <button
                        onClick={() => {
                          setShowEditProfileModal(true);
                          setShowUserMenu(false);
                        }}
                        className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <User className="w-4 h-4" />
                        Edit Profile
                      </button>
                      <button
                        onClick={onLogout}
                        className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-6">
          {activeView === 'dashboard' && (
            <>
              {/* Actionable Metrics Grid - 4 Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Card 1: Revenue Split */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-indigo-100 p-3 rounded-xl">
                      <DollarSign className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h3 className="text-slate-600">Revenue</h3>
                  </div>
                  <p className="text-slate-900 mb-4">₱12,450</p>
                  <div className="space-y-2 pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Cash (COD)</span>
                      <span className="text-emerald-600">₱8,200</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Digital (Paid)</span>
                      <span className="text-indigo-600">₱4,250</span>
                    </div>
                  </div>
                </div>

                {/* Card 2: Reputation */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-amber-100 p-3 rounded-xl">
                      <Star className="w-6 h-6 text-amber-600" />
                    </div>
                    <h3 className="text-slate-600">Reputation</h3>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-slate-900">4.9/5</p>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < 5 ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Trust Score</span>
                      <span className="text-emerald-600">Excellent</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Punctuality</span>
                      <span className="text-emerald-600">98%</span>
                    </div>
                  </div>
                </div>

                {/* Card 3: Active Orders */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-blue-100 p-3 rounded-xl">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-slate-600">Active Orders</h3>
                  </div>
                  <p className="text-slate-900 mb-4">{todaysMeetups.length}</p>
                  <div className="space-y-2 pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Today's Meet-ups</span>
                      <span className="text-indigo-600">{todaysMeetups.filter(m => !completedMeetups.includes(m.id)).length} pending</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">This Week</span>
                      <span className="text-slate-600">8 total</span>
                    </div>
                  </div>
                </div>

                {/* Card 4: Inventory Health */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-red-100 p-3 rounded-xl">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-slate-600">Low Stock Alerts</h3>
                  </div>
                  <p className="text-slate-900 mb-4">12 Items</p>
                  <div className="space-y-2 pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Low on Stock</span>
                      <span className="text-red-600">3 items</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Out of Stock</span>
                      <span className="text-slate-600">1 item</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Meet-up Timeline Widget */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Upcoming Meet-ups */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-slate-900">Upcoming Meet-ups</h2>
                      <span className="text-sm text-slate-500">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {todaysMeetups.map((meetup) => {
                        const isCompleted = completedMeetups.includes(meetup.id);
                        
                        return (
                          <div
                            key={meetup.id}
                            className={`border border-slate-200 rounded-2xl p-5 transition-all ${
                              isCompleted ? 'bg-emerald-50 border-emerald-200 opacity-60' : 'bg-white hover:shadow-md'
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              {/* Time Badge */}
                              <div className="bg-indigo-100 rounded-xl px-4 py-3 text-center min-w-[90px]">
                                <Clock className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
                                <p className="text-sm text-indigo-600">{meetup.time}</p>
                              </div>

                              {/* Item Image */}
                              <ImageWithFallback
                                src={meetup.itemImage}
                                alt={meetup.item}
                                className="w-20 h-20 object-cover rounded-xl"
                              />

                              {/* Details */}
                              <div className="flex-1">
                                <h3 className="text-slate-900 mb-1">{meetup.item}</h3>
                                <p className="text-slate-600 mb-2">Buyer: {meetup.buyer}</p>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                  <MapPin className="w-4 h-4" />
                                  <span>{meetup.location}</span>
                                </div>
                              </div>

                              {/* Action Button */}
                              {!isCompleted ? (
                                <button
                                  onClick={() => handleMarkComplete(meetup.id)}
                                  className="px-5 py-2.5 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors flex items-center gap-2"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                  Complete
                                </button>
                              ) : (
                                <div className="px-5 py-2.5 bg-emerald-100 text-emerald-700 rounded-xl flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4" />
                                  Done
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Recent Messages Widget */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-slate-900">Recent Messages</h2>
                      <button 
                        onClick={() => setActiveView('messages')}
                        className="text-sm text-indigo-600 hover:underline"
                      >
                        View All Messages
                      </button>
                    </div>

                    <div className="space-y-3">
                      {recentMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`border border-slate-200 rounded-xl p-4 hover:bg-slate-50 transition-colors ${
                            msg.unread ? 'bg-indigo-50 border-indigo-200' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-slate-900">{msg.buyer}</h4>
                                {msg.unread && (
                                  <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                                )}
                              </div>
                              <p className="text-sm text-slate-600 mb-2">{msg.message}</p>
                              <p className="text-xs text-slate-500">{msg.time}</p>
                            </div>
                            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm">
                              Reply
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Actions Panel */}
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <h2 className="text-slate-900 mb-6">Quick Actions</h2>

                    <div className="space-y-3">
                      <button className="w-full flex items-center gap-3 px-5 py-4 bg-indigo-50 text-indigo-700 rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-200">
                        <Clock className="w-5 h-5" />
                        <span>Update Free Schedule</span>
                      </button>

                      <button className="w-full flex items-center gap-3 px-5 py-4 bg-emerald-50 text-emerald-700 rounded-xl hover:bg-emerald-100 transition-colors border border-emerald-200">
                        <RefreshCw className="w-5 h-5" />
                        <span>Restock Items</span>
                      </button>

                      <button className="w-full flex items-center gap-3 px-5 py-4 bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition-colors border border-purple-200">
                        <Package className="w-5 h-5" />
                        <span>Add New Product</span>
                      </button>

                      <button className="w-full flex items-center gap-3 px-5 py-4 bg-amber-50 text-amber-700 rounded-xl hover:bg-amber-100 transition-colors border border-amber-200">
                        <PauseCircle className="w-5 h-5" />
                        <span>Pause Shop (Exam Mode)</span>
                      </button>
                    </div>

                    {/* Quick Stats */}
                    <div className="mt-8 pt-6 border-t border-slate-200">
                      <h3 className="text-slate-700 mb-4">This Week</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Completed Meetups</span>
                          <span className="text-sm text-slate-900">12</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">New Messages</span>
                          <span className="text-sm text-indigo-600">5</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Total Views</span>
                          <span className="text-sm text-slate-900">234</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Other Views Placeholder */}
          {activeView === 'messages' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
              <MessageCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h2 className="text-slate-900 mb-2">Messages</h2>
              <p className="text-slate-500">Full messaging interface coming soon</p>
            </div>
          )}

          {activeView === 'inventory' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
              <Box className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h2 className="text-slate-900 mb-2">My Inventory</h2>
              <p className="text-slate-500">Product management interface coming soon</p>
            </div>
          )}

          {activeView === 'schedule' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
              <CalendarDays className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h2 className="text-slate-900 mb-2">Meet-up Schedule</h2>
              <p className="text-slate-500">Calendar view coming soon</p>
            </div>
          )}

          {activeView === 'settings' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
              <Settings className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h2 className="text-slate-900 mb-2">Settings</h2>
              <p className="text-slate-500">Account settings coming soon</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfileModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
              <h2 className="text-slate-900">Edit Shop Profile</h2>
              <button
                onClick={() => setShowEditProfileModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Display Name & Bio */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">Display Name</label>
                <input
                  type="text"
                  value={profileData.displayName}
                  onChange={(e) => setProfileData({ ...profileData, displayName: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-2">Bio</label>
                <textarea
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="E.g., Engineering Student | Selling old books and school supplies"
                />
              </div>

              {/* Campus Locations */}
              <div>
                <label className="block text-sm text-slate-700 mb-3">Preferred Meet-up Locations</label>
                <div className="space-y-2">
                  {[
                    { id: 'cafeteria', label: 'Cafeteria' },
                    { id: 'library', label: 'Main Library' },
                    { id: 'gate1', label: 'Gate 1' },
                    { id: 'studentCenter', label: 'Student Center' }
                  ].map((location) => (
                    <label key={location.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100">
                      <input
                        type="checkbox"
                        checked={profileData.locations[location.id as keyof typeof profileData.locations]}
                        onChange={(e) => setProfileData({
                          ...profileData,
                          locations: {
                            ...profileData.locations,
                            [location.id]: e.target.checked
                          }
                        })}
                        className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                      />
                      <span className="text-slate-700">{location.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-sm text-slate-700 mb-3">Payment QR Codes</label>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-2">GCash QR Code</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600">Click to upload GCash QR</p>
                      <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 5MB</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-slate-600 mb-2">Maya QR Code</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600">Click to upload Maya QR</p>
                      <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 5MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 p-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowEditProfileModal(false)}
                className="px-6 py-2.5 text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
