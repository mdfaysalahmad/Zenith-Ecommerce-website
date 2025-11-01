
import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';

interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  type?: 'success' | 'error' | 'info';
}

interface ToastContextType {
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

let toastId = 0;

export const ToastContainer: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    setToasts((currentToasts) => [...currentToasts, { ...toast, id: toastId++ }]);
  }, []);

  useEffect(() => {
    const toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container-portal';
    toastContainer.className = "fixed top-0 right-0 z-[100] p-4 space-y-2";
    document.body.appendChild(toastContainer);

    (window as any).addToast = addToast;

    return () => {
        document.body.removeChild(toastContainer);
        delete (window as any).addToast;
    }
  }, [addToast]);
  
   useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        setToasts(currentToasts => currentToasts.slice(1));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toasts]);
  

  return (
    <>
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onClose={() => setToasts(ts => ts.filter(t => t.id !== toast.id))} />
      ))}
    </>
  );
};

const Toast: React.FC<ToastMessage & { onClose: () => void }> = ({ title, description, type = 'info', onClose }) => {
  const bgColor = {
    success: 'bg-green-100 dark:bg-green-900',
    error: 'bg-red-100 dark:bg-red-900',
    info: 'bg-blue-100 dark:bg-blue-900',
  }[type];

  const textColor = {
    success: 'text-green-800 dark:text-green-200',
    error: 'text-red-800 dark:text-red-200',
    info: 'text-blue-800 dark:text-blue-200',
  }[type];

  return (
    <div className={`w-full max-w-sm p-4 rounded-lg shadow-lg ${bgColor} ${textColor} animate-fade-in-right`}>
      <div className="flex items-start">
        <div className="flex-1">
          <p className="font-bold">{title}</p>
          {description && <p className="text-sm mt-1">{description}</p>}
        </div>
        <button onClick={onClose} className="ml-4 p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
        </button>
      </div>
    </div>
  );
};

// This wrapper is needed to be able to call useToast from anywhere.
const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);
    
    const addToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
        if((window as any).addToast) {
            (window as any).addToast(toast);
        }
    }, []);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
        </ToastContext.Provider>
    );
};

// App must be wrapped in ToastProvider in a real app, but for this setup we use a global function.
// This is a simplified implementation for this specific environment.
const GlobalToastHook: React.FC = () => {
    const { addToast } = useToast();
    useEffect(() => {
        (window as any).globalAddToast = addToast;
        return () => {
            delete (window as any).globalAddToast;
        }
    }, [addToast]);
    return null;
}
