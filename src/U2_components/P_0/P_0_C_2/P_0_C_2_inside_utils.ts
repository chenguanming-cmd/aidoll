export function validatePhoneNumber(phone: string): { isValid: boolean, message: string } {

  if (!phone) {

    return { isValid: false, message: 'Phone number cannot be empty.' };

  }

  // This is a simple regex for demonstration.

  // A production environment would need a more robust, country-code-aware regex.

  const phoneRegex = /^\+?[1-9]\d{1,14}$/; 

  const isValid = phoneRegex.test(phone);

  return {

    isValid: isValid,

    message: isValid ? '' : 'Invalid phone number format.'

  };

}