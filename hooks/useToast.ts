
// This is a simplified hook for environments where a proper Context Provider at the root is complex.
// It relies on a function attached to the window object by ToastContainer.

interface ToastPayload {
  title: string;
  description?: string;
  type?: 'success' | 'error' | 'info';
}

export const useToast = () => {
  const addToast = (toast: ToastPayload) => {
    if ((window as any).addToast) {
      (window as any).addToast(toast);
    } else {
      console.warn('Toast container not ready.');
      // Fallback alert
      alert(`${toast.title}\n${toast.description || ''}`);
    }
  };

  return { addToast };
};
