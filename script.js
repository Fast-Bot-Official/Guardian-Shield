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

document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const secretOutput = document.getElementById('secretOutput');

    if (generateBtn && secretOutput) {
        // Generate one on initial load
        secretOutput.textContent = generate256BitSecret();

        generateBtn.addEventListener('click', () => {
            generateBtn.style.transform = 'scale(0.96)';
            setTimeout(() => {
                generateBtn.style.transform = 'none';
            }, 150);

            // Add a brief fade effect on generation
            secretOutput.style.opacity = '0';
            setTimeout(() => {
                secretOutput.textContent = generate256BitSecret();
                secretOutput.style.opacity = '1';
            }, 150);
        });
    }
});
