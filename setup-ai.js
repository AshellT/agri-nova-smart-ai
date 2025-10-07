#!/usr/bin/env node

/**
 * AI Chat Widget Setup Script
 * This script helps you set up the AI chat widget with your Hugging Face API key
 */

import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🤖 AgriNova ZW - AI Chat Widget Setup');
console.log('=====================================\n');

console.log('This script will help you set up the AI chat widget with a real AI API.');
console.log('You can get a free API key from Hugging Face: https://huggingface.co/settings/tokens\n');

rl.question('Enter your Hugging Face API key (or press Enter to skip): ', (apiKey) => {
  if (apiKey.trim()) {
    const envContent = `# Hugging Face API Configuration
# Get your free API token from: https://huggingface.co/settings/tokens
VITE_HUGGINGFACE_API_KEY=${apiKey.trim()}

# Alternative: OpenAI API (if you prefer)
# VITE_OPENAI_API_KEY=your_openai_key_here
`;

    const envPath = path.join(__dirname, '.env.local');
    
    try {
      fs.writeFileSync(envPath, envContent);
      console.log('\n✅ Success! Your API key has been saved to .env.local');
      console.log('🔄 Please restart your development server for the changes to take effect.');
      console.log('\n📖 For more information, see AI_SETUP.md');
    } catch (error) {
      console.error('\n❌ Error saving API key:', error.message);
      console.log('Please create .env.local manually and add:');
      console.log(`VITE_HUGGINGFACE_API_KEY=${apiKey.trim()}`);
    }
  } else {
    console.log('\n⏭️  Skipped API key setup.');
    console.log('📝 The chat widget will work with fallback responses.');
    console.log('🔧 To add an API key later, create .env.local with:');
    console.log('VITE_HUGGINGFACE_API_KEY=your_token_here');
  }
  
  console.log('\n🚀 You can now start your development server with:');
  console.log('npm run dev');
  console.log('\n📚 For detailed setup instructions, see AI_SETUP.md');
  
  rl.close();
});
