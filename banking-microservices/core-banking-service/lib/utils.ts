import { nanoid } from 'nanoid';

export const generateRandomId = (): string => {
  return nanoid(12);
};

export const generateIBAN = (): string => {
  // Generate Pakistani IBAN: PK + 2 check digits + 4 bank code + 16 account number
  const bankCode = 'ABBL'; // Allied Bank Limited code
  const accountNumber = Math.random().toString().slice(2, 18).padStart(16, '0');
  const checkDigits = Math.floor(Math.random() * 90 + 10); // Random 2-digit number
  return `PK${checkDigits}${bankCode}${accountNumber}`;
};

export const formatIBAN = (value: string): string => {
  // Validate input
  if (value === null || value === undefined) {
    throw new Error('IBAN value cannot be null or undefined');
  }

  // Convert to string if numeric
  const stringValue = String(value);
  
  let formattedValue = stringValue.replace(/[^A-Z0-9]/g, '').toUpperCase();
  if (!formattedValue.startsWith('PK')) {
    formattedValue = 'PK' + formattedValue.replace(/^PK/, '');
  }
  return formattedValue;
};

export const formatMobile = (value: string): string => {
  // Validate input
  if (value === null || value === undefined) {
    throw new Error('Mobile value cannot be null or undefined');
  }

  // Convert to string if numeric
  const stringValue = String(value);
  
  let formattedValue = stringValue.replace(/[^0-9+]/g, '');
  
  // Remove any existing + signs first, then add +92
  if (!formattedValue.startsWith('+92')) {
    formattedValue = formattedValue.replace(/^\+/, ''); // Remove any leading +
    formattedValue = '+92' + formattedValue.replace(/^(92|0)/, '');
  }
  return formattedValue;
};

export const generateWalletAddress = (customerName: string, randomId: string, iban?: string): string => {
  // Validate inputs
  if (customerName === null || customerName === undefined) {
    throw new Error('Customer name cannot be null or undefined');
  }
  if (randomId === null || randomId === undefined) {
    throw new Error('Random ID cannot be null or undefined');
  }

  if (iban) {
    // Use IBAN-based payment pointer: /{IBAN}
    return `https://abl-backend/${iban}`;
  } else {
    // Fallback to name-based if no IBAN provided
    const cleanName = customerName.toLowerCase()
      .replace(/\s+/g, '-')         // Replace spaces with dashes
      .replace(/[^a-z0-9-]/g, '')   // Remove special characters
      .replace(/-+/g, '-')          // Replace multiple dashes with single dash
      .replace(/^-|-$/g, '');       // Remove leading/trailing dashes
    
    return `https://abl-backend/accounts/${cleanName}-${randomId}`;
  }
};

export const validateIBAN = (iban: string): boolean => {
  const ibanRegex = /^PK[0-9]{2}[A-Z]{4}[0-9]{16}$/;
  return ibanRegex.test(iban);
};

export const validateMobile = (mobile: string): boolean => {
  const mobileRegex = /^\+92[0-9]{10}$/;
  return mobileRegex.test(mobile);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
