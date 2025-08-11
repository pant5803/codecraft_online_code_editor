import React, { useState } from 'react';
import { FiUser, FiMail, FiEdit3, FiSave, FiX } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    bio: user?.bio || ''
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Profile update error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || '',
      email: user?.email || '',
      bio: user?.bio || ''
    });
    setIsEditing(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-text-primary mb-6">Profile</h1>

      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="card-title">Account Information</h2>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-secondary btn-sm"
            >
              <FiEdit3 />
              Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Avatar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-primary-color rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">
                {user?.username?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="text-text-primary font-semibold text-lg">{user?.username}</h3>
              <p className="text-text-secondary">Member since {new Date(user?.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Username */}
          <div className="mb-4">
            <label className="block text-text-primary text-sm font-medium mb-2">
              Username
            </label>
            {isEditing ? (
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="input"
                required
                minLength={3}
              />
            ) : (
              <p className="text-text-primary">{user?.username}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-text-primary text-sm font-medium mb-2">
              Email
            </label>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                required
              />
            ) : (
              <p className="text-text-primary">{user?.email}</p>
            )}
          </div>

          {/* Bio */}
          <div className="mb-6">
            <label className="block text-text-primary text-sm font-medium mb-2">
              Bio
            </label>
            {isEditing ? (
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="input h-24 resize-none"
                maxLength={500}
                placeholder="Tell us about yourself..."
              />
            ) : (
              <p className="text-text-primary">
                {user?.bio || 'No bio added yet.'}
              </p>
            )}
          </div>

          {/* Preferences */}
          <div className="border-t border-border-color pt-6 mb-6">
            <h3 className="text-text-primary font-semibold mb-4">Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-text-secondary text-sm mb-1">Theme</label>
                <p className="text-text-primary capitalize">{user?.preferences?.theme || 'dark'}</p>
              </div>
              <div>
                <label className="block text-text-secondary text-sm mb-1">Font Size</label>
                <p className="text-text-primary">{user?.preferences?.fontSize || 14}px</p>
              </div>
              <div>
                <label className="block text-text-secondary text-sm mb-1">Tab Size</label>
                <p className="text-text-primary">{user?.preferences?.tabSize || 2} spaces</p>
              </div>
              <div>
                <label className="block text-text-secondary text-sm mb-1">Default Language</label>
                <p className="text-text-primary capitalize">{user?.preferences?.language || 'javascript'}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          {isEditing && (
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isSaving}
                className="btn btn-primary"
              >
                {isSaving ? (
                  <>
                    <div className="spinner"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <FiSave />
                    Save Changes
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="btn btn-secondary"
              >
                <FiX />
                Cancel
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile; 