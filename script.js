/**
 * Generates a cryptographically secure 256-bit random value 
 * and returns it as a hexadecimal string.
 */
function generate256BitSecret() {
    // 256 bits = 32 bytes
    const array = new Uint8Array(32);
    window.crypto.getRandomValues(array);
    
    // Convert the bytes to a hex string
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// Example usage:
// console.log(generate256BitSecret());
