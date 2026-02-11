// /* eslint-disable no-unused-vars */
// import { useState } from "react";

// export default function AgricultureQA() {
//   const [question, setQuestion] = useState("");
//   const [answer, setAnswer] = useState("");
//   const [loading, setLoading] = useState(false);

//   const askQuestion = async () => {
//     if (!question.trim()) {
//       setAnswer("❗ Please ask a question.");
//       return;
//     }

//     setLoading(true);
//     setAnswer("");

//     try {
//       const res = await fetch("http://127.0.0.1:8000/ask", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ question }),
//       });

//       const data = await res.json();
//       setAnswer(data.answer || "No response from server");
//     } catch (error) {
//       setAnswer("❌ Server not responding");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-green-100 flex items-center justify-center p-4">
//       <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg">

//         <h2 className="text-2xl font-bold text-green-700 text-center mb-4">
//           🌾 Farmer Help Desk
//         </h2>

//         <p className="text-gray-600 text-center mb-4">
//           Ask anything related to farming, crops, soil, irrigation, etc.
//         </p>

//         <textarea
//           rows="4"
//           placeholder="Ask your farming question here..."
//           value={question}
//           onChange={(e) => setQuestion(e.target.value)}
//           className="w-full p-3 border rounded mb-3 focus:outline-green-600"
//         />

//         <button
//           onClick={askQuestion}
//           className="w-full bg-green-600 text-white py-3 rounded-lg text-lg hover:bg-green-700 transition"
//         >
//           {loading ? "Thinking..." : "🌱 Ask Question"}
//         </button>

//         <div className="mt-5 p-4 bg-green-50 rounded min-h-[80px]">
//           <p className="font-semibold text-green-700 mb-1">Answer:</p>
//           <p className="text-gray-800">{answer}</p>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState, useRef, useEffect } from "react";
import {
  Mic, Volume2, Send, BookOpen, Clock,
  User, Bot, Globe, Search, Copy,
  Download, RefreshCw, AlertCircle,
  CheckCircle, History, Star, ThumbsUp,
  ThumbsDown, ChevronDown, ChevronUp,
  Smartphone, MessageSquare, HelpCircle,
  Leaf, Droplets, ThermometerSun, Shield
} from "lucide-react";

export default function AgricultureQA() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [language, setLanguage] = useState("en");
  const [conversationHistory, setConversationHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showSampleQuestions, setShowSampleQuestions] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);
  const textAreaRef = useRef(null);

  // Available languages
  const languages = [
    { code: "en", name: "English", icon: "🇺🇸" },
    { code: "hi", name: "हिंदी", icon: "🇮🇳" },
    { code: "te", name: "తెలుగు", icon: "🇮🇳" },
    { code: "bn", name: "বাংলা", icon: "🇮🇳" },
    { code: "mr", name: "मराठी", icon: "🇮🇳" },
  ];

  // Sample questions based on category
  const sampleQuestions = [
    {
      category: "🌱 Basic Farming",
      questions: [
        "How to prepare soil for wheat cultivation?",
        "What is the best time to sow rice?",
        "How much water does sugarcane need?",
        "कपास की खेती के लिए सबसे अच्छी मिट्टी कौन सी है?",
        "गेहूं की फसल में कौन सा खाद डालें?"
      ]
    },
    {
      category: "💧 Irrigation & Water",
      questions: [
        "How to save water in farming?",
        "What is drip irrigation?",
        "बारिश न होने पर फसल को कैसे बचाएं?",
        "सिंचाई का सबसे अच्छा तरीका क्या है?"
      ]
    },
    {
      category: "🧪 Fertilizers & Pesticides",
      questions: [
        "Organic fertilizer for tomato plants",
        "How to control pests in brinjal crop?",
        "आलू की फसल में कीटनाशक का उपयोग कब करें?",
        "जैविक खाद कैसे बनाएं?"
      ]
    },
    {
      category: "💰 Market & Economics",
      questions: [
        "Current wheat market price",
        "How to get government farming subsidy?",
        "फसल बीमा कैसे लें?",
        "सब्जियों की मंडी दर कहाँ देखें?"
      ]
    }
  ];

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setQuestion(prev => prev + (prev ? " " : "") + transcript);
        setIsRecording(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }

    // Load conversation history from localStorage
    const savedHistory = localStorage.getItem('agriQAHistory');
    if (savedHistory) {
      try {
        setConversationHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Error loading history:", e);
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current && synthRef.current.speaking) {
        synthRef.current.cancel();
      }
    };
  }, [language]);

  // Start speech-to-text
  const startSpeechToText = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition not supported in your browser");
      return;
    }

    try {
      recognitionRef.current.start();
      setIsRecording(true);
      setQuestion(""); // Clear previous question for new voice input
    } catch (err) {
      console.error("Speech recognition failed:", err);
      alert("Please allow microphone access");
    }
  };

  // Stop speech-to-text
  const stopSpeechToText = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  // Speak the answer
  const speakAnswer = (text) => {
    if (synthRef.current && text) {
      if (synthRef.current.speaking) {
        synthRef.current.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      synthRef.current.speak(utterance);
    }
  };

  // Copy answer to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert(language === 'hi' ? "कॉपी किया गया!" : "Copied to clipboard!");
    }).catch(err => {
      console.error('Copy failed:', err);
    });
  };

  // Download conversation
  const downloadConversation = () => {
    const conversationText = conversationHistory
      .map(item => `Q: ${item.question}\nA: ${item.answer}\n---`)
      .join('\n');
    
    const blob = new Blob([conversationText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `farmer-qa-conversation-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Submit feedback
  const submitFeedback = (isHelpful) => {
    setFeedback(isHelpful);
    setTimeout(() => setFeedback(null), 3000);
  };

  // Ask question to backend
  const askQuestion = async () => {
    if (!question.trim()) {
      setAnswer(language === 'hi' ? "❗ कृपया कोई प्रश्न पूछें।" : "❗ Please ask a question.");
      return;
    }

    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("http://127.0.0.1:8000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          question,
          language
        }),
      });

      const data = await res.json();
      const answerText = data.answer || (language === 'hi' 
        ? "कोई जवाब नहीं मिला। कृपया दोबारा प्रयास करें।" 
        : "No answer received. Please try again.");
      
      setAnswer(answerText);

      // Add to conversation history
      const newEntry = {
        id: Date.now(),
        question,
        answer: answerText,
        timestamp: new Date().toLocaleString(),
        language
      };
      
      const updatedHistory = [newEntry, ...conversationHistory.slice(0, 9)];
      setConversationHistory(updatedHistory);
      localStorage.setItem('agriQAHistory', JSON.stringify(updatedHistory));

      // Auto-speak the answer
      if (answerText && !answerText.includes("कोई जवाब नहीं") && !answerText.includes("No answer")) {
        setTimeout(() => speakAnswer(answerText), 500);
      }

    } catch (error) {
      console.error("Error:", error);
      setAnswer(language === 'hi' 
        ? "❌ सर्वर उपलब्ध नहीं है। कृपया बाद में प्रयास करें।" 
        : "❌ Server not responding. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Load question from history
  const loadFromHistory = (historyItem) => {
    setQuestion(historyItem.question);
    setAnswer(historyItem.answer);
    setShowHistory(false);
    textAreaRef.current?.focus();
  };

  // Use sample question
  const useSampleQuestion = (sample) => {
    setQuestion(sample);
    setShowSampleQuestions(false);
    textAreaRef.current?.focus();
  };

  // Clear conversation
  const clearConversation = () => {
    setQuestion("");
    setAnswer("");
    setConversationHistory([]);
    localStorage.removeItem('agriQAHistory');
  };

  // Handle Enter key to submit
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-emerald-50 p-3 sm:p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Responsive Header */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
            <div className="p-2 sm:p-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full shadow-lg">
              <MessageSquare className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-1 sm:mb-2">
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  किसान सहायक
                </span>
              </h1>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg">
                AI-Powered Farming Assistant
              </p>
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mb-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full flex items-center gap-1.5 sm:gap-2 transition text-xs sm:text-sm ${language === lang.code ? 'bg-green-600 text-white shadow-md' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
              >
                <span className="text-sm sm:text-base">{lang.icon}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          
          {/* Left Column - Sample Questions & History */}
          <div className="lg:col-span-1 space-y-4 sm:space-y-6">
            
            {/* Sample Questions Card */}
            <div className="bg-white rounded-xl shadow-lg p-4 border border-green-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-800 flex items-center gap-2 text-sm sm:text-base">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                  उदाहरण प्रश्न
                </h3>
                <button
                  onClick={() => setShowSampleQuestions(!showSampleQuestions)}
                  className="text-green-600 hover:text-green-800"
                >
                  {showSampleQuestions ? 
                    <ChevronUp className="w-4 h-4" /> : 
                    <ChevronDown className="w-4 h-4" />
                  }
                </button>
              </div>
              
              {showSampleQuestions ? (
                <div className="space-y-3">
                  {sampleQuestions.map((category, idx) => (
                    <div key={idx} className="space-y-2">
                      <h4 className="font-semibold text-gray-700 text-xs sm:text-sm">
                        {category.category}
                      </h4>
                      <div className="space-y-1">
                        {category.questions.map((q, qIdx) => (
                          <button
                            key={qIdx}
                            // eslint-disable-next-line react-hooks/rules-of-hooks
                            onClick={() => useSampleQuestion(q)}
                            className="w-full text-left p-2 bg-gray-50 hover:bg-green-50 rounded-lg text-xs sm:text-sm text-gray-700 hover:text-green-800 transition border border-gray-100 hover:border-green-200"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-xs sm:text-sm">
                  {language === 'hi' 
                    ? 'सामान्य कृषि प्रश्नों के लिए यहाँ क्लिक करें' 
                    : 'Click to see common farming questions'}
                </p>
              )}
            </div>

            {/* Conversation History Card */}
            <div className="bg-white rounded-xl shadow-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-800 flex items-center gap-2 text-sm sm:text-base">
                  <History className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  पिछली बातचीत
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {showHistory ? 
                      <ChevronUp className="w-4 h-4" /> : 
                      <ChevronDown className="w-4 h-4" />
                    }
                  </button>
                  {conversationHistory.length > 0 && (
                    <button
                      onClick={clearConversation}
                      className="text-red-500 hover:text-red-700 text-xs"
                      title="Clear History"
                    >
                      <RefreshCw className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
              
              {showHistory ? (
                conversationHistory.length === 0 ? (
                  <div className="text-center py-4">
                    <Clock className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {language === 'hi' ? 'अभी तक कोई बातचीत नहीं' : 'No conversations yet'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {conversationHistory.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => loadFromHistory(item)}
                        className="w-full text-left p-2 bg-gray-50 hover:bg-blue-50 rounded-lg border border-gray-100 hover:border-blue-200 transition group"
                      >
                        <div className="flex justify-between items-start mb-1">
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3 text-gray-500" />
                            <p className="font-medium text-gray-800 text-xs truncate flex-1">
                              {item.question.length > 40 ? item.question.substring(0, 40) + '...' : item.question}
                            </p>
                          </div>
                          <span className="text-xs text-gray-500 bg-gray-100 px-1 py-0.5 rounded">
                            {item.language}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bot className="w-3 h-3 text-green-500" />
                          <p className="text-gray-600 text-xs truncate">
                            {item.answer.length > 50 ? item.answer.substring(0, 50) + '...' : item.answer}
                          </p>
                        </div>
                        <p className="text-xs text-gray-400 mt-1 text-right">
                          {item.timestamp.split(',')[0]}
                        </p>
                      </button>
                    ))}
                  </div>
                )
              ) : (
                <p className="text-gray-600 text-xs sm:text-sm">
                  {language === 'hi' 
                    ? `${conversationHistory.length} पिछली बातचीत` 
                    : `${conversationHistory.length} previous conversations`}
                </p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-200">
              <h3 className="font-bold text-gray-800 mb-3 text-sm sm:text-base">
                त्वरित कार्रवाई
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={downloadConversation}
                  disabled={conversationHistory.length === 0}
                  className="bg-white hover:bg-purple-50 text-purple-700 p-2 rounded-lg flex flex-col items-center justify-center transition disabled:opacity-50 border border-purple-100"
                >
                  <Download className="w-4 h-4 mb-1" />
                  <span className="text-xs font-medium">Download</span>
                </button>
                <button
                  onClick={clearConversation}
                  disabled={conversationHistory.length === 0}
                  className="bg-white hover:bg-red-50 text-red-700 p-2 rounded-lg flex flex-col items-center justify-center transition disabled:opacity-50 border border-red-100"
                >
                  <RefreshCw className="w-4 h-4 mb-1" />
                  <span className="text-xs font-medium">Clear</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Main Q&A */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            
            {/* Question Input Card */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-green-200">
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                {language === 'hi' ? 'अपना प्रश्न पूछें' : 'Ask Your Question'}
              </h2>

              {/* Question Input Area */}
              <div className="relative mb-3 sm:mb-4">
                <textarea
                  ref={textAreaRef}
                  rows="3"
                  placeholder={language === 'hi' 
                    ? "अपना कृषि प्रश्न यहाँ टाइप करें..." 
                    : "Type your farming question here..."}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full p-3 sm:p-4 border-2 border-green-200 rounded-lg sm:rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition text-sm sm:text-base resize-none"
                />
                <div className="absolute bottom-2 right-2 flex gap-1 sm:gap-2">
                  <button
                    onClick={isRecording ? stopSpeechToText : startSpeechToText}
                    className={`p-1.5 sm:p-2 rounded-lg transition ${isRecording ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'}`}
                    title={isRecording ? "Stop Recording" : "Voice Input"}
                  >
                    <Mic className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    onClick={() => setQuestion("")}
                    className="p-1.5 sm:p-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-lg transition"
                    title="Clear Question"
                  >
                    <span className="text-xs sm:text-sm">✕</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button
                  onClick={askQuestion}
                  disabled={loading || !question.trim()}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-2.5 sm:py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white"></div>
                      <span className="text-sm sm:text-base">
                        {language === 'hi' ? 'प्रोसेस हो रहा है...' : 'Processing...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="text-sm sm:text-base">
                        {language === 'hi' ? 'प्रश्न पूछें' : 'Ask Question'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => question && askQuestion()}
                  disabled={!question.trim()}
                  className="sm:hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-2.5 rounded-lg font-semibold transition disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send
                </button>
              </div>

              {/* Voice Input Status */}
              {isRecording && (
                <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
                  <div className="animate-pulse">
                    <Mic className="w-4 h-4 text-red-600" />
                  </div>
                  <p className="text-red-700 text-sm font-medium">
                    {language === 'hi' ? 'सुन रहा हूँ... बोलें' : 'Listening... Speak now'}
                  </p>
                </div>
              )}
            </div>

            {/* Answer Display Card */}
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-blue-200">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
                  <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  {language === 'hi' ? 'जवाब' : 'Answer'}
                </h2>
                
                {/* Answer Actions */}
                {answer && (
                  <div className="flex gap-1 sm:gap-2">
                    <button
                      onClick={() => speakAnswer(answer)}
                      disabled={isSpeaking}
                      className={`p-1.5 sm:p-2 rounded-lg transition ${isSpeaking ? 'bg-green-100 text-green-600 animate-pulse' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      title={isSpeaking ? "Speaking..." : "Listen to Answer"}
                    >
                      {isSpeaking ? (
                        <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-green-600"></div>
                      ) : (
                        <Volume2 className="w-3 h-3 sm:w-4 sm:h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => copyToClipboard(answer)}
                      className="p-1.5 sm:p-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-lg transition"
                      title="Copy Answer"
                    >
                      <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Answer Display Area */}
              <div className="min-h-[120px] sm:min-h-[150px]">
                {answer ? (
                  <div className="space-y-3 sm:space-y-4">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-blue-200">
                      <p className="text-gray-800 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                        {answer}
                      </p>
                    </div>

                    {/* Feedback Section */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <p className="text-gray-600 text-xs sm:text-sm">
                          {language === 'hi' ? 'क्या यह उपयोगी था?' : 'Was this helpful?'}
                        </p>
                        <div className="flex gap-1">
                          <button
                            onClick={() => submitFeedback(true)}
                            className={`p-1.5 rounded-lg transition ${feedback === true ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                          >
                            <ThumbsUp className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                          <button
                            onClick={() => submitFeedback(false)}
                            className={`p-1.5 rounded-lg transition ${feedback === false ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                          >
                            <ThumbsDown className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </div>
                      {feedback !== null && (
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${feedback ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {feedback 
                            ? (language === 'hi' ? 'धन्यवाद!' : 'Thank you!') 
                            : (language === 'hi' ? 'माफ़ कीजिए!' : 'Sorry!')}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-8">
                    <div className="p-3 sm:p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full mb-3 sm:mb-4">
                      <MessageSquare className="w-8 h-8 sm:w-12 sm:h-12 text-blue-400" />
                    </div>
                    <p className="text-gray-600 text-sm sm:text-base mb-2">
                      {language === 'hi' 
                        ? 'आपका जवाब यहाँ दिखाई देगा' 
                        : 'Your answer will appear here'}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {language === 'hi' 
                        ? 'बाईं ओर से प्रश्न पूछें या सैंपल प्रश्न चुनें' 
                        : 'Ask a question or choose from sample questions'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
              <h3 className="font-bold text-gray-800 mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                {language === 'hi' ? 'किसान टिप्स' : 'Farmer Tips'}
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">•</span>
                  <span>{language === 'hi' 
                    ? 'विशिष्ट प्रश्न पूछें जैसे "टमाटर में पीली पत्तियों का इलाज"' 
                    : 'Ask specific questions like "treatment for yellow leaves in tomato"'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">•</span>
                  <span>{language === 'hi' 
                    ? 'माइक्रोफोन आइकन पर क्लिक करके वॉयस में प्रश्न पूछें' 
                    : 'Click microphone icon to ask questions by voice'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">•</span>
                  <span>{language === 'hi' 
                    ? 'स्पीकर आइकन पर क्लिक करके जवाब सुनें' 
                    : 'Click speaker icon to listen to answers'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Responsive Footer */}
        <div className="mt-6 sm:mt-8 text-center text-gray-600 text-xs sm:text-sm">
          <p className="mb-2">
            ⓘ {language === 'hi' 
              ? 'यह AI-सहायता प्रणाली है। गंभीर मामलों में कृषि विशेषज्ञ से परामर्श लें।' 
              : 'This is an AI-assisted system. Consult agriculture experts for serious cases.'}
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs">
            <span className="flex items-center gap-1">
              <Mic className="w-2 h-2 sm:w-3 sm:h-3 text-blue-600" /> Voice Input
            </span>
            <span className="flex items-center gap-1">
              <Volume2 className="w-2 h-2 sm:w-3 sm:h-3 text-green-600" /> Voice Output
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-2 h-2 sm:w-3 sm:h-3 text-purple-600" /> Multi-language
            </span>
            <span className="flex items-center gap-1">
              <History className="w-2 h-2 sm:w-3 sm:h-3 text-amber-600" /> History
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}