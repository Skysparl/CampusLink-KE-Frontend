export const validateEmail = (email) => 
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const validatePassword = (password) => {
    // Example validation: at least 8 characters, contains a number and a special character
    if(password.length < 8) return 'Password must be at least 8 characters long.';
    if(!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) return 'Password must include letters and numbers.';
    return '';
};

export const validateRequired = (value, label) =>
    String(value || '').trim() ? null : `${label} is required.`;
