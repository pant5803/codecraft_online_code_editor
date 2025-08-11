import React, { useState } from 'react';
import { FiX, FiSave, FiTag, FiFolder, FiGlobe, FiLock } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';

const SaveModal = ({ code, language, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    folder: 'root',
    isPublic: false
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error('Please enter a title for your code');
      return;
    }

    setIsSaving(true);
    try {
      const tags = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      await axios.post('/api/code/save', {
        ...formData,
        code,
        language,
        tags
      });

      toast.success('Code saved successfully!');
      onClose();
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to save code';
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-surface-light border border-border-color rounded-lg w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border-color">
          <h2 className="text-text-primary font-semibold flex items-center gap-2">
            <FiSave />
            Save Code Snippet
          </h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-text-primary text-sm font-medium mb-2">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter a title for your code"
              className="input"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-text-primary text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what your code does..."
              className="input h-20 resize-none"
              rows="3"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-text-primary text-sm font-medium mb-2 flex items-center gap-2">
              <FiTag />
              Tags
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="Enter tags separated by commas"
              className="input"
            />
          </div>

          {/* Folder */}
          <div>
            <label className="block text-text-primary text-sm font-medium mb-2 flex items-center gap-2">
              <FiFolder />
              Folder
            </label>
            <input
              type="text"
              name="folder"
              value={formData.folder}
              onChange={handleChange}
              placeholder="Enter folder name"
              className="input"
            />
          </div>

          {/* Visibility */}
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="isPublic"
                checked={formData.isPublic}
                onChange={handleChange}
                className="w-4 h-4 text-primary-color bg-surface-light border-border-color rounded focus:ring-primary-color focus:ring-2"
              />
              <span className="text-text-primary text-sm font-medium">
                Make this code public
              </span>
            </label>
            {formData.isPublic ? (
              <FiGlobe className="text-text-secondary" size={16} />
            ) : (
              <FiLock className="text-text-secondary" size={16} />
            )}
          </div>

          {/* Language Info */}
          <div className="bg-surface-dark p-3 rounded border border-border-color">
            <div className="text-sm text-text-secondary">
              <span className="font-medium">Language:</span> {language}
            </div>
            <div className="text-sm text-text-secondary">
              <span className="font-medium">Lines:</span> {code.split('\n').length}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="btn btn-primary flex-1"
            >
              {isSaving ? (
                <>
                  <div className="spinner"></div>
                  Saving...
                </>
              ) : (
                <>
                  <FiSave />
                  Save
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SaveModal; 