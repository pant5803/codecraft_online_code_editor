import React, { useState, useRef, useEffect } from 'react';
import MonacoEditor from '@monaco-editor/react';
import { FiPlay, FiSave, FiDownload, FiUpload, FiSettings, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import LanguageSelector from './LanguageSelector';
import OutputPanel from './OutputPanel';
import SaveModal from './SaveModal';
import SettingsModal from './SettingsModal';
import LoadingSpinner from '../common/LoadingSpinner';

const Editor = () => {
  const { user } = useAuth();
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [executionTime, setExecutionTime] = useState(0);
  const [memoryUsed, setMemoryUsed] = useState(0);
  const editorRef = useRef(null);

  // Default code templates
  const codeTemplates = {
    javascript: `// Welcome to CodeCraft!
console.log("Hello, World!");

// Try some JavaScript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("Fibonacci of 10:", fibonacci(10));`,
    python: `# Welcome to CodeCraft!
print("Hello, World!")

# Try some Python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print("Fibonacci of 10:", fibonacci(10))`,
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        
        // Try some Java
        System.out.println("Fibonacci of 10: " + fibonacci(10));
    }
    
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}`,
    cpp: `#include <iostream>
using namespace std;

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    cout << "Hello, World!" << endl;
    cout << "Fibonacci of 10: " << fibonacci(10) << endl;
    return 0;
}`,
    python3: `# Welcome to CodeCraft!
print("Hello, World!")

# Try some Python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print("Fibonacci of 10:", fibonacci(10))`
  };

  useEffect(() => {
    if (!code && codeTemplates[language]) {
      setCode(codeTemplates[language]);
    }
  }, [language]);

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const executeCode = async () => {
    if (!code.trim()) {
      toast.error('Please write some code first!');
      return;
    }

    setIsExecuting(true);
    setError('');
    setOutput('');
    setShowOutput(true);

    try {
      const startTime = Date.now();
      const response = await axios.post('/api/code/execute', {
        code,
        language,
        input
      });

      const totalTime = Date.now() - startTime;
      setExecutionTime(response.data.executionTime || 0);
      setMemoryUsed(response.data.memoryUsed || 0);

      if (response.data.error) {
        setError(response.data.error);
      } else {
        setOutput(response.data.output);
      }

      toast.success('Code executed successfully!');
    } catch (error) {
      const message = error.response?.data?.error || 'Code execution failed';
      setError(message);
      toast.error(message);
    } finally {
      setIsExecuting(false);
    }
  };

  const saveCode = () => {
    if (!code.trim()) {
      toast.error('Please write some code first!');
      return;
    }
    setShowSaveModal(true);
  };

  const downloadCode = () => {
    if (!code.trim()) {
      toast.error('Please write some code first!');
      return;
    }

    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${getFileExtension(language)}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Code downloaded successfully!');
  };

  const uploadCode = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCode(e.target.result);
        toast.success('Code uploaded successfully!');
      };
      reader.readAsText(file);
    }
  };

  const getFileExtension = (lang) => {
    const extensions = {
      javascript: 'js',
      python: 'py',
      java: 'java',
      cpp: 'cpp',
      c: 'c',
      csharp: 'cs',
      php: 'php',
      ruby: 'rb',
      go: 'go',
      rust: 'rs',
      swift: 'swift',
      kotlin: 'kt',
      typescript: 'ts',
      html: 'html',
      css: 'css',
      sql: 'sql',
      bash: 'sh',
      powershell: 'ps1'
    };
    return extensions[lang] || 'txt';
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const clearOutput = () => {
    setOutput('');
    setError('');
    setShowOutput(false);
  };

  const clearCode = () => {
    setCode('');
    setOutput('');
    setError('');
    setShowOutput(false);
  };

  return (
    <div className={`h-screen flex flex-col ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Toolbar */}
      <div className="bg-surface-light border-b border-border-color p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <LanguageSelector 
            language={language} 
            onLanguageChange={setLanguage} 
          />
          
          <button
            onClick={executeCode}
            disabled={isExecuting}
            className="btn btn-primary"
          >
            {isExecuting ? (
              <>
                <div className="spinner"></div>
                Running...
              </>
            ) : (
              <>
                <FiPlay />
                Run
              </>
            )}
          </button>

          <button onClick={saveCode} className="btn btn-secondary">
            <FiSave />
            Save
          </button>

          <button onClick={downloadCode} className="btn btn-secondary">
            <FiDownload />
            Download
          </button>

          <label className="btn btn-secondary cursor-pointer">
            <FiUpload />
            Upload
            <input
              type="file"
              accept=".js,.py,.java,.cpp,.c,.cs,.php,.rb,.go,.rs,.swift,.kt,.ts,.html,.css,.sql,.sh,.ps1,.txt"
              onChange={uploadCode}
              className="hidden"
            />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={clearCode} className="btn btn-secondary btn-sm">
            Clear
          </button>
          
          <button onClick={() => setShowSettings(true)} className="btn btn-secondary btn-sm">
            <FiSettings />
          </button>
          
          <button onClick={toggleFullscreen} className="btn btn-secondary btn-sm">
            {isFullscreen ? <FiMinimize2 /> : <FiMaximize2 />}
          </button>
        </div>
      </div>

      {/* Editor and Output */}
      <div className="flex-1 flex">
        {/* Code Editor */}
        <div className="flex-1">
          <MonacoEditor
            height="100%"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={setCode}
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              fontSize: user?.preferences?.fontSize || 14,
              tabSize: user?.preferences?.tabSize || 2,
              wordWrap: 'on',
              automaticLayout: true,
              scrollBeyondLastLine: false,
              roundedSelection: false,
              readOnly: false,
              cursorStyle: 'line',
              automaticLayout: true,
              contextmenu: true,
              mouseWheelZoom: true,
              quickSuggestions: true,
              suggestOnTriggerCharacters: true,
              acceptSuggestionOnEnter: 'on',
              tabCompletion: 'on',
              wordBasedSuggestions: true,
              parameterHints: {
                enabled: true
              },
              autoIndent: 'full',
              formatOnPaste: true,
              formatOnType: true
            }}
          />
        </div>

        {/* Output Panel */}
        {showOutput && (
          <OutputPanel
            output={output}
            error={error}
            input={input}
            setInput={setInput}
            executionTime={executionTime}
            memoryUsed={memoryUsed}
            onClear={clearOutput}
            onClose={() => setShowOutput(false)}
          />
        )}
      </div>

      {/* Modals */}
      {showSaveModal && (
        <SaveModal
          code={code}
          language={language}
          onClose={() => setShowSaveModal(false)}
        />
      )}

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
};

export default Editor; 