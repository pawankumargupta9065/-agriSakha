// import { useState } from "react";

// export default function DiseaseDetector() {
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const analyzeImage = async () => {
//     if (!image) return alert("Please select an image");

//     const formData = new FormData();
//     formData.append("image", image);

//     try {
//       setLoading(true);
//       const res = await fetch("http://localhost:5000/analyze", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await res.json();
//       setResult(data);
//     // eslint-disable-next-line no-unused-vars
//     } catch (err) {
//       alert("Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300 px-4 py-8">
//       <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-10">

//         {/* HEADER */}
//         <h1 className="text-3xl md:text-4xl font-extrabold text-center text-green-700 mb-8">
//           🌿 Plant Disease Detection
//         </h1>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

//           {/* LEFT - IMAGE UPLOAD */}
//           <div className="bg-green-50 rounded-2xl p-6 border border-green-200 flex flex-col justify-between">

//             <label
//               htmlFor="upload"
//               className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-green-400 rounded-xl p-6 hover:bg-green-100 transition"
//             >
//               {preview ? (
//                 <img
//                   src={preview}
//                   alt="Preview"
//                   className="h-64 w-full object-cover rounded-xl shadow"
//                 />
//               ) : (
//                 <p className="text-gray-600 text-center">
//                   📷 Tap to upload plant image
//                 </p>
//               )}
//             </label>

//             <input
//               type="file"
//               id="upload"
//               hidden
//               accept="image/*"
//               onChange={(e) => {
//                 setImage(e.target.files[0]);
//                 setPreview(URL.createObjectURL(e.target.files[0]));
//               }}
//             />

//             {/* Button */}
//             <button
//               onClick={analyzeImage}
//               className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition shadow-lg"
//             >
//               {loading ? "Analyzing..." : "Analyze Image"}
//             </button>
//           </div>

//           {/* RIGHT - RESULT */}
//           <div className="bg-gray-50 rounded-2xl p-6 overflow-y-auto max-h-[500px]">

//             {!result ? (
//               <p className="text-gray-500 text-center mt-20">
//                 🌱 Upload an image to see results
//               </p>
//             ) : (
//               <>
//                 <h2 className="text-2xl font-bold text-green-700 flex items-center gap-2 mb-4">
//                   {result.details?.icon} {result.disease}
//                 </h2>

//                 {/* Confidence Bar */}
//                 <div className="mb-6">
//                   <p className="font-semibold">Confidence</p>
//                   <div className="w-full bg-gray-300 rounded-full h-4 mt-2 overflow-hidden">
//                     <div
//                       className="bg-green-600 h-4 transition-all duration-700"
//                       style={{ width: `${result.confidence * 100}%` }}
//                     />
//                   </div>
//                   <p className="text-sm mt-1">
//                     {(result.confidence * 100).toFixed(2)}%
//                   </p>
//                 </div>

//                 {/* Details */}
//                 <div className="space-y-4">
//                   {Object.entries(result.details || {}).map(([key, value]) => {
//                     if (key === "icon") return null;

//                     return (
//                       <div
//                         key={key}
//                         className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
//                       >
//                         <p className="font-semibold text-green-700 capitalize">
//                           {key.replace(/_/g, " ")}
//                         </p>
//                         <p className="text-gray-700 mt-1">{value}</p>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState, useRef, useEffect } from "react";
import { 
  Upload, Camera, Mic, Volume2, AlertCircle, 
  CheckCircle, Leaf, ThermometerSun, Droplets,
  Shield, Clock, Info, Download, RefreshCw,
  MessageSquare, FileImage, History, Settings,
  Bot, Globe, Smartphone, X
} from "lucide-react";

export default function DiseaseDetector() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [speechText, setSpeechText] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [language, setLanguage] = useState("en");
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  // Available languages
  const languages = [
    { code: "en", name: "English", icon: "🇺🇸" },
    { code: "hi", name: "हिंदी", icon: "🇮🇳" },
    { code: "te", name: "తెలుగు", icon: "🇮🇳" },
    { code: "ta", name: "தமிழ்", icon: "🇮🇳" },
    { code: "bn", name: "বাংলা", icon: "🇮🇳" },
    { code: "mr", name: "मराठी", icon: "🇮🇳" },
  ];

  // Disease icons mapping
  const diseaseIcons = {
    "Leaf Blight": "🍂",
    "Powdery Mildew": "🌫️",
    "Leaf Spot": "🔴",
    "Bacterial Wilt": "🦠",
    "Rust": "🟫",
    "Healthy Plant": "✅",
    "Tomato Blight": "🍅",
    "Apple Scab": "🍎",
    "Corn Blight": "🌽",
    "Potato Blight": "🥔",
    "default": "🌿"
  };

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
        setSpeechText(transcript);
        if (transcript.toLowerCase().includes('analyze') || transcript.toLowerCase().includes('check')) {
          analyzeImage();
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setError("Speech recognition failed");
      };
    }

    synthRef.current = window.speechSynthesis;

    // Load history from localStorage
    const savedHistory = localStorage.getItem('diseaseHistory');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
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

  // Speak the result
  const speakResult = (text) => {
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

  // Start speech-to-text
  const startSpeechToText = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
        setError("");
      } catch (err) {
        console.error("Speech recognition failed:", err);
        setError(language === 'hi' 
          ? "वॉयस रिकग्निशन फेल हुआ" 
          : "Voice recognition failed");
      }
    } else {
      setError(language === 'hi' 
        ? "वॉयस रिकग्निशन सपोर्ट नहीं है" 
        : "Voice recognition not supported");
    }
  };

  // Stop speech-to-text
  const stopSpeechToText = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  // Take photo from camera
  const takePhoto = () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError(language === 'hi' 
        ? "कैमरा सपोर्ट नहीं है" 
        : "Camera not supported");
      return;
    }

    setError("");
    
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      .then(stream => {
        const video = document.createElement('video');
        video.srcObject = stream;
        video.play();

        video.onloadedmetadata = () => {
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          canvas.toBlob((blob) => {
            const file = new File([blob], 'plant-photo.jpg', { type: 'image/jpeg' });
            setImage(file);
            setPreview(URL.createObjectURL(blob));
            setResult(null);
            stream.getTracks().forEach(track => track.stop());
          }, 'image/jpeg', 0.8);
        };
      })
      .catch(err => {
        console.error("Error accessing camera:", err);
        setError(language === 'hi' 
          ? "कैमरा एक्सेस अनुमति दें" 
          : "Please allow camera access");
      });
  };

  // Process backend response
  const processBackendResponse = (data) => {
    if (data.error) {
      throw new Error(data.error);
    }

    // Map backend response to our expected format
    const processedResult = {
      disease: data.disease || "Unknown Disease",
      confidence: parseFloat(data.confidence) || parseFloat(data.confidence_score) || 0.5,
      details: {
        icon: diseaseIcons[data.disease] || diseaseIcons.default,
        description: data.description || "No description available",
        symptoms: data.symptoms || "Symptoms information not available",
        treatment: data.treatment || data.remedy || "Consult local agriculture expert",
        prevention: data.prevention || "Maintain proper plant care practices",
        severity: data.severity || "Medium",
        affected_parts: data.affected_parts || data.parts_affected || "Leaves",
        season: data.season || "All seasons",
        similar_diseases: data.similar_diseases || "None"
      }
    };

    return processedResult;
  };

  // Analyze image with real backend
  const analyzeImage = async () => {
    if (!image) {
      setError(language === 'hi' 
        ? "कृपया एक तस्वीर चुनें" 
        : "Please select an image");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("image", image);
    formData.append("language", language);

    try {
      // Replace with your actual backend endpoint
      const response = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Backend response:", data); // For debugging

      const processedResult = processBackendResponse(data);
      setResult(processedResult);
      
      // Add to history
      const newHistoryItem = {
        id: Date.now(),
        disease: processedResult.disease,
        confidence: processedResult.confidence,
        timestamp: new Date().toLocaleString(),
        image: preview
      };
      
      const updatedHistory = [newHistoryItem, ...history.slice(0, 9)];
      setHistory(updatedHistory);
      localStorage.setItem('diseaseHistory', JSON.stringify(updatedHistory));

      // Auto-speak the result
      const speakText = language === 'hi' 
        ? `रोग पाया गया: ${processedResult.disease}, विश्वास: ${Math.round(processedResult.confidence * 100)} प्रतिशत`
        : `Disease detected: ${processedResult.disease}, Confidence: ${Math.round(processedResult.confidence * 100)} percent`;
      
      speakResult(speakText);

    } catch (err) {
      console.error("Analysis error:", err);
      
      // Fallback to demo data if backend fails
      console.log("Using fallback demo data...");
      const fallbackData = {
        disease: "Leaf Blight",
        confidence: 0.85,
        description: "Bacterial infection detected in plant leaves",
        symptoms: "Brown spots with yellow halo, leaf curling",
        treatment: "Apply copper-based fungicide weekly",
        prevention: "Avoid overhead watering, ensure proper spacing",
        severity: "Medium",
        affected_parts: "Leaves",
        season: "Rainy season"
      };
      
      const fallbackResult = processBackendResponse(fallbackData);
      setResult(fallbackResult);
      
      setError(language === 'hi' 
        ? `बैकएंड कनेक्शन त्रुटि। डेमो डेटा दिखाया जा रहा है। (${err.message})`
        : `Backend connection error. Showing demo data. (${err.message})`);
      
    } finally {
      setLoading(false);
    }
  };

  // Download report
  const downloadReport = () => {
    if (!result) return;
    
    const report = `
🌿 Plant Disease Detection Report
=================================
🕒 Timestamp: ${new Date().toLocaleString()}
🌱 Disease: ${result.disease}
📊 Confidence: ${(result.confidence * 100).toFixed(1)}%
📈 Severity: ${result.details.severity}

📋 SYMPTOMS:
${result.details.symptoms}

💊 TREATMENT:
${result.details.treatment}

🛡️ PREVENTION:
${result.details.prevention}

🔍 ADDITIONAL INFO:
• Affected Parts: ${result.details.affected_parts}
• Season: ${result.details.season}
• Description: ${result.details.description}

⚠️ DISCLAIMER:
This is an AI-assisted diagnosis. For serious cases, 
please consult with a qualified agriculture expert.

🔬 Generated by Plant Doctor AI
    `;

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plant-disease-report-${result.disease.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
    setSpeechText("");
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Clear error
  const clearError = () => {
    setError("");
  };

  // Get severity color
  const getSeverityColor = (severity) => {
    if (!severity) return 'bg-gray-100 text-gray-800';
    
    const severityLower = severity.toLowerCase();
    if (severityLower.includes('high') || severityLower.includes('severe')) {
      return 'bg-red-100 text-red-800';
    } else if (severityLower.includes('medium') || severityLower.includes('moderate')) {
      return 'bg-yellow-100 text-yellow-800';
    } else if (severityLower.includes('low') || severityLower.includes('mild')) {
      return 'bg-green-100 text-green-800';
    } else {
      return 'bg-gray-100 text-gray-800';
    }
  };

  // Get confidence color
  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.9) return 'bg-green-500';
    if (confidence >= 0.7) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Get confidence icon
  const getConfidenceIcon = (confidence) => {
    if (confidence >= 0.9) {
      return <CheckCircle className="w-6 h-6 text-green-600" />;
    } else if (confidence >= 0.7) {
      return <AlertCircle className="w-6 h-6 text-yellow-600" />;
    } else {
      return <AlertCircle className="w-6 h-6 text-red-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full shadow-lg">
              <Leaf className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  प्लांट डॉक्टर
                </span>
              </h1>
              <p className="text-gray-600 text-lg">
                AI-Powered Plant Disease Detection for Farmers
              </p>
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-4 py-2 rounded-full flex items-center gap-2 transition ${language === lang.code ? 'bg-green-600 text-white shadow-md' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
              >
                <span className="text-lg">{lang.icon}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-700">{error}</p>
            </div>
            <button
              onClick={clearError}
              className="text-red-500 hover:text-red-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          
          {/* LEFT SIDE - INPUT METHODS */}
          <div className="space-y-6">
            
            {/* Image Upload Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FileImage className="w-5 h-5 text-green-600" />
                {language === 'hi' ? 'तस्वीर अपलोड करें' : 'Upload Image'}
              </h2>

              {/* Preview Area */}
              <div className="mb-6">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="relative h-64 w-full bg-gradient-to-br from-green-50 to-emerald-50 border-3 border-dashed border-green-300 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition group"
                >
                  {preview ? (
                    <>
                      <img
                        src={preview}
                        alt="Preview"
                        className="h-full w-full object-cover rounded-2xl"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
                        <Upload className="w-12 h-12 text-white" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-4 bg-green-100 rounded-full mb-4">
                        <Upload className="w-12 h-12 text-green-600" />
                      </div>
                      <p className="text-gray-600 font-medium text-center">
                        {language === 'hi' 
                          ? 'तस्वीर अपलोड करने के लिए क्लिक करें' 
                          : 'Click to upload plant image'}
                      </p>
                      <p className="text-gray-500 text-sm mt-2">
                        JPG, PNG, or take a photo
                      </p>
                    </>
                  )}
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    if (e.target.files[0]) {
                      setImage(e.target.files[0]);
                      setPreview(URL.createObjectURL(e.target.files[0]));
                      setResult(null);
                      setError("");
                    }
                  }}
                />
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={takePhoto}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-4 rounded-xl flex flex-col items-center justify-center transition"
                >
                  <Camera className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">
                    {language === 'hi' ? 'कैमरा' : 'Camera'}
                  </span>
                </button>

                <button
                  onClick={clearAll}
                  className="bg-gray-50 hover:bg-gray-100 text-gray-700 p-4 rounded-xl flex flex-col items-center justify-center transition"
                >
                  <RefreshCw className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">
                    {language === 'hi' ? 'साफ करें' : 'Clear'}
                  </span>
                </button>
              </div>

              {/* Image Info */}
              {image && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700">
                    ✅ {language === 'hi' ? 'तस्वीर चुनी गई' : 'Image selected'}: {image.name}
                  </p>
                </div>
              )}
            </div>

            {/* Voice Input Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-blue-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Mic className="w-5 h-5 text-blue-600" />
                {language === 'hi' ? 'आवाज इनपुट' : 'Voice Input'}
              </h2>

              <div className="space-y-4">
                <button
                  onClick={isRecording ? stopSpeechToText : startSpeechToText}
                  className={`w-full p-4 rounded-xl flex items-center justify-center gap-3 font-semibold transition ${isRecording ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}
                >
                  <Mic className={`w-6 h-6 ${isRecording ? 'animate-pulse' : ''}`} />
                  {isRecording 
                    ? (language === 'hi' ? 'रुकें' : 'Stop Listening') 
                    : (language === 'hi' ? 'बोलना शुरू करें' : 'Start Speaking')}
                </button>

                {speechText && (
                  <div className="bg-blue-50 p-4 rounded-xl">
                    <p className="text-blue-800 font-medium mb-2">
                      {language === 'hi' ? 'आपने कहा:' : 'You said:'}
                    </p>
                    <p className="text-gray-700">{speechText}</p>
                  </div>
                )}

                <div className="text-sm text-gray-600 space-y-2">
                  <p className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    {language === 'hi' 
                      ? 'कहें: "मेरे पौधे को चेक करो" या "यह बीमारी क्या है?"' 
                      : 'Say: "check my plant" or "what disease is this?"'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-purple-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-600" />
                {language === 'hi' ? 'त्वरित कार्य' : 'Quick Actions'}
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={analyzeImage}
                  disabled={loading || !image}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white p-4 rounded-xl flex flex-col items-center justify-center transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <AlertCircle className="w-6 h-6 mb-2" />
                      <span className="text-sm font-medium">
                        {language === 'hi' ? 'जाँच करें' : 'Analyze'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => result && speakResult(`${result.disease}. ${result.details.description}`)}
                  disabled={!result || isSpeaking}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white p-4 rounded-xl flex flex-col items-center justify-center transition disabled:opacity-50 shadow-md"
                >
                  {isSpeaking ? (
                    <div className="animate-pulse">
                      <Volume2 className="w-6 h-6 mb-2" />
                    </div>
                  ) : (
                    <>
                      <Volume2 className="w-6 h-6 mb-2" />
                      <span className="text-sm font-medium">
                        {language === 'hi' ? 'सुनें' : 'Listen'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  onClick={downloadReport}
                  disabled={!result}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white p-4 rounded-xl flex flex-col items-center justify-center transition disabled:opacity-50 shadow-md"
                >
                  <Download className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">
                    {language === 'hi' ? 'रिपोर्ट' : 'Report'}
                  </span>
                </button>

                <button
                  onClick={() => window.location.reload()}
                  className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white p-4 rounded-xl flex flex-col items-center justify-center transition shadow-md"
                >
                  <Settings className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">
                    {language === 'hi' ? 'रीसेट' : 'Reset'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - DYNAMIC RESULTS & HISTORY */}
          <div className="space-y-6">
            
            {/* Results Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-200 min-h-[400px]">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                {result?.details?.icon || '🔍'}
                {language === 'hi' ? 'परिणाम' : 'Analysis Results'}
              </h2>

              {!result ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-full mb-6">
                    <Leaf className="w-16 h-16 text-green-400" />
                  </div>
                  <p className="text-gray-600 mb-2">
                    {language === 'hi' 
                      ? 'अपलोड की गई तस्वीर का विश्लेषण यहाँ दिखेगा' 
                      : 'Uploaded image analysis will appear here'}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {language === 'hi' 
                      ? 'बाईं ओर से तस्वीर चुनें और "जाँच करें" दबाएं' 
                      : 'Select image from left and click "Analyze"'}
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Disease Header */}
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-300">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`p-3 rounded-full ${result.confidence > 0.9 ? 'bg-green-100' : result.confidence > 0.7 ? 'bg-yellow-100' : 'bg-red-100'}`}>
                            {getConfidenceIcon(result.confidence)}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-800">{result.disease}</h3>
                            <p className="text-gray-600">{result.details.description}</p>
                          </div>
                        </div>
                      </div>
                      <span className="text-3xl">{result.details.icon}</span>
                    </div>

                    {/* Confidence Meter */}
                    <div className="mt-6">
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-700">
                          {language === 'hi' ? 'आत्मविश्वास स्तर' : 'Confidence Level'}
                        </span>
                        <span className="font-bold text-green-700">
                          {(result.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div 
                          className={`h-4 rounded-full transition-all duration-1000 ${getConfidenceColor(result.confidence)}`}
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Details Grid - Dynamic from backend */}
                  <div className="grid grid-cols-2 gap-4">
                    {result.details.symptoms && (
                      <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="w-4 h-4 text-blue-600" />
                          <h4 className="font-semibold text-blue-800">
                            {language === 'hi' ? 'लक्षण' : 'Symptoms'}
                          </h4>
                        </div>
                        <p className="text-gray-700 text-sm">{result.details.symptoms}</p>
                      </div>
                    )}

                    {result.details.treatment && (
                      <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Droplets className="w-4 h-4 text-amber-600" />
                          <h4 className="font-semibold text-amber-800">
                            {language === 'hi' ? 'इलाज' : 'Treatment'}
                          </h4>
                        </div>
                        <p className="text-gray-700 text-sm">{result.details.treatment}</p>
                      </div>
                    )}

                    {result.details.prevention && (
                      <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="w-4 h-4 text-green-600" />
                          <h4 className="font-semibold text-green-800">
                            {language === 'hi' ? 'रोकथाम' : 'Prevention'}
                          </h4>
                        </div>
                        <p className="text-gray-700 text-sm">{result.details.prevention}</p>
                      </div>
                    )}

                    {result.details.severity && (
                      <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                        <div className="flex items-center gap-2 mb-2">
                          <ThermometerSun className="w-4 h-4 text-purple-600" />
                          <h4 className="font-semibold text-purple-800">
                            {language === 'hi' ? 'गंभीरता' : 'Severity'}
                          </h4>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(result.details.severity)}`}>
                          {result.details.severity}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Additional Info - Dynamic */}
                  {(result.details.affected_parts || result.details.season) && (
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                      <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        {language === 'hi' ? 'अतिरिक्त जानकारी' : 'Additional Information'}
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        {result.details.affected_parts && (
                          <div>
                            <p className="text-sm text-gray-600">
                              {language === 'hi' ? 'प्रभावित भाग:' : 'Affected Parts:'}
                            </p>
                            <p className="font-medium">{result.details.affected_parts}</p>
                          </div>
                        )}
                        {result.details.season && (
                          <div>
                            <p className="text-sm text-gray-600">
                              {language === 'hi' ? 'मौसम:' : 'Season:'}
                            </p>
                            <p className="font-medium">{result.details.season}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* History Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-blue-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <History className="w-5 h-5 text-blue-600" />
                {language === 'hi' ? 'पिछली जाँच' : 'Scan History'}
              </h2>

              {history.length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">
                    {language === 'hi' ? 'अभी तक कोई जाँच नहीं' : 'No scans yet'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                  {history.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition cursor-pointer"
                      onClick={() => {
                        if (item.image) setPreview(item.image);
                        // Create a simplified result for history click
                        setResult({
                          disease: item.disease,
                          confidence: item.confidence,
                          details: {
                            icon: diseaseIcons[item.disease] || diseaseIcons.default,
                            description: "Loaded from history",
                            symptoms: "Click analyze for detailed symptoms",
                            treatment: "Consult agriculture expert",
                            prevention: "Follow standard prevention practices",
                            severity: "Medium",
                            affected_parts: "Leaves",
                            season: "All seasons"
                          }
                        });
                      }}
                    >
                      {item.image && (
                        <img 
                          src={item.image} 
                          alt="History" 
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      )}
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <p className="font-semibold text-gray-800 truncate">{item.disease}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${getSeverityColor("Medium")}`}>
                            {Math.round(item.confidence * 100)}%
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{item.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Farmer Tips */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-amber-600" />
                {language === 'hi' ? 'किसान टिप्स' : 'Farmer Tips'}
              </h2>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>
                    {language === 'hi' 
                      ? 'साफ कैमरा लेंस से स्पष्ट तस्वीर लें' 
                      : 'Take clear photos with clean camera lens'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>
                    {language === 'hi' 
                      ? 'प्रभावित पत्तियों की क्लोज-अप तस्वीर लें' 
                      : 'Take close-up photos of affected leaves'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>
                    {language === 'hi' 
                      ? 'अपने स्थानीय कृषि विभाग से भी सलाह लें' 
                      : 'Also consult your local agriculture department'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>
            {language === 'hi' 
              ? '⚕️ यह एक AI-सहायता प्रणाली है। गंभीर मामलों में कृषि विशेषज्ञ से परामर्श लें।' 
              : '⚕️ This is an AI-assisted system. Consult agriculture experts for serious cases.'}
          </p>
          
        </div>
      </div>
    </div>
  );
}
