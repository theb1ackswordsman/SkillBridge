import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, XCircle, X } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback((message, type = 'success') => {
        const id = Math.random().toString(36).substring(2, 9);
        setToasts((prev) => [...prev, { id, message, type }]);
        
        // Auto-dismiss after 3 seconds
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none max-w-md w-full sm:w-96">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`pointer-events-auto flex items-start p-4 rounded-xl shadow-xl border text-white transition-all duration-300 transform translate-x-0 animate-slideIn ${
                            toast.type === 'success' 
                                ? 'bg-emerald-600 border-emerald-500 shadow-emerald-900/10' 
                                : 'bg-rose-600 border-rose-500 shadow-rose-900/10'
                        }`}
                    >
                        <div className="flex-shrink-0 mt-0.5">
                            {toast.type === 'success' ? (
                                <CheckCircle2 className="w-5 h-5 text-white" />
                            ) : (
                                <XCircle className="w-5 h-5 text-white" />
                            )}
                        </div>
                        <div className="ml-3 flex-grow text-sm font-medium leading-5">
                            {toast.message}
                        </div>
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="ml-4 flex-shrink-0 inline-flex text-white/80 hover:text-white transition-colors focus:outline-none"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};
