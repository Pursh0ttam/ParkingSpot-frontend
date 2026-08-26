import { useState, useEffect } from 'react';
import { FiUser, FiPhone, FiMail, FiLock, FiTruck, FiCreditCard, FiCamera, FiSave, FiPlus, FiTrash2, FiEdit2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import userService from '../services/userService';

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Personal info state
  const [personalInfo, setPersonalInfo] = useState({
    name: '',
    email: '',
    phone: '',
  });

  // User role and avatar
  const [userRole, setUserRole] = useState('driver');
  const [userAvatar, setUserAvatar] = useState(null);

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  // Vehicles state
  const [vehicles, setVehicles] = useState([]);
  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    type: 'car',
    brand: '',
    model: '',
    color: '',
    plateNumber: '',
  });

  // Payout state
  const [payout, setPayout] = useState({
    method: 'upi',
    upiId: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
  });

  // Fetch profile and vehicles on mount
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [profileResult, vehiclesResult] = await Promise.all([
          userService.getProfile(),
          userService.getVehicles(),
        ]);

        const profile = profileResult.data;
        setPersonalInfo({
          name: profile.name || '',
          email: profile.email || '',
          phone: profile.phone || '',
        });
        setUserRole(profile.role || 'driver');
        setUserAvatar(profile.avatar || null);
        if (profile.payout) {
          setPayout(profile.payout);
        }

        const vehiclesData = vehiclesResult.data?.vehicles || vehiclesResult.data || [];
        setVehicles(vehiclesData.map((v) => ({
          id: v._id || v.id,
          type: v.type,
          brand: v.brand,
          model: v.model,
          color: v.color,
          plateNumber: v.plateNumber,
        })));
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load profile');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSavePersonal = async () => {
    setIsSaving(true);
    try {
      await userService.updateProfile(personalInfo);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleChangePassword = async () => {
    const errors = {};
    if (!passwordData.currentPassword) errors.currentPassword = 'Required';
    if (!passwordData.newPassword) errors.newPassword = 'Required';
    else if (passwordData.newPassword.length < 6) errors.newPassword = 'Min 6 characters';
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setPasswordErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      await userService.updateProfile({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      toast.success('Password changed successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    }
  };

  const handleAddVehicle = async () => {
    if (!newVehicle.brand || !newVehicle.plateNumber) {
      toast.error('Brand and plate number are required');
      return;
    }

    try {
      const result = await userService.addVehicle(newVehicle);
      const added = result.data;
      setVehicles((prev) => [...prev, {
        id: added._id || added.id || Date.now(),
        type: added.type || newVehicle.type,
        brand: added.brand || newVehicle.brand,
        model: added.model || newVehicle.model,
        color: added.color || newVehicle.color,
        plateNumber: added.plateNumber || newVehicle.plateNumber,
      }]);
      setNewVehicle({ type: 'car', brand: '', model: '', color: '', plateNumber: '' });
      setShowAddVehicle(false);
      toast.success('Vehicle added!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add vehicle');
    }
  };

  const handleRemoveVehicle = async (id) => {
    try {
      await userService.deleteVehicle(id);
      setVehicles((prev) => prev.filter((v) => v.id !== id));
      toast.success('Vehicle removed');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove vehicle');
    }
  };

  const handleSavePayout = async () => {
    try {
      await userService.updateProfile({ payout });
      toast.success('Payout settings saved!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save payout settings');
    }
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: FiUser },
    { id: 'vehicles', label: 'My Vehicles', icon: FiTruck },
    { id: 'payout', label: 'Payout', icon: FiCreditCard },
    { id: 'security', label: 'Security', icon: FiLock },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-500 mt-1">Manage your account settings</p>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {/* Avatar Section */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-8">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                  {userAvatar ? (
                    <img src={userAvatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <FiUser className="text-white text-3xl" />
                  )}
                </div>
                <button
                  className="absolute bottom-0 right-0 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-100"
                  aria-label="Change profile photo"
                >
                  <FiCamera className="text-gray-600 text-sm" />
                </button>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{personalInfo.name}</h2>
                <p className="text-white/80 text-sm capitalize">{userRole} Account</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <tab.icon className="text-base" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Personal Info Tab */}
            {activeTab === 'personal' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-sm text-primary-600 font-medium flex items-center gap-1 hover:text-primary-700"
                    >
                      <FiEdit2 className="text-sm" /> Edit
                    </button>
                  ) : (
                    <button
                      onClick={handleSavePersonal}
                      disabled={isSaving}
                      className="btn-primary text-sm flex items-center gap-1"
                    >
                      <FiSave className="text-sm" />
                      {isSaving ? 'Saving...' : 'Save'}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <div className="relative">
                      <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={personalInfo.name}
                        onChange={handlePersonalChange}
                        disabled={!isEditing}
                        className={`input-field pl-10 ${!isEditing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <div className="relative">
                      <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={personalInfo.email}
                        onChange={handlePersonalChange}
                        disabled={!isEditing}
                        className={`input-field pl-10 ${!isEditing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <div className="relative">
                      <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={personalInfo.phone}
                        onChange={handlePersonalChange}
                        disabled={!isEditing}
                        className={`input-field pl-10 ${!isEditing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Vehicles Tab */}
            {activeTab === 'vehicles' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">My Vehicles</h3>
                  <button
                    onClick={() => setShowAddVehicle(!showAddVehicle)}
                    className="btn-primary text-sm flex items-center gap-1"
                  >
                    <FiPlus /> Add Vehicle
                  </button>
                </div>

                {/* Add Vehicle Form */}
                {showAddVehicle && (
                  <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200">
                    <h4 className="font-medium text-gray-800 mb-3">New Vehicle</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Vehicle Type</label>
                        <select
                          value={newVehicle.type}
                          onChange={(e) => setNewVehicle((prev) => ({ ...prev, type: e.target.value }))}
                          className="input-field text-sm"
                        >
                          <option value="bike">🏍️ Bike</option>
                          <option value="car">🚗 Car</option>
                          <option value="suv">🚙 SUV</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Brand</label>
                        <input
                          type="text"
                          value={newVehicle.brand}
                          onChange={(e) => setNewVehicle((prev) => ({ ...prev, brand: e.target.value }))}
                          placeholder="e.g., Hyundai"
                          className="input-field text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Model</label>
                        <input
                          type="text"
                          value={newVehicle.model}
                          onChange={(e) => setNewVehicle((prev) => ({ ...prev, model: e.target.value }))}
                          placeholder="e.g., i20"
                          className="input-field text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Color</label>
                        <input
                          type="text"
                          value={newVehicle.color}
                          onChange={(e) => setNewVehicle((prev) => ({ ...prev, color: e.target.value }))}
                          placeholder="e.g., White"
                          className="input-field text-sm"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-gray-600 mb-1">Plate Number</label>
                        <input
                          type="text"
                          value={newVehicle.plateNumber}
                          onChange={(e) => setNewVehicle((prev) => ({ ...prev, plateNumber: e.target.value.toUpperCase() }))}
                          placeholder="e.g., KA 01 AB 1234"
                          className="input-field text-sm uppercase"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button onClick={handleAddVehicle} className="btn-primary text-sm">
                        Save Vehicle
                      </button>
                      <button
                        onClick={() => setShowAddVehicle(false)}
                        className="btn-outline text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Vehicle List */}
                {vehicles.length === 0 ? (
                  <div className="text-center py-10">
                    <FiTruck className="mx-auto text-4xl text-gray-300 mb-3" />
                    <p className="text-gray-500">No vehicles added yet</p>
                    <p className="text-sm text-gray-400">Add your vehicle to speed up bookings</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {vehicles.map((vehicle) => (
                      <div
                        key={vehicle.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">
                            {vehicle.type === 'bike' ? '🏍️' : vehicle.type === 'suv' ? '🚙' : '🚗'}
                          </span>
                          <div>
                            <p className="font-medium text-gray-900">
                              {vehicle.brand} {vehicle.model}
                            </p>
                            <p className="text-sm text-gray-500">
                              {vehicle.plateNumber} • {vehicle.color}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveVehicle(vehicle.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          aria-label="Remove vehicle"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Payout Tab */}
            {activeTab === 'payout' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payout Settings</h3>
                <p className="text-sm text-gray-500 mb-6">
                  Configure how you receive payments for your parking spot bookings.
                </p>

                {/* Payment Method Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setPayout((prev) => ({ ...prev, method: 'upi' }))}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium border-2 transition-all ${
                        payout.method === 'upi'
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      📱 UPI
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayout((prev) => ({ ...prev, method: 'bank' }))}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium border-2 transition-all ${
                        payout.method === 'bank'
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      🏦 Bank Transfer
                    </button>
                  </div>
                </div>

                {/* UPI Form */}
                {payout.method === 'upi' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID</label>
                    <input
                      type="text"
                      value={payout.upiId}
                      onChange={(e) => setPayout((prev) => ({ ...prev, upiId: e.target.value }))}
                      placeholder="yourname@upi"
                      className="input-field max-w-md"
                    />
                  </div>
                )}

                {/* Bank Transfer Form */}
                {payout.method === 'bank' && (
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                      <input
                        type="text"
                        value={payout.bankName}
                        onChange={(e) => setPayout((prev) => ({ ...prev, bankName: e.target.value }))}
                        placeholder="e.g., State Bank of India"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
                      <input
                        type="text"
                        value={payout.accountNumber}
                        onChange={(e) => setPayout((prev) => ({ ...prev, accountNumber: e.target.value }))}
                        placeholder="Enter account number"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">IFSC Code</label>
                      <input
                        type="text"
                        value={payout.ifscCode}
                        onChange={(e) => setPayout((prev) => ({ ...prev, ifscCode: e.target.value.toUpperCase() }))}
                        placeholder="e.g., SBIN0001234"
                        className="input-field uppercase"
                      />
                    </div>
                  </div>
                )}

                <button onClick={handleSavePayout} className="btn-primary mt-6 flex items-center gap-2">
                  <FiSave /> Save Payout Settings
                </button>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h3>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                      className="input-field"
                    />
                    {passwordErrors.currentPassword && (
                      <p className="text-red-500 text-xs mt-1">{passwordErrors.currentPassword}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                      className="input-field"
                    />
                    {passwordErrors.newPassword && (
                      <p className="text-red-500 text-xs mt-1">{passwordErrors.newPassword}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Confirm new password"
                      className="input-field"
                    />
                    {passwordErrors.confirmPassword && (
                      <p className="text-red-500 text-xs mt-1">{passwordErrors.confirmPassword}</p>
                    )}
                  </div>

                  <button onClick={handleChangePassword} className="btn-primary flex items-center gap-2">
                    <FiLock /> Update Password
                  </button>
                </div>

                {/* Danger Zone */}
                <div className="mt-10 pt-6 border-t border-gray-200">
                  <h4 className="text-md font-semibold text-red-600 mb-2">Danger Zone</h4>
                  <p className="text-sm text-gray-500 mb-3">
                    Once you delete your account, there is no going back.
                  </p>
                  <button className="px-4 py-2 border-2 border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
