import React from 'react';
import { FiX, FiTrash2, FiCopy, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';

const OutputPanel = ({ 
  output, 
  error, 
  input, 
  setInput, 
  executionTime, 
  memoryUsed, 
  onClear, 
  onClose 
}) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const downloadOutput = () => {
    const content = output || error || 'No output';
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'output.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Output downloaded!');
  };

  return (
    <div className="w-96 bg-surface-light border-l border-border-color flex flex-col">
      {/* Header */}
      <div className="bg-surface-dark border-b border-border-color p-3 flex items-center justify-between">
        <h3 className="text-text-primary font-medium">Output</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={downloadOutput}
            className="p-1 text-text-secondary hover:text-text-primary transition-colors"
            title="Download output"
          >
            <FiDownload size={16} />
          </button>
          <button
            onClick={onClear}
            className="p-1 text-text-secondary hover:text-text-primary transition-colors"
            title="Clear output"
          >
            <FiTrash2 size={16} />
          </button>
          <button
            onClick={onClose}
            className="p-1 text-text-secondary hover:text-text-primary transition-colors"
            title="Close panel"
          >
            <FiX size={16} />
          </button>
        </div>
      </div>

      {/* Stats */}
      {(executionTime > 0 || memoryUsed > 0) && (
        <div className="bg-surface-dark border-b border-border-color p-3">
          <div className="flex items-center justify-between text-sm text-text-secondary">
            <span>Execution Time: {executionTime}ms</span>
            <span>Memory: {memoryUsed}KB</span>
          </div>
        </div>
      )}

      {/* Input Section */}
      <div className="border-b border-border-color">
        <div className="p-3 bg-surface-dark">
          <h4 className="text-text-primary text-sm font-medium mb-2">Input</h4>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter input for your program..."
            className="w-full h-20 p-2 bg-surface-light border border-border-color rounded text-sm text-text-primary resize-none focus:border-primary-color focus:outline-none"
          />
        </div>
      </div>

      {/* Output Section */}
      <div className="flex-1 overflow-auto">
        {error ? (
          <div className="p-3">
            <h4 className="text-error-color text-sm font-medium mb-2 flex items-center justify-between">
              Error
              <button
                onClick={() => copyToClipboard(error)}
                className="p-1 text-error-color hover:bg-error-color hover:bg-opacity-10 rounded transition-colors"
                title="Copy error"
              >
                <FiCopy size={14} />
              </button>
            </h4>
            <pre className="text-error-color text-sm bg-error-color bg-opacity-10 p-3 rounded border border-error-color border-opacity-20 whitespace-pre-wrap overflow-x-auto">
              {error}
            </pre>
          </div>
        ) : output ? (
          <div className="p-3">
            <h4 className="text-success-color text-sm font-medium mb-2 flex items-center justify-between">
              Output
              <button
                onClick={() => copyToClipboard(output)}
                className="p-1 text-success-color hover:bg-success-color hover:bg-opacity-10 rounded transition-colors"
                title="Copy output"
              >
                <FiCopy size={14} />
              </button>
            </h4>
            <pre className="text-text-primary text-sm bg-success-color bg-opacity-10 p-3 rounded border border-success-color border-opacity-20 whitespace-pre-wrap overflow-x-auto">
              {output}
            </pre>
          </div>
        ) : (
          <div className="p-3 text-center text-text-secondary">
            <p className="text-sm">No output yet. Run your code to see results.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputPanel; 