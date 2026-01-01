
"use client";

import { useState, useEffect } from 'react';
import { translations } from '@/lib/translations';

export function useTranslation() {
    const [language, setLanguage] = useState('en');
    
    useEffect(() => {
        const savedLanguage = localStorage.getItem("userLanguage") || "en";
        setLanguage(savedLanguage);

        const handleStorageChange = () => {
            const newSavedLanguage = localStorage.getItem("userLanguage") || "en";
            setLanguage(newSavedLanguage);
        };

        window.addEventListener('storage', handleStorageChange);
        
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    return translations[language as keyof typeof translations] || translations.en;
}
