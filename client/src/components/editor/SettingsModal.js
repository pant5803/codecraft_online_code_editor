import React, { useState } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const SettingsModal = ({ onClose }) => {
  const { user, updatePreferences } = useAuth();
  const [settings, setSettings] = useState({
    fontSize: user?.preferences?.fontSize || 14,
    tabSize: user?.preferences?.tabSize || 2,
    theme: user?.preferences?.theme || 'dark',
    language: user?.preferences?.language || 'javascript'
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: name === 'fontSize' || name === 'tabSize' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      await updatePreferences(settings);
      onClose();
    } catch (error) {
      console.error('Settings update error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-surface-light border border-border-color rounded-lg w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border-color">
          <h2 className="text-text-primary font-semibold">Editor Settings</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Font Size */}
          <div>
            <label className="block text-text-primary text-sm font-medium mb-2">
              Font Size: {settings.fontSize}px
            </label>
            <input
              type="range"
              name="fontSize"
              min="10"
              max="24"
              value={settings.fontSize}
              onChange={handleChange}
              className="w-full"
            />
          </div>

          {/* Tab Size */}
          <div>
            <label className="block text-text-primary text-sm font-medium mb-2">
              Tab Size: {settings.tabSize} spaces
            </label>
            <input
              type="range"
              name="tabSize"
              min="2"
              max="8"
              value={settings.tabSize}
              onChange={handleChange}
              className="w-full"
            />
          </div>

          {/* Theme */}
          <div>
            <label className="block text-text-primary text-sm font-medium mb-2">
              Theme
            </label>
            <select
              name="theme"
              value={settings.theme}
              onChange={handleChange}
              className="input"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          {/* Default Language */}
          <div>
            <label className="block text-text-primary text-sm font-medium mb-2">
              Default Language
            </label>
            <select
              name="language"
              value={settings.language}
              onChange={handleChange}
              className="input"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="c">C</option>
              <option value="csharp">C#</option>
              <option value="php">PHP</option>
              <option value="ruby">Ruby</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
              <option value="swift">Swift</option>
              <option value="kotlin">Kotlin</option>
              <option value="typescript">TypeScript</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="sql">SQL</option>
              <option value="bash">Bash</option>
              <option value="powershell">PowerShell</option>
            </select>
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

export default SettingsModal; 