
import React, { useState } from 'react';
import { Language, AppSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  settings: AppSettings;
  onSave: (newSettings: AppSettings) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, lang, settings, onSave }) => {
  const [formData, setFormData] = useState<AppSettings>(settings);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'error' | null>(null);

  if (!isOpen) return null;

  const t = {
    title: lang === 'zh' ? '数据源设置' : 'Data Source Settings',
    desc: lang === 'zh' ? '配置外部 API (如 AkShare) 来获取实时数据。' : 'Configure external API (e.g., AkShare) for real-time data.',
    useCustom: lang === 'zh' ? '启用自定义数据源' : 'Enable Custom Data Source',
    apiUrl: lang === 'zh' ? 'API 地址' : 'API Endpoint URL',
    apiKey: lang === 'zh' ? 'API 密钥 (可选)' : 'API Key (Optional)',
    test: lang === 'zh' ? '测试连接' : 'Test Connection',
    save: lang === 'zh' ? '保存并导入' : 'Save & Import',
    cancel: lang === 'zh' ? '取消' : 'Cancel',
    success: lang === 'zh' ? '连接成功!' : 'Connection Successful!',
    failed: lang === 'zh' ? '连接失败' : 'Connection Failed',
  };

  const handleTest = () => {
    setTesting(true);
    setTestResult(null);
    // Simulate network request
    setTimeout(() => {
      setTesting(false);
      // Simple validation simulation
      if (formData.apiUrl.startsWith('http')) {
        setTestResult('success');
      } else {
        setTestResult('error');
      }
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
        <div className="p-6 border-b border-gray-800 bg-gray-950/50">
          <h2 className="text-xl font-bold text-white">{t.title}</h2>
          <p className="text-sm text-gray-400 mt-1">{t.desc}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <label className="flex items-center gap-3 p-3 rounded-lg border border-gray-800 bg-gray-950/30 cursor-pointer hover:border-gray-700 transition-colors">
            <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input 
                    type="checkbox" 
                    name="toggle" 
                    id="toggle" 
                    checked={formData.useCustomSource}
                    onChange={e => setFormData({...formData, useCustomSource: e.target.checked})}
                    className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 right-5"
                />
                <label htmlFor="toggle" className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${formData.useCustomSource ? 'bg-blue-600' : 'bg-gray-700'}`}></label>
            </div>
            <span className="text-sm font-medium text-gray-200">{t.useCustom}</span>
          </label>

          <div className={`space-y-4 transition-opacity ${formData.useCustomSource ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-1">{t.apiUrl}</label>
              <input 
                type="text" 
                value={formData.apiUrl}
                onChange={e => setFormData({...formData, apiUrl: e.target.value})}
                placeholder="http://localhost:8000/api"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-1">{t.apiKey}</label>
              <input 
                type="password" 
                value={formData.apiKey}
                onChange={e => setFormData({...formData, apiKey: e.target.value})}
                placeholder="sk-..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button 
              type="button"
              onClick={handleTest}
              disabled={!formData.useCustomSource || testing}
              className="text-sm text-blue-400 hover:text-blue-300 disabled:text-gray-600 flex items-center gap-2"
            >
              {testing ? (
                <div className="w-3 h-3 rounded-full border-2 border-blue-400 border-r-transparent animate-spin"></div>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
              {t.test}
            </button>
            {testResult === 'success' && <span className="text-xs text-green-500">{t.success}</span>}
            {testResult === 'error' && <span className="text-xs text-red-500">{t.failed}</span>}
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-800">
            <button 
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              {t.cancel}
            </button>
            <button 
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-blue-900/20"
            >
              {t.save}
            </button>
          </div>
        </form>
      </div>
      <style>{`
        .toggle-checkbox:checked {
          right: 0;
          border-color: #2563eb;
        }
        .toggle-checkbox {
          right: 0; 
          transition: all 0.3s;
        }
      `}</style>
    </div>
  );
};

export default SettingsModal;
