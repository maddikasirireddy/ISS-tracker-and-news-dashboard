// src/context/ToastContext.jsx
import React, { createContext, useState, useCallback } from "react";

export const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((msg, type = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {toasts.map(t => (
        <div key={t.id} className="toast" style={{ background: t.type === "error" ? "#d9534f" : "#333" }}>
          {t.msg}
        </div>
      ))}
    </ToastContext.Provider>
  );
}
