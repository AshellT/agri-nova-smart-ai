import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Bot, MessageCircle, X, Send, User, Loader2, Volume2, VolumeX, Mic, MicOff } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChat } from "@/contexts/ChatContext";
import { useToast } from "@/hooks/use-toast";
import { ttsService } from "@/services/ttsService";
import { speechService } from "@/services/speechService";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const ChatWidget = () => {
  const { isOpen, openChat, closeChat } = useChat();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Mhoro! Hello! Sawubona! Ndiri AI farming assistant yako. Ndibvunze nezve zvirimwa (chibage, mapfunde, nzungu), mamiriro ekunze, hutano hwevhu, kana kutonga zvipembenene. Unogona kutaura neShona, Ndebele, kana Chirungu.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const speechSynthesis = useRef<SpeechSynthesisUtterance | null>(null);

  const sampleQuestions = [
    "Ndingadyara chii mumwedzi uno?", // What should I plant this month?
    "Chibage chinodya mvura yakawanda here?", // Does maize need a lot of water?
    "Ndeipi nzira yekuchengetedza ivhu?", // What's the way to take care of soil?
    "Mvura inonaya rinhi muZimbabwe?", // When does it rain in Zimbabwe?
    "Nzungu dzinodya nguva yakareba sei?", // How long do groundnuts take to grow?
    "Zvipembenene zvinokuvadza zvirimwa sei?", // How do pests damage crops?
  ];

  // Initialize speech recognition
  useEffect(() => {
    setSpeechSupported(speechService.isSpeechSupported());
  }, []);

  const getAIResponse = async (userInput: string): Promise<string> => {
    try {
      // Using Hugging Face Inference API (free tier)
      // Get your free API token from: https://huggingface.co/settings/tokens
      const apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY || "hf_your_token_here";
      
      // Try GLM-4.6 first (better for text generation), fallback to DialoGPT
      const models = [
        "zai-org/GLM-4.6",
        "microsoft/DialoGPT-medium"
      ];
      
      let response;
      let lastError;
      
      for (const model of models) {
        try {
          response = await fetch(
            `https://api-inference.huggingface.co/models/${model}`,
            {
              method: "POST",
              headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                inputs: `Agricultural Expert: You are helping a Zimbabwean farmer. You can respond in Shona, Ndebele, or English based on the farmer's language. Provide practical, specific advice about farming in Zimbabwe's climate. Focus on crops like maize (chibage), sorghum (mapfunde), groundnuts (nzungu), and vegetables (muriwo). Consider the rainy season (Nov-Mar) and dry season patterns. Be encouraging and practical.

If the farmer asks in Shona, respond in Shona. If they ask in Ndebele, respond in Ndebele. If they ask in English, respond in English.

Farmer Question: ${userInput}

Expert Response:`,
                parameters: {
                  max_length: 400,
                  temperature: 0.7,
                  do_sample: true,
                  top_p: 0.9,
                  repetition_penalty: 1.1,
                },
              }),
            }
          );
          
          if (response.ok) {
            break;
          }
        } catch (error) {
          lastError = error;
          continue;
        }
      }

      if (!response || !response.ok) {
        throw lastError || new Error(`API error: ${response?.status || 'Unknown'}`);
      }

      const data = await response.json();
      return data[0]?.generated_text || data.generated_text || "I'm sorry, I couldn't generate a response. Please try again.";
    } catch (error) {
      console.error("AI API Error:", error);
      
      // Detect language and provide appropriate responses
      const isShona = /[a-z]*[aeiou][a-z]*[aeiou][a-z]*/.test(userInput.toLowerCase()) || 
                     userInput.includes('ndingadyara') || userInput.includes('chii') || 
                     userInput.includes('mumwedzi') || userInput.includes('kungakambwa') ||
                     userInput.includes('chibage') || userInput.includes('mapfunde') ||
                     userInput.includes('nzungu') || userInput.includes('muriwo') ||
                     userInput.includes('mvura') || userInput.includes('ivhu') ||
                     userInput.includes('hunzi') || userInput.includes('mbeu');

      const isNdebele = userInput.includes('ngiyakuthanda') || userInput.includes('ngiyakwazi') ||
                       userInput.includes('ngiyakwazi') || userInput.includes('ngiyakwazi');

      // Fallback responses based on keywords and language
      const fallbackResponses = {
        crops: {
          en: "For Zimbabwe's climate, consider planting maize, sorghum, or groundnuts. Check soil moisture and prepare for the rainy season. Make sure to rotate crops to maintain soil health.",
          sn: "Pamamiriro ekunze eZimbabwe, funga nezve kudyara chibage, mapfunde, kana nzungu. Tarisa mvura yevhu uye gadzirira mwaka wemvura. Ita shuwa kuti unotenderedza zvirimwa kuchengetedza hutano hwevhu.",
          nd: "Ngokwesimo sezulu saseZimbabwe, cabanga ngokutshala ummbila, amabele, noma amantongomane. Bheka umswakama womhlabathi bese ulungiselela isikhathi semvula. Qinisekisa ukuthi uyashintsha izitshalo ukuze ugcine impilo yomhlabathi."
        },
        weather: {
          en: "Monitor local weather patterns and prepare for seasonal changes. In Zimbabwe, the rainy season typically runs from November to March. Check soil moisture levels regularly.",
          sn: "Tarisa maitiro emamiriro ekunze epano uye gadzirira shanduko dzemwaka. MuZimbabwe, mwaka wemvura unowanzoitika kubva munaNovember kusvika munaMarch. Tarisa mwero wemvura yevhu nguva dzose.",
          nd: "Bheka amaphethini esimo sezulu endaweni bese ulungiselela izinguquko zezikhathi. EZimbabwe, isikhathi semvula sivame ukusuka ngoLwezi kuya kuMashi. Hlola amazinga omswakama womhlabathi njalo."
        },
        soil: {
          en: "Test your soil pH and nutrient levels. Add organic matter like compost or manure. Consider crop rotation and cover crops to improve soil structure and fertility.",
          sn: "Edza pH yevhu rako nemwero wezvinovaka muviri. Wedzera zvinhu zveorganic senge compost kana manyowa. Funga nezvekutenderedza zvirimwa uye zvirimwa zvekuvharisa kuvandudza chimiro chevhu nekukura.",
          nd: "Hlola i-pH yomhlabathi wakho namazinga ezakhi zomzimba. Engeza izinto ze-organic njenge-compost noma umququ. Cabanga ngokushintshana kwezitshalo nezitshalo zokumboza ukuze uthuthukise isakhiwo somhlabathi nokukhiqiza."
        },
        pests: {
          en: "Practice integrated pest management. Use natural predators, crop rotation, and organic pesticides when necessary. Monitor crops regularly for early pest detection.",
          sn: "Ita zvekusanganisa kutonga zvipembenene. Shandisa zvikara zvechisikigo, kutenderedza zvirimwa, uye mishonga yezvipembenene yeorganic pazvinodiwa. Tarisa zvirimwa nguva dzose kuti uone zvipembenene zvichangobva kutanga.",
          nd: "Sebenzisa ukuphathwa kwesinambuzane okuhlanganisiwe. Sebenzisa izilwane ezidla ezinye, ukushintshana kwezitshalo, kanye nezibulala-zinambuzane ze-organic lapho kudingeka. Bheka izitshalo njalo ukuze ubone izinambuzane eziqala."
        },
        default: {
          en: "I'm here to help with your farming questions! Ask me about crops, weather, soil health, pest control, or any agricultural concerns you have.",
          sn: "Ndiri pano kukubatsira nemibvunzo yako yekurima! Ndibvunze nezve zvirimwa, mamiriro ekunze, hutano hwevhu, kutonga zvipembenene, kana chero zvinonetsa zvekurima zvaunazvo.",
          nd: "Ngilapha ukusiza ngemibuzo yakho yokulima! Ngibuze ngezitshalo, isimo sezulu, impilo yomhlabathi, ukuphatha izinambuzane, noma noma yini ekhathaza ngokulima onayo."
        }
      };

      const lowerInput = userInput.toLowerCase();
      let responseType = 'default';
      
      if (lowerInput.includes("crop") || lowerInput.includes("plant") || lowerInput.includes("dyara") || 
          lowerInput.includes("chibage") || lowerInput.includes("mapfunde") || lowerInput.includes("nzungu") ||
          lowerInput.includes("muriwo") || lowerInput.includes("mbeu")) {
        responseType = 'crops';
      } else if (lowerInput.includes("weather") || lowerInput.includes("rain") || lowerInput.includes("mvura") ||
                 lowerInput.includes("mamiriro") || lowerInput.includes("kunze")) {
        responseType = 'weather';
      } else if (lowerInput.includes("soil") || lowerInput.includes("ivhu") || lowerInput.includes("vhu")) {
        responseType = 'soil';
      } else if (lowerInput.includes("pest") || lowerInput.includes("bug") || lowerInput.includes("hunzi") ||
                 lowerInput.includes("zvipembenene")) {
        responseType = 'pests';
      }

      // Return response in detected language
      if (isShona) {
        return fallbackResponses[responseType as keyof typeof fallbackResponses].sn;
      } else if (isNdebele) {
        return fallbackResponses[responseType as keyof typeof fallbackResponses].nd;
      } else {
        return fallbackResponses[responseType as keyof typeof fallbackResponses].en;
      }
    }
  };

  const speakText = async (text: string) => {
    if (!ttsEnabled) return;
    
    // Stop any current speech
    if (speechSynthesis.current) {
      window.speechSynthesis.cancel();
    }
    
    setIsSpeaking(true);
    
    try {
      // Try using the enhanced TTS service first
      await ttsService.speak(text, {
        speed: 0.9,
        pitch: 1.0,
        volume: 0.8,
      });
    } catch (error) {
      console.error('TTS Error:', error);
      // Fallback to browser TTS
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      // Try to use a more natural voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.lang.includes('en') && voice.name.includes('Google')
      ) || voices.find(voice => voice.lang.includes('en'));
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      speechSynthesis.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if (speechSynthesis.current) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const toggleTTS = () => {
    setTtsEnabled(!ttsEnabled);
    if (isSpeaking) {
      stopSpeaking();
    }
  };

  const startListening = () => {
    if (!isListening) {
      speechService.startListening(
        (transcript) => {
          setInput(transcript);
          setIsListening(false);
        },
        (error) => {
          console.error('Speech recognition error:', error);
          setIsListening(false);
          toast({
            title: "Voice Input Error",
            description: "Could not process voice input. Please try typing instead.",
            variant: "destructive",
          });
        },
        () => {
          setIsListening(true);
        },
        () => {
          setIsListening(false);
        }
      );
    }
  };

  const stopListening = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const aiResponse = await getAIResponse(input);
      const assistantMessage: Message = {
        role: "assistant",
        content: aiResponse,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      
      // Auto-speak the AI response if TTS is enabled
      if (ttsEnabled) {
        setTimeout(() => speakText(aiResponse), 500);
      }
    } catch (error) {
      console.error("Error getting AI response:", error);
      toast({
        title: "Connection Error",
        description: "Unable to connect to AI service. Using fallback response.",
        variant: "destructive",
      });
      
      const fallbackMessage: Message = {
        role: "assistant",
        content: "I'm experiencing connection issues, but I'm here to help! For immediate farming advice, consider contacting your local agricultural extension officer or checking weather forecasts for your area.",
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={openChat}
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-glow z-50 group"
          size="icon"
        >
          <MessageCircle className="h-7 w-7 group-hover:scale-110 transition-smooth" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-elegant z-50 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="gradient-hero p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-primary-foreground">AI Farm Assistant</h3>
                <p className="text-xs text-primary-foreground/80">Shona • Ndebele • English</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {speechSupported && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleVoiceInput}
                  className={`text-primary-foreground hover:bg-card/20 ${isListening ? 'bg-red-500/20' : ''}`}
                  title={isListening ? "Stop Voice Input" : "Start Voice Input"}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTTS}
                className="text-primary-foreground hover:bg-card/20"
                title={ttsEnabled ? "Disable Text-to-Speech" : "Enable Text-to-Speech"}
              >
                {ttsEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
              {isSpeaking && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={stopSpeaking}
                  className="text-primary-foreground hover:bg-card/20"
                  title="Stop Speaking"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            <Button
              variant="ghost"
              size="icon"
                onClick={closeChat}
              className="text-primary-foreground hover:bg-card/20"
            >
              <X className="h-5 w-5" />
            </Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4 bg-muted/20">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center flex-shrink-0">
                      <Bot className="h-5 w-5 text-primary-foreground" />
                    </div>
                  )}
                  <Card
                    className={`p-3 max-w-[80%] ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    {message.role === "assistant" && ttsEnabled && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => speakText(message.content)}
                        className="mt-2 h-6 px-2 text-xs"
                        disabled={isSpeaking}
                      >
                        <Volume2 className="h-3 w-3 mr-1" />
                        Speak
                      </Button>
                    )}
                  </Card>
                  {message.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <User className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Sample Questions */}
          <div className="p-3 border-t border-border bg-muted/10">
            <p className="text-xs text-muted-foreground mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-1">
              {sampleQuestions.slice(0, 2).map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 px-2"
                  onClick={() => setInput(question)}
                >
                  {question.length > 25 ? question.substring(0, 25) + "..." : question}
                </Button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border bg-card">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSend()}
                placeholder={
                  isListening 
                    ? "Listening... Speak now..." 
                    : isLoading 
                      ? "AI is thinking..." 
                      : speechSupported 
                        ? "Type or speak your farming question..."
                        : "Type your farming question..."
                }
                disabled={isLoading || isListening}
                className="flex-1"
              />
              {speechSupported && (
                <Button
                  onClick={toggleVoiceInput}
                  size="icon"
                  variant={isListening ? "destructive" : "outline"}
                  disabled={isLoading}
                  title={isListening ? "Stop Voice Input" : "Start Voice Input"}
                >
                  {isListening ? (
                    <MicOff className="h-4 w-4" />
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                </Button>
              )}
              <Button 
                onClick={handleSend} 
                size="icon" 
                disabled={isLoading || !input.trim() || isListening}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
            {isListening && (
              <div className="mt-2 text-xs text-center text-muted-foreground animate-pulse">
                🎤 Listening... Speak your farming question in English or Shona
              </div>
            )}
          </div>
        </Card>
      )}
    </>
  );
};

export default ChatWidget;
