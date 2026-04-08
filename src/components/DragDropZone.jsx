import { useState, useRef } from 'react';
import { parseFileContent } from '../utils/fileParser';

export default function DragDropZone({ onTextExtracted, isInputActive, children }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const dropRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragIn = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      // Only care if it's the input area taking a drop
      if (isInputActive) setIsDragging(true);
    }
  };

  const handleDragOut = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setError('');

    if (!isInputActive) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setIsProcessing(true);
      try {
        const text = await parseFileContent(file);
        if (text) {
          onTextExtracted(text);
        } else {
          setError('File was empty');
        }
      } catch (err) {
        setError(err.toString());
      } finally {
        setIsProcessing(false);
      }
    }
  };

  return (
    <div 
      className="relative w-full"
      ref={dropRef}
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      {children}
      
      {isInputActive && isDragging && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-indigo-900/80 backdrop-blur-sm rounded-xl border-2 border-dashed border-indigo-400">
          <div className="text-center p-6 bg-slate-900/50 rounded-xl shadow-2xl">
            <span className="text-4xl block mb-2">📄</span>
            <h3 className="text-lg font-bold text-white">Drop File Here</h3>
            <p className="text-sm text-indigo-200">Supports .txt, .pdf, .docx, .md, .csv</p>
          </div>
        </div>
      )}

      {isInputActive && isProcessing && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm rounded-xl">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white font-medium mt-3">Reading document...</p>
          </div>
        </div>
      )}

      {isInputActive && error && (
        <div className="absolute bottom-2 left-2 right-2 z-50 bg-rose-500/90 text-white text-xs p-2 rounded-lg text-center backdrop-blur shadow-lg flex justify-between items-center">
          <span>❌ {error}</span>
          <button onClick={() => setError('')} className="ml-2 font-bold cursor-pointer">×</button>
        </div>
      )}
    </div>
  );
}
