# AI Chat Widget Setup Guide

## 🤖 Setting Up Real AI for the Chat Widget

The chat widget now supports real AI responses using the Hugging Face Inference API (free tier).

### 📋 **Step 1: Get Your Free API Key**

1. **Visit Hugging Face**: Go to [https://huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
2. **Create Account**: Sign up for a free account if you don't have one
3. **Generate Token**: Click "New token" and give it a name like "AgriNova Chat"
4. **Copy Token**: Copy the generated token (starts with `hf_`)

### 🔧 **Step 2: Configure Your Environment**

✅ **API Key Already Configured!** Your Hugging Face API key is already set up in `.env.local`.

**To verify it's working:**
1. **Open the browser console** (F12)
2. **Look for the environment test logs** when the page loads
3. **Test the chat widget** - it should now use real AI responses

**If you need to update the API key:**
1. **Edit `.env.local`** and update `VITE_HUGGINGFACE_API_KEY`
2. **Restart your dev server**:
   ```bash
   npm run dev
   ```

### 🚀 **Step 3: Test Your Setup**

```bash
npm run dev
# or
yarn dev
# or
bun dev
```

### 🇿🇼 **Shona Language Support**

The AI chat widget now has **full Shona language support**:

#### **Shona Keywords Detected**:
- **Crops**: chibage (maize), mapfunde (sorghum), nzungu (groundnuts), muriwo (vegetables), mbeu (seeds)
- **Weather**: mvura (water/rain), mamiriro ekunze (weather conditions)
- **Soil**: ivhu (soil), vhu (earth)
- **Pests**: hunzi (bugs), zvipembenene (pests)
- **Questions**: ndingadyara (what should I plant), chii (what), mumwedzi (month)

#### **Sample Shona Questions**:
- "Ndingadyara chii mumwedzi uno?" (What should I plant this month?)
- "Chibage chinodya mvura yakawanda here?" (Does maize need a lot of water?)
- "Ndeipi nzira yekuchengetedza ivhu?" (What's the way to take care of soil?)
- "Mvura inonaya rinhi muZimbabwe?" (When does it rain in Zimbabwe?)

#### **Shona Response Features**:
- **Automatic Detection**: Recognizes Shona input and responds in Shona
- **Proper Pronunciation**: TTS optimized for Shona words
- **Cultural Context**: Responses include Shona crop names and farming terms
- **Natural Flow**: Responses sound natural in Shona

### 🎤 **Voice Input Features**

The AI chat widget now supports **voice input** in both English and Shona:

#### **Voice Input Capabilities**:
- **Speech-to-Text**: Convert spoken words to text automatically
- **Multilingual Recognition**: Understands both English and Shona speech
- **Real-time Processing**: Instant voice-to-text conversion
- **Visual Feedback**: Shows listening status and voice input button
- **Error Handling**: Graceful fallback to typing if voice fails

#### **How to Use Voice Input**:
1. **Click the microphone button** in the chat input area
2. **Speak your farming question** in English or Shona
3. **Wait for transcription** to appear in the input field
4. **Click send** or press Enter to submit your question
5. **Get voice response** with TTS enabled

#### **Voice Input Examples**:
- **English**: "What should I plant this season?"
- **Shona**: "Ndingadyara chii mumwedzi uno?"
- **Mixed**: "How do I take care of chibage (maize)?"

#### **Browser Compatibility**:
- **Chrome**: Full support for voice input
- **Edge**: Full support for voice input
- **Safari**: Limited support (may require HTTPS)
- **Firefox**: Limited support
- **Mobile**: Works on mobile browsers with microphone access

### ✨ **Features**

- **Enhanced AI Models**: 
  - **Primary**: GLM-4.6 (357B parameters) for superior text generation
  - **Fallback**: Microsoft DialoGPT-medium for reliable responses
- **Text-to-Speech**: 
  - **Primary**: neuphonic/neutts-air (0.7B parameters) for high-quality speech
  - **Fallback**: Browser's built-in speech synthesis
- **Farming-Focused**: Trained to provide agricultural advice specific to Zimbabwe
- **Full Multilingual Support**: 
  - **Shona**: Complete language detection and responses
  - **Ndebele**: Full language support
  - **English**: Primary language support
  - **Auto-detection**: Automatically detects input language
- **Smart Fallback System**: Multiple layers of fallback for reliability
- **Loading States**: Shows when AI is thinking
- **Error Handling**: Graceful error handling with user feedback
- **Voice Controls**: Toggle TTS on/off, stop speaking, individual message playback
- **Voice Input**: Speech-to-text for English and Shona voice commands
- **Multilingual Voice**: Speak in English or Shona, get responses in the same language

### 🔄 **How It Works**

1. **User asks a question** via typing or voice in the chat widget
2. **Voice input** is converted to text using browser's speech recognition
3. **Question is sent** to GLM-4.6 model via Hugging Face API with farming context
4. **AI generates response** specific to Zimbabwean agriculture in detected language
5. **Response is displayed** in the chat interface
6. **Text-to-Speech** converts response to speech using neuphonic/neutts-air
7. **Multiple fallbacks** ensure reliability at every step

### 🆓 **Free Tier Limits**

- **Hugging Face Free Tier**: 1,000 requests per month
- **No credit card required**
- **Perfect for development and small-scale deployment**

### 🔧 **Alternative APIs**

If you prefer other AI services, you can modify the `getAIResponse` function to use:

- **OpenAI API** (requires paid account)
- **Anthropic Claude** (requires paid account)
- **Google Gemini** (has free tier)
- **Local AI models** (for offline use)

### 🐛 **Troubleshooting**

- **"API error: 401"**: Check your API key is correct
- **"API error: 429"**: You've hit the rate limit, wait a bit
- **No response**: Check your internet connection
- **Fallback responses**: API might be down, but fallback will work

### 📞 **Support**

If you need help setting up the AI chat widget, check:
1. Your API key is correctly set in `.env.local`
2. Your development server is restarted after adding the environment variable
3. Your internet connection is working
4. The Hugging Face API is operational

---

**Note**: The chat widget will work with fallback responses even without an API key, but for the best experience, set up the Hugging Face API key as described above.
