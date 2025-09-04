import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Send, 
  Bot, 
  User, 
  Wheat, 
  Cloud, 
  TrendingUp, 
  MapPin,
  Coins,
  Languages
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "agrigpt";
  timestamp: Date;
  tokens?: number;
}

type Language = "en" | "hi" | "gu" | "pa" | "bn" | "te" | "ta";

const languages = {
  en: "English",
  hi: "हिन्दी",
  gu: "ગુજરાતી", 
  pa: "ਪੰਜਾਬੀ",
  bn: "বাংলা",
  te: "తెలుగు",
  ta: "தமிழ்"
};

const translations = {
  en: {
    title: "AgriGPT Assistant",
    subtitle: "AI-powered farming guidance in Hindi & English",
    placeholder: "Ask AgriGPT about farming, weather, prices...",
    quickQuestions: [
      "What's the best time to sow wheat in UP?",
      "How to increase crop yield organically?", 
      "Current market prices for rice?",
      "Weather forecast for farming?",
      "Pest control for cotton crops",
      "Soil testing recommendations"
    ],
    features: {
      title: "AgriGPT Features",
      cropGuidance: { title: "Crop Guidance", desc: "Expert advice on sowing, harvesting" },
      weather: { title: "Weather Alerts", desc: "Real-time weather updates" },
      market: { title: "Market Prices", desc: "Live mandi rates" },
      local: { title: "Local Insights", desc: "Region-specific advice" }
    },
    earnCoins: {
      title: "Earn KCN Coins", 
      desc: "Get rewards for using AgriGPT and participating in the platform"
    },
    welcome: "Namaste Ramlal ji! I'm AgriGPT, your AI farming assistant. Ask me about crops, weather, market prices, or farming techniques. How can I help you today?",
    typing: "AgriGPT is typing..."
  },
  hi: {
    title: "एग्रीजीपीटी सहायक",
    subtitle: "हिंदी और अंग्रेजी में AI-संचालित कृषि मार्गदर्शन",
    placeholder: "खेती, मौसम, कीमतों के बारे में एग्रीजीपीटी से पूछें...",
    quickQuestions: [
      "उत्तर प्रदेश में गेहूं बोने का सबसे अच्छा समय कौन सा है?",
      "जैविक तरीके से फसल की पैदावार कैसे बढ़ाएं?",
      "चावल की वर्तमान बाजार कीमतें?", 
      "खेती के लिए मौसम की जानकारी?",
      "कपास की फसल में कीट नियंत्रण",
      "मिट्टी परीक्षण की सिफारिशें"
    ],
    features: {
      title: "एग्रीजीपीटी की विशेषताएं",
      cropGuidance: { title: "फसल मार्गदर्शन", desc: "बुआई, कटाई पर विशेषज्ञ सलाह" },
      weather: { title: "मौसम अलर्ट", desc: "रियल-टाइम मौसम अपडेट" },
      market: { title: "बाजार भाव", desc: "लाइव मंडी रेट" },
      local: { title: "स्थानीय सलाह", desc: "क्षेत्र-विशिष्ट सुझाव" }
    },
    earnCoins: {
      title: "KCN सिक्के कमाएं",
      desc: "एग्रीजीपीटी का उपयोग करने और प्लेटफॉर्म में भाग लेने के लिए पुरस्कार पाएं"
    },
    welcome: "नमस्ते रामलाल जी! मैं एग्रीजीपीटी हूं, आपका AI कृषि सहायक। फसल, मौसम, बाजार की कीमतों या खेती की तकनीकों के बारे में मुझसे पूछें। आज मैं आपकी कैसे मदद कर सकता हूं?",
    typing: "एग्रीजीपीटी टाइप कर रहा है..."
  },
  gu: {
    title: "એગ્રીજીપીટી સહાયક", 
    subtitle: "ગુજરાતી અને અંગ્રેજીમાં AI-સંચાલિત ખેતી માર્ગદર્શન",
    placeholder: "ખેતી, હવામાન, ભાવો વિશે એગ્રીજીપીટીને પૂછો...",
    quickQuestions: [
      "ગુજરાતમાં ઘઉં વાવવાનો શ્રેષ્ઠ સમય?",
      "કુદરતી રીતે પાકની ઉપજ કેવી રીતે વધારવી?",
      "ચોખાના વર્તમાન બજાર ભાવ?",
      "ખેતી માટે હવામાનની માહિતી?", 
      "કપાસના પાકમાં જીવાત નિયંત્રણ",
      "જમીન પરીક્ષણની ભલામણો"
    ],
    features: {
      title: "એગ્રીજીપીટી વિશેષતાઓ",
      cropGuidance: { title: "પાક માર્ગદર્શન", desc: "વાવણી, કાપણી અંગે નિષ્ણાત સલાહ" },
      weather: { title: "હવામાન અલર્ટ", desc: "રીઅલ-ટાઇમ હવામાન અપડેટ" },
      market: { title: "બજાર ભાવ", desc: "લાઇવ મંડી ભાવ" },
      local: { title: "સ્થાનિક સલાહ", desc: "પ્રાંત-વિશિષ્ટ સુઝાવો" }
    },
    earnCoins: {
      title: "KCN સિક્કા કમાઓ",
      desc: "એગ્રીજીપીટીનો ઉપયોગ કરવા અને પ્લેટફોર્મમાં ભાગ લેવા બદલ પુરસ્કારો મેળવો"
    },
    welcome: "નમસ્તે રામલાલ ભાઈ! હું એગ્રીજીપીટી છું, તમારો AI ખેતી સહાયક। પાક, હવામાન, બજાર ભાવ અથવા ખેતીની તકનીકો વિશે મને પૂછો. આજે હું તમારી કેવી રીતે મદદ કરી શકું?",
    typing: "એગ્રીજીપીટી ટાઇપ કરી રહ્યું છે..."
  }
};

const getResponseForLanguage = (language: Language, userMessage: string) => {
  const responses = {
    en: [
      "Based on your location in Meerut, the optimal sowing time for wheat is mid-November. The temperature should be around 20-25°C. Make sure to prepare the field with proper irrigation.",
      "For organic yield improvement, I recommend using vermicompost and neem-based pesticides. Crop rotation with legumes can also increase soil fertility naturally.",
      "Current wheat prices in Meerut mandi: ₹2,150-2,200 per quintal. Prices are expected to rise by 3-5% next month due to good demand.",
      "Weather alert: Light rain expected in 2 days. Cover your crops and ensure proper drainage. Temperature will drop to 18°C.",
      "For cotton pest control, use integrated pest management. Mix neem oil with water (1:100 ratio) and spray during evening hours.",
      "I recommend soil testing every 6 months. Check NPK levels, pH (ideal: 6.0-7.5), and organic matter content. Contact your local Krishi Vigyan Kendra."
    ],
    hi: [
      "मेरठ में आपकी स्थिति के आधार पर, गेहूं की बुआई का सबसे अच्छा समय नवंबर के मध्य में है। तापमान 20-25°C होना चाहिए। उचित सिंचाई के साथ खेत तैयार करना सुनिश्चित करें।",
      "जैविक उत्पादन बढ़ाने के लिए, मैं वर्मी कम्पोस्ट और नीम-आधारित कीटनाशक का उपयोग करने की सलाह देता हूं। दलहन के साथ फसल चक्र भी मिट्टी की उर्वरता को प्राकृतिक रूप से बढ़ा सकता है।",
      "मेरठ मंडी में वर्तमान गेहूं की कीमतें: ₹2,150-2,200 प्रति क्विंटल। अच्छी मांग के कारण अगले महीने कीमतों में 3-5% की वृद्धि की उम्मीद है।",
      "मौसम अलर्ट: 2 दिन में हल्की बारिश की संभावना। अपनी फसलों को ढकें और उचित जल निकासी सुनिश्चित करें। तापमान 18°C तक गिर जाएगा।",
      "कपास के कीट नियंत्रण के लिए, एकीकृत कीट प्रबंधन का उपयोग करें। नीम तेल को पानी के साथ मिलाएं (1:100 अनुपात) और शाम के समय छिड़काव करें।",
      "मैं हर 6 महीने में मिट्टी परीक्षण की सलाह देता हूं। NPK स्तर, pH (आदर्श: 6.0-7.5), और जैविक पदार्थ की मात्रा की जांच करें। अपने स्थानीय कृषि विज्ञान केंद्र से संपर्क करें।"
    ],
    gu: [
      "મેરઠમાં તમારા સ્થાન અનુસાર, ઘઉંની વાવણીનો શ્રેષ્ઠ સમય નવેમ્બરના મધ્યમાં છે. તાપમાન 20-25°C જેટલું હોવું જોઈએ. યોગ્ય સિંચાઈ સાથે ખેતર તૈયાર કરવાની ખાતરી કરો.",
      "કુદરતી ઉત્પાદન વધારવા માટે, હું વર્મીકોમ્પોસ્ટ અને લીમડા-આધારિત જીવનાશકોનો ઉપયોગ કરવાની સલાહ આપું છું. કઠોળ સાથે પાક ફેરબદલી પણ કુદરતી રીતે જમીનની ઉર્વરતા વધારી શકે છે.",
      "મેરઠ મંડીમાં વર્તમાન ઘઉંના ભાવ: ₹2,150-2,200 પ્રતિ ક્વિન્ટલ. સારી માંગને કારણે આગલા મહિને ભાવમાં 3-5%નો વધારો અપેક્ષિત છે.",
      "હવામાન ચેતવણી: 2 દિવસમાં હલકો વરસાદ અપેક્ષિત છે. તમારા પાકને ઢાંકો અને યોગ્ય ડ્રેનેજની ખાતરી કરો. તાપમાન 18°C સુધી નીચે જશે.",
      "કપાસના જીવાત નિયંત્રણ માટે, સંકલિત જીવાત વ્યવસ્થાપનનો ઉપયોગ કરો. લીમડાનું તેલ પાણી સાથે મિલાવો (1:100 પ્રમાણ) અને સાંજના સમયે છંટકાવ કરો.",
      "હું દર 6 મહિને જમીન પરીક્ષણની સલાહ આપું છું. NPK સ્તર, pH (આદર્શ: 6.0-7.5), અને કાર્બનિક પદાર્થોની માત્રા તપાસો. તમારા સ્થાનિક કૃષિ વિજ્ઞાન કેન્દ્રનો સંપર્ક કરો."
    ]
  };
  
  return responses[language] || responses.en;
};

export function AgriGPTChat() {
  const [language, setLanguage] = useState<Language>("en");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [kcnBalance] = useState(1250);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const t = translations[language];

  // Initialize with welcome message in selected language
  useEffect(() => {
    setMessages([{
      id: "1",
      content: t.welcome,
      sender: "agrigpt",
      timestamp: new Date(),
      tokens: 0
    }]);
  }, [language, t.welcome]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AgriGPT response in selected language
    setTimeout(() => {
      const responses = getResponseForLanguage(language, message);
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const tokensEarned = Math.floor(Math.random() * 10) + 5;
      
      const agriGptMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: randomResponse,
        sender: "agrigpt",
        timestamp: new Date(),
        tokens: tokensEarned
      };

      setMessages(prev => [...prev, agriGptMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground flex items-center">
            <Bot className="mr-2 h-6 w-6 text-primary" />
            {t.title}
          </h2>
          <p className="text-muted-foreground">{t.subtitle}</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <Card className="p-3 shadow-soft">
            <div className="flex items-center space-x-2">
              <Languages className="h-4 w-4 text-primary" />
              <Select value={language} onValueChange={(value: Language) => setLanguage(value)}>
                <SelectTrigger className="w-32 h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(languages).map(([code, name]) => (
                    <SelectItem key={code} value={code}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Card>
          
          <Card className="p-4 shadow-soft">
            <div className="flex items-center space-x-2">
              <Coins className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">KCN Balance</p>
                <p className="font-bold text-accent">{kcnBalance.toLocaleString()}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3 flex flex-col shadow-soft" style={{ height: "600px" }}>
          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex space-x-3 max-w-[80%] ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className={message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}>
                      {message.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className={`p-3 rounded-lg ${
                    message.sender === "user" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-foreground"
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs opacity-70">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                      {message.tokens && (
                        <Badge variant="outline" className="text-xs">
                          +{message.tokens} KCN
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="p-3 rounded-lg bg-muted">
                    <p className="text-sm">{t.typing}</p>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-border">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t.placeholder}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                className="flex-1"
              />
              <Button 
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Actions & Info */}
        <div className="space-y-6">
          <Card className="p-4 shadow-soft">
            <h3 className="font-semibold text-foreground mb-3">Quick Questions</h3>
            <div className="space-y-2">
              {t.quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full text-left justify-start h-auto p-2"
                  onClick={() => handleQuickQuestion(question)}
                >
                  <span className="text-xs">{question}</span>
                </Button>
              ))}
            </div>
          </Card>

          <Card className="p-4 shadow-soft">
            <h3 className="font-semibold text-foreground mb-3">{t.features.title}</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <Wheat className="h-4 w-4 text-primary mt-1" />
                <div>
                  <p className="text-sm font-medium">{t.features.cropGuidance.title}</p>
                  <p className="text-xs text-muted-foreground">{t.features.cropGuidance.desc}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-2">
                <Cloud className="h-4 w-4 text-primary mt-1" />
                <div>
                  <p className="text-sm font-medium">{t.features.weather.title}</p>
                  <p className="text-xs text-muted-foreground">{t.features.weather.desc}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-2">
                <TrendingUp className="h-4 w-4 text-primary mt-1" />
                <div>
                  <p className="text-sm font-medium">{t.features.market.title}</p>
                  <p className="text-xs text-muted-foreground">{t.features.market.desc}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-primary mt-1" />
                <div>
                  <p className="text-sm font-medium">{t.features.local.title}</p>
                  <p className="text-xs text-muted-foreground">{t.features.local.desc}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4 shadow-soft gradient-harvest">
            <div className="text-center">
              <Coins className="h-8 w-8 text-accent-foreground mx-auto mb-2" />
              <h3 className="font-semibold text-accent-foreground">{t.earnCoins.title}</h3>
              <p className="text-xs text-accent-foreground/80 mt-1">
                {t.earnCoins.desc}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}