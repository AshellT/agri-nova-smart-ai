/**
 * Environment Variables Test
 * This file helps verify that environment variables are loaded correctly
 */

export const testEnvironmentVariables = () => {
  const apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY;
  
  console.log('🔑 Environment Variables Test:');
  console.log('API Key present:', !!apiKey);
  console.log('API Key preview:', apiKey ? `${apiKey.substring(0, 10)}...` : 'Not found');
  console.log('API Key length:', apiKey ? apiKey.length : 0);
  
  if (apiKey && apiKey.startsWith('hf_')) {
    console.log('✅ API Key format looks correct');
    return true;
  } else {
    console.log('❌ API Key format incorrect or missing');
    return false;
  }
};

// Auto-run test when imported
if (import.meta.env.DEV) {
  testEnvironmentVariables();
}
