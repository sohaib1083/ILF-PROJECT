import bcrypt from 'bcrypt';

/**
 * Generate a unique username from email and IBAN
 * Format: first part of email + last 4 digits of IBAN + random digits
 */
export function generateUsername(email: string, iban: string): string {
  // Validate inputs
  if (email === null || email === undefined) {
    throw new Error('Email cannot be null or undefined');
  }
  if (iban === null || iban === undefined) {
    throw new Error('IBAN cannot be null or undefined');
  }

  // Get the part before @ from email
  const emailPart = email.split('@')[0].toLowerCase();
  
  // Get last 4 digits from IBAN (or whole IBAN if less than 4 chars)
  const ibanPart = iban.length >= 4 ? iban.slice(-4) : iban;
  
  // Generate random 4-digit number
  const randomPart = Math.floor(1000 + Math.random() * 9000).toString();
  
  // Combine parts and limit to reasonable length
  const username = `${emailPart}${ibanPart}${randomPart}`.substring(0, 20);
  
  return username;
}

/**
 * Hash password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  // Validate input
  if (password === null || password === undefined) {
    throw new Error('Password cannot be null or undefined');
  }
  if (typeof password !== 'string') {
    throw new Error('Password must be a string');
  }

  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

/**
 * Verify password against hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  // Validate inputs
  if (password === null || password === undefined) {
    throw new Error('Password cannot be null or undefined');
  }
  if (hash === null || hash === undefined) {
    throw new Error('Hash cannot be null or undefined');
  }
  if (!hash || hash.trim() === '') {
    throw new Error('Hash cannot be empty');
  }

  // Validate bcrypt hash format
  // Bcrypt hashes start with $2a$, $2b$, or $2y$ followed by the cost factor
  const bcryptHashRegex = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/;
  if (!bcryptHashRegex.test(hash)) {
    throw new Error('Invalid hash format');
  }

  try {
    return await bcrypt.compare(password, hash);
  } catch (error) {
    // bcrypt.compare throws for invalid hash formats
    throw new Error('Invalid hash format');
  }
}

/**
 * Default password for new accounts
 */
export const DEFAULT_PASSWORD = 'Abcd@1234';
