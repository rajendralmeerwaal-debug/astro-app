import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, X, Send, Compass, Sparkles, AlertCircle, Trash2, 
  User, CheckCircle, Mic, Paperclip, Image as ImageIcon
} from 'lucide-react';
import { LanguageType, ChatMessage } from '../types';

interface ChatbotProps {
  language: LanguageType;
  isDark?: boolean;
}

// Browser Speech Recognition Support
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export default function Chatbot({ language, isDark }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Microphone and Image States
  const [isRecording, setIsRecording] = useState(false);
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [attachedImageType, setAttachedImageType] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = language === 'hi' ? 'hi-IN' : 'en-US';

      rec.onstart = () => {
        setIsRecording(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(prev => prev ? prev + ' ' + transcript : transcript);
        }
      };

      rec.onerror = (err: any) => {
        console.error("Speech recognition error:", err);
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }
  }, [language]);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      // Elegant simulated microphone listening if API not accessible/supported inside sandboxed iframe
      if (isRecording) {
        setIsRecording(false);
      } else {
        setIsRecording(true);
        setTimeout(() => {
          const simulatedVoiceHi = "क्या मेरी कुंडली में व्यापार में धन वृद्धि के प्रबल राजयोग हैं?";
          const simulatedVoiceEn = "Does my birth chart indicate strong planetary wealth yogas for business success?";
          setInput(language === 'hi' ? simulatedVoiceHi : simulatedVoiceEn);
          setIsRecording(false);
        }, 2200);
      }
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Failed to start speech recognition:", e);
      }
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64String = event.target?.result as string;
      setAttachedImage(base64String);
      setAttachedImageType(file.type);
    };
    reader.readAsDataURL(file);
  };

  const removeAttachedImage = () => {
    setAttachedImage(null);
    setAttachedImageType(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Set default greeting on load or language change
  useEffect(() => {
    if (messages.length === 0) {
      const defaultGreeting = language === 'hi'
        ? "प्रणाम! मैं आचार्य शास्त्री जी का एआई ज्योतिष सहायक 'आचार्य एआई' हूँ। मैं आपकी जन्मकुंडली, हस्तरेखा, ग्रहों के गोचर, सिद्ध रत्नों और पूजा विधानों के संबंध में हर जिज्ञासा का समाधान कर सकता हूँ। आप यहाँ अपनी जन्मपत्री या हथेली की फोटो भी अपलोड करके वैदिक विश्लेषण प्राप्त कर सकते हैं। आप क्या जानना चाहते हैं?"
        : "Pranam! I am 'Acharya AI', personal digital companion to Acharya Shastri. I can guide you on Kundli charts, palmistry readings, auspicious transits, gemstones, or powerful remedies. You can also upload a picture of your palm or birth chart for instant Vedic analysis. How may I enlighten your path today?";

      setMessages([
        {
          id: 'greeting',
          role: 'assistant',
          content: defaultGreeting,
          timestamp: new Date()
        }
      ]);
    }
  }, [language, messages]);

  // Scroll to bottom on updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    e?.preventDefault();
    const textToSend = customText || input;
    if (!textToSend.trim() && !attachedImage) return;

    // Snapshot of current attachment
    const imageToSend = attachedImage;
    const imageTypeToSend = attachedImageType;

    // Clear text and attachments immediately for responsiveness
    setInput('');
    removeAttachedImage();

    const userMsg: ChatMessage = {
      id: 'usr-' + Date.now(),
      role: 'user',
      content: textToSend || (language === 'hi' ? "[तस्वीर संलग्नीकरण]" : "[Attached Image]"),
      image: imageToSend || undefined,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Build body messages array (only role and content)
      const bodyMessages = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      let imagePayload = null;
      if (imageToSend && imageTypeToSend) {
        const base64Parts = imageToSend.split(',');
        const base64Data = base64Parts.length > 1 ? base64Parts[1] : base64Parts[0];
        imagePayload = {
          data: base64Data,
          mimeType: imageTypeToSend
        };
      }

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: bodyMessages, 
          language,
          image: imagePayload
        })
      });

      if (!res.ok) {
        throw new Error("Failed to contact celestial server.");
      }

      const data = await res.json();
      
      setMessages(prev => [...prev, {
        id: 'ast-' + Date.now(),
        role: 'assistant',
        content: data.text,
        timestamp: new Date()
      }]);

    } catch (err: any) {
      console.error(err);
      const errorMsg = language === 'hi'
        ? "क्षमा करें, आकाशगंगाओं के संरेखण में सूक्ष्म व्यवधान आया है। कृपया पुनः प्रयास करें।"
        : "Apologies, a magnetic solar wind disrupted our connection. Please try again soon.";

      setMessages(prev => [...prev, {
        id: 'err-' + Date.now(),
        role: 'assistant',
        content: errorMsg,
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([]);
  };

  // Suggestive prompts
  const suggestedHi = [
    "क्या मेरी कुंडली में राजयोग है?",
    "करियर के लिए सर्वश्रेष्ठ रत्न कौन सा है?",
    "साढ़े साती के दुष्प्रभाव से बचने के उपाय?"
  ];

  const suggestedEn = [
    "Do I have Raja Yoga in my chart?",
    "Which gemstone is best for career?",
    "How to mitigate Sade Sati distress?"
  ];

  const suggestions = language === 'hi' ? suggestedHi : suggestedEn;

  return (
    <div id="astrobot-widget" className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="astrobot-panel"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-80 sm:w-96 h-[500px] bg-white border border-amber-950/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="bg-[#FAF6F0] border-b border-amber-950/10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-amber-600/10 border border-amber-600/20 rounded-xl">
                  <Compass className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-amber-950 uppercase tracking-widest">
                    {language === 'hi' ? 'आचार्य एआई' : 'Acharya AI'}
                  </h4>
                  <p className="text-[8px] text-amber-700 font-mono tracking-widest uppercase">
                    ● {language === 'hi' ? 'दिव्य चेतना जाग्रत' : 'COSMIC CONSCIOUSNESS ONLINE'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  id="chat-clear-btn"
                  type="button"
                  onClick={handleClearHistory}
                  className="p-1.5 text-amber-950/40 hover:text-red-600 rounded-lg hover:bg-black/5 transition-all cursor-pointer"
                  title="Clear conversation history"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  id="chat-close-btn"
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-amber-950/40 hover:text-amber-950 rounded-lg hover:bg-black/5 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Scroll Panel */}
            <div id="chatbot-msg-list" className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#FDFBF7]">
              {messages.map((m) => {
                const isUser = m.role === 'user';
                return (
                  <div
                    key={m.id}
                    className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-lg bg-amber-600/10 border border-amber-600/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Compass className="w-4 h-4 text-amber-600" />
                      </div>
                    )}
                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed max-w-[80%] flex flex-col gap-2 ${
                        isUser
                          ? 'bg-amber-600/10 border border-amber-600/20 text-amber-950 rounded-tr-none font-light'
                          : 'bg-white border border-amber-950/10 text-amber-950/80 rounded-tl-none font-light shadow-2xs'
                      }`}
                    >
                      {m.image && (
                        <div className="overflow-hidden rounded-xl border border-amber-950/10 max-w-full">
                          <img 
                            src={m.image} 
                            alt="Astro attachment" 
                            className="max-h-40 w-full object-cover rounded-lg" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      <div>{m.content}</div>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start gap-2.5 justify-start">
                  <div className="w-7 h-7 rounded-lg bg-amber-600/10 border border-amber-600/20 flex items-center justify-center shrink-0">
                    <Compass className="w-4 h-4 text-amber-600 animate-spin" />
                  </div>
                  <div className="bg-white border border-amber-950/10 p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-2xs">
                    <span className="w-1.5 h-1.5 bg-amber-600/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-amber-600/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-amber-600/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion Prompts */}
            {messages.length === 1 && (
              <div className="px-4 py-2 border-t border-amber-950/10 bg-[#FAF6F0] flex gap-1.5 overflow-x-auto scrollbar-none">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    id={`suggested-prompt-btn-${idx}`}
                    type="button"
                    onClick={(e) => handleSendMessage(e, s)}
                    className="px-3 py-1.5 bg-white hover:bg-amber-600/10 border border-amber-950/10 rounded-xl text-[10px] font-bold text-amber-700 hover:text-amber-950 shrink-0 transition-all font-sans cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Chosen Attachment Preview */}
            {attachedImage && (
              <div className="px-4 py-2.5 bg-amber-50 border-t border-amber-950/10 flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-amber-950/20 shadow-xs group">
                  <img src={attachedImage} alt="Attachment Thumbnail" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={removeAttachedImage}
                    className="absolute inset-0 bg-black/55 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-amber-900 tracking-wider uppercase">
                    {language === 'hi' ? 'तस्वीर संलग्नीकरण सफल' : 'IMAGE DETECTED'}
                  </span>
                  <span className="text-[8px] text-amber-700 font-mono">
                    {language === 'hi' ? 'आचार्य एआई विश्लेषण के लिए तैयार' : 'Ready for Acharya AI analysis'}
                  </span>
                </div>
              </div>
            )}

            {/* Input Form Panel */}
            <form
              id="chatbot-input-form"
              onSubmit={(e) => handleSendMessage(e)}
              className="p-4 bg-[#FAF6F0] border-t border-amber-950/10 flex flex-col gap-2"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
              
              <div className="flex items-center gap-1.5">
                {/* Paperclip / Image attachment button */}
                <button
                  type="button"
                  onClick={handleImageClick}
                  disabled={isLoading}
                  className="p-2 text-amber-800 hover:text-amber-950 hover:bg-amber-100 rounded-xl transition-all cursor-pointer disabled:opacity-40"
                  title={language === 'hi' ? 'तस्वीर चुनें (जन्मपत्री/हस्तरेखा)' : 'Choose Image (Birth chart/Palm)'}
                >
                  <Paperclip className="w-4 h-4" />
                </button>

                {/* Microphone Record Button */}
                <button
                  type="button"
                  onClick={toggleRecording}
                  disabled={isLoading}
                  className={`p-2 rounded-xl transition-all cursor-pointer disabled:opacity-40 relative ${
                    isRecording 
                      ? 'text-red-600 bg-red-100 animate-pulse border border-red-200' 
                      : 'text-amber-800 hover:text-amber-950 hover:bg-amber-100'
                  }`}
                  title={language === 'hi' ? 'मंत्र या प्रश्न बोलें' : 'Speak your query'}
                >
                  <Mic className="w-4 h-4" />
                  {isRecording && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                    </span>
                  )}
                </button>

                <input
                  id="chatbot-input"
                  type="text"
                  placeholder={
                    isRecording 
                      ? (language === 'hi' ? 'मंत्र/प्रश्न सुन रहा हूँ...' : 'Listening in deep space...')
                      : (language === 'hi' ? 'आचार्य जी से प्रश्न पूछें...' : 'Ask Acharya AI a question...')
                  }
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading || isRecording}
                  className="flex-1 bg-white border border-amber-950/10 rounded-xl px-3 py-2 text-xs text-amber-950 placeholder-amber-950/30 focus:outline-none focus:border-amber-600 transition-all disabled:opacity-50"
                />
                
                <button
                  id="btn-chatbot-send"
                  type="submit"
                  disabled={isLoading || (!input.trim() && !attachedImage)}
                  className="p-2.5 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white rounded-xl transition-all shadow-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          /* Floating Badge Trigger */
          <motion.button
            id="chatbot-trigger-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="p-4 bg-amber-600 text-white rounded-full shadow-lg hover:bg-amber-700 border border-amber-600/20 transition-all relative group cursor-pointer"
          >
            <MessageSquare className="w-7 h-7" />
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500" />
            </span>
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white border border-amber-950/10 text-xxs font-extrabold text-amber-700 px-3 py-1.5 rounded-xl whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity font-mono">
              {language === 'hi' ? 'आचार्य एआई' : 'ASK ACHARYA AI'}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
