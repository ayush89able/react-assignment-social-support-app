import { useEffect } from 'react';

export const useFormLocalStorage = (formKey, watch, setValue) => {
  // Load form data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(formKey);
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      Object.entries(parsedData).forEach(([key, value]) => {
        setValue(key, value);
      });
    }
  }, [formKey, setValue]);

  // Watch form data changes and persist to localStorage
  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem(formKey, JSON.stringify(value));
    });

    return () => subscription.unsubscribe(); // Clean up on unmount
  }, [watch, formKey]);
};
