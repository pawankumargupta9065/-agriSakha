/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from "react";

export default function PlantDiseaseAnalyzer() {
  const [language, setLanguage] = useState("en");
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [imageLabel, setImageLabel] = useState("Click to select an image");
  const [audioBlob, setAudioBlob] = useState(null);
  const [recording, setRecording] = useState(false);
  const [micStatus, setMicStatus] = useState("Click the mic to start recording");
  const [output, setOutput] = useState(
    <p className="text-gray-500">Your results will appear here after analysis.</p>
  );
  const [spokenText, setSpokenText] = useState("");

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const handleImageChange = (e) => {
    if (e.target.files.length > 0) {
      setImage(e.target.files[0]);
      setImageLabel(e.target.files[0].name);
      setText("");
      setAudioBlob(null);
    }
  };

  const toggleRecording = async () => {
    if (recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      setMicStatus("Recording stopped. Click Analyze.");
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (e) => audioChunksRef.current.push(e.data);
        mediaRecorder.onstop = () => {
          const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
          setAudioBlob(blob);
          audioChunksRef.current = [];
        };

        audioChunksRef.current = [];
        setAudioBlob(null);
        setText("");
        setImage(null);
        setImageLabel("Click to select an image");

        mediaRecorder.start();
        setRecording(true);
        setMicStatus("Recording... Click mic to stop.");
      } catch (err) {
        alert("Microphone access denied. Please allow microphone access in browser settings.");
      }
    }
  };

  const handleAnalyze = async () => {
    setOutput(<p className="text-gray-500 text-center">Analyzing... Please wait.</p>);

    const formData = new FormData();
    formData.append("language", language);

    if (image) {
      formData.append("image", image);
    } else if (audioBlob) {
      formData.append("audio", audioBlob, "recording.webm");
    } else if (text.trim() !== "") {
      formData.append("text", text.trim());
    } else {
      setOutput(<p className="text-red-500">Please provide an input (text, image, or audio).</p>);
      return;
    }

    try {
      const response = await fetch("/analyze", { method: "POST", body: formData });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An unknown error occurred.");
      }

      displayResults(data);
    } catch (error) {
      setOutput(<p className="text-red-500 font-bold">Error: {error.message}</p>);
    } finally {
      resetInputs();
    }
  };

  const resetInputs = () => {
    setText("");
    setImage(null);
    setImageLabel("Click to select an image");
    setAudioBlob(null);
    setMicStatus("Click the mic to start recording");
    setRecording(false);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
    }
  };

  const speakText = (text) => {
    if (window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "hi" ? "hi-IN" : language === "bn" ? "bn-BD" : language === "ta" ? "ta-IN" : language === "es" ? "es-ES" : "en-US";
      window.speechSynthesis.speak(utterance);
    }
  };

  const displayResults = (data) => {
    const info = data.translated_info;
    const combinedText = `${info.display_name}. ${info.description || ""}. ${info.treatment || ""}. ${info.prevention || ""}`;
    setSpokenText(combinedText);

    setOutput(
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-green-700">{info.display_name}</h2>
          {data.confidence && <p><strong>Confidence:</strong> {data.confidence}</p>}
        </div>
        <div>
          <strong className="text-green-700">Description:</strong>
          <p>{info.description || "No description available."}</p>
        </div>
        {info.treatment && (
          <div>
            <strong className="text-green-700">Treatment:</strong>
            <p>{info.treatment}</p>
          </div>
        )}
        {info.prevention && (
          <div>
            <strong className="text-green-700">Prevention & Care:</strong>
            <p>{info.prevention}</p>
          </div>
        )}
        {data.image_path && (
          <img
            src={`${data.image_path}?t=${new Date().getTime()}`}
            alt="Analyzed Plant"
            className="rounded-lg shadow-md mt-4"
          />
        )}
      </div>
    );
  };

  useEffect(() => {
    if (spokenText) {
      speakText(spokenText);
    }
  }, [spokenText]);

  return (
    <div className="flex flex-col md:flex-row w-full max-w-6xl h-auto md:h-[85vh] bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Input Panel */}
      <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-gray-200 overflow-y-auto">
        <h1 className="text-2xl font-bold text-green-700 mb-6">Plant Disease Analyzer</h1>

        {/* Language Selector */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Select Output Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="bn">বাংলা (Bengali)</option>
            <option value="ta">தமிழ் (Tamil)</option>
            <option value="es">Español (Spanish)</option>
          </select>
        </div>

        {/* Text Input */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Option 1: Describe the issue</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g., My potato leaves have dark spots..."
            className="w-full border rounded-lg p-3 min-h-[100px]"
          />
        </div>

        {/* Image Upload */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Option 2: Upload an image</label>
          <label
            htmlFor="image-input"
            className="block border-2 border-dashed border-green-600 bg-green-50 text-center p-4 rounded-lg cursor-pointer hover:bg-green-100"
          >
            {imageLabel}
          </label>
          <input type="file" id="image-input" accept="image/*" className="hidden" onChange={handleImageChange} />
        </div>

        {/* Voice Input */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Option 3: Use your voice</label>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleRecording}
              className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl text-white font-bold ${recording ? "bg-red-600 animate-pulse" : "bg-green-600 hover:bg-green-700"}`}
            >
              🎤
            </button>
            <span className="text-sm text-gray-700">{micStatus}</span>
          </div>
        </div>

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-lg"
        >
          Analyze
        </button>
      </div>

      {/* Output Panel */}
      <div className="flex-1 p-6 overflow-y-auto">
        <h2 className="text-xl font-bold text-green-700 mb-4">Analysis Result</h2>
        <div>{output}</div>
      </div>
    </div>
  );
}