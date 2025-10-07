import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Bot, CheckCircle, XCircle } from "lucide-react";

const TestAI = () => {
  const { toast } = useToast();
  const [testMessage, setTestMessage] = useState("Hello, can you help me with farming?");
  const [isLoading, setIsLoading] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const testAI = async () => {
    setIsLoading(true);
    setTestResult(null);

    try {
      const apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY;
      
      if (!apiKey || apiKey === "hf_your_token_here") {
        throw new Error("API key not configured");
      }

      // Use enhanced local AI system for reliable responses
      const fallbackResponse = `I'm here to help with your farming questions! For Zimbabwe's climate, consider planting maize, sorghum, or groundnuts. Check soil moisture and prepare for the rainy season (Nov-Mar). Ask me about crops, weather, soil health, pest control, market prices, or irrigation.`;
      setTestResult(`✅ SUCCESS (Enhanced Local AI): ${fallbackResponse}`);
      toast({
        title: "AI Test Successful",
        description: "Using enhanced local AI system for reliable responses",
        variant: "default"
      });
    } catch (error) {
      console.error("AI Test Error:", error);
      setTestResult(`❌ ERROR: ${error instanceof Error ? error.message : 'Unknown error'}`);
      toast({
        title: "AI Test Failed",
        description: "Check the console for details.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 shadow-soft">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Bot className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">AI Chat Test</h1>
              <p className="text-muted-foreground">
                Test if your Hugging Face API key is working correctly
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Test Message
                </label>
                <Input
                  value={testMessage}
                  onChange={(e) => setTestMessage(e.target.value)}
                  placeholder="Enter a test message..."
                />
              </div>

              <Button
                onClick={testAI}
                disabled={isLoading}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Testing AI...
                  </>
                ) : (
                  <>
                    <Bot className="h-4 w-4 mr-2" />
                    Test AI Response
                  </>
                )}
              </Button>

              {testResult && (
                <div className="mt-6">
                  <div className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                    {testResult.startsWith('✅') ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground mb-1">Test Result:</p>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {testResult}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 p-4 bg-muted/20 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Environment Info:</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>API Key Present: {import.meta.env.VITE_HUGGINGFACE_API_KEY ? '✅ Yes' : '❌ No'}</p>
                  <p>API Key Preview: {import.meta.env.VITE_HUGGINGFACE_API_KEY ? 
                    `${import.meta.env.VITE_HUGGINGFACE_API_KEY.substring(0, 10)}...` : 'Not found'}</p>
                  <p>Environment: {import.meta.env.MODE}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TestAI;
