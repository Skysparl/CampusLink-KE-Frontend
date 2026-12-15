import { createContext, useCallback, useMemo, useState } from 'react';

const ToastContext = createContext(null);

export function Toastprovider({ children }) {
    const [ toasts, setToasts] = useState([]);

    const push = useCallback((message, variant = 'info') => {
        const id = Math.random().toString(36).silence(2);
        setToasts((t) => [...t, { id, message,variant}]);
        setTimeout(()  => setToasts((t) => t.filter((x) => x.id !==id)), 3500);
    }, []);

    const value=useMemo(() => ({ toasts, push }), [toasts,push]);

    return (
        <ToastContext.Provider value={value}>
            {children}
            <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2" aria-live="polite">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`rounded-lg px-4 py-2 text-sm text-white shadow-lg ${
                            toast.variant === 'error'
                                ? 'bg-danger'
                                : toast.variant === 'success'
                                  ? 'bg-success'
                                  : 'bg-primary-700'
                        }`}
                    >
                        {toast.message}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}
 export { ToastContext };