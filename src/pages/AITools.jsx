import { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import StatsBar from '../components/StatsBar';
import DragDropZone from '../components/DragDropZone';
import { copyToClipboard } from '../utils/textProcessing';

export default function AITools() {
  const [apiKey, setApiKey] = useState('');
  const [showConfig, setShowConfig] = useState(false);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('gemini_api_key');
    if (saved) setApiKey(saved);
    else setShowConfig(true);
  }, []);

  const saveKey = () => {
    localStorage.setItem('gemini_api_key', apiKey);
    setShowConfig(false);
    showToast('API Key saved securely!');
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const processWithAI = async (action, tone = '') => {
    if (!apiKey) {
      setShowConfig(true);
      return;
    }
    if (!input.trim()) return;

    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: apiKey });
      
      let prompt = '';
      if (action === 'summarize') {
        prompt = `Summarize the following text into concise, highly readable bullet points:\n\n${input}`;
      } else if (action === 'rewrite') {
        prompt = `Rewrite the following text in a ${tone} tone. Keep the core meaning but change the vocabulary and pacing appropriately:\n\n${input}`;
      } else if (action === 'grammar') {
        prompt = `Fix all grammar, spelling, and punctuation errors in the following text. Return ONLY the corrected text, nothing else:\n\n${input}`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      setOutput(response.text);
      showToast('AI processing complete!');
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Error communicating with Gemini.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-slide-up w-full">
      <div className="text-center mb-8 relative">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          <span className="gradient-text">True AI Assistant</span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          Powered by Gemini 2.5 Flash. Summarize, rewrite, and perfect your text.
        </p>
        <button 
          onClick={() => setShowConfig(!showConfig)}
          className="absolute top-0 right-0 text-slate-400 hover:text-white transition-colors"
          title="Configure API Key"
        >
          ⚙️ Settings
        </button>
      </div>

      {showConfig && (
        <div className="glass p-5 border border-indigo-500/50 mb-6 bg-indigo-900/20">
          <h3 className="font-bold text-white mb-2">Configure Gemini API</h3>
          <p className="text-xs text-slate-300 mb-4">
            SmartText AI runs 100% locally. Your API key is never sent to our servers. Get a free key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-indigo-400 underline">Google AI Studio</a>.
          </p>
          <div className="flex gap-2">
            <input 
              type="password" 
              className="text-input flex-1" 
              placeholder="Paste your Gemini API Key..."
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
            />
            <button onClick={saveKey} className="btn-primary whitespace-nowrap">
              Save Key
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Input area */}
        <div className="glass p-5 space-y-3 w-full">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Raw Text
          </h2>
          <DragDropZone isInputActive={true} onTextExtracted={(text) => setInput(text)}>
            <textarea
              className="text-area w-full"
              rows={12}
              placeholder="Paste text here or drop a file to process with AI..."
              value={input}
              onChange={e => setInput(e.target.value)}
            />
          </DragDropZone>
          
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button onClick={() => processWithAI('summarize')} disabled={loading || !input} className="btn-secondary text-sm py-2">
              📝 Summarize
            </button>
            <button onClick={() => processWithAI('grammar')} disabled={loading || !input} className="btn-secondary text-sm py-2">
              ✨ Fix Grammar
            </button>
            <div className="col-span-2 mt-2">
               <p className="text-xs text-slate-400 mb-2">Rewrite in Tone:</p>
               <div className="flex flex-wrap gap-2">
                 {['Professional', 'Casual', 'Academic', 'Sarcastic'].map(tone => (
                   <button 
                     key={tone} 
                     onClick={() => processWithAI('rewrite', tone)} 
                     disabled={loading || !input}
                     className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-xs text-slate-300 transition-colors"
                   >
                     {tone}
                   </button>
                 ))}
               </div>
            </div>
          </div>
        </div>

        {/* Output area */}
        <div className="glass p-5 space-y-3 w-full relative">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              AI Output
            </h2>
          </div>
          
          <textarea
            className="text-area w-full"
            rows={15}
            placeholder="AI results will appear here..."
            value={output}
            readOnly
          />

          {loading && (
             <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm rounded-xl">
               <div className="flex flex-col items-center">
                 <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                 <span className="mt-2 text-sm font-medium text-white">Gemini is thinking...</span>
               </div>
             </div>
          )}

          {output && !loading && <StatsBar text={output} />}
          
          {output && (
             <div className="flex justify-end mt-2">
               <button onClick={() => { copyToClipboard(output); showToast('Copied to clipboard!') }} className="btn-success text-xs py-1 px-3">
                 📋 Copy Results
               </button>
             </div>
          )}
        </div>
      </div>

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.type === 'success' ? '✅' : '❌'}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
