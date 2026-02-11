import { useEffect, useState } from "react";
import { getHistory } from "../api/qa";
import { Loader2, AlertCircle, MessageCircle, Bot } from "lucide-react";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setErrorMsg("");
      try {
        const data = await getHistory();
        setHistory(data);
      } catch (err) {
        console.error("History Error:", err);
        setErrorMsg("❌ हिस्ट्री लोड करने में दिक्कत हुई।");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <section className="max-w-4xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-green-700 mb-6">
        📜 आपकी Q&A हिस्ट्री
      </h2>

      {/* Loading */}
      {loading && (
        <div className="flex items-center text-green-600">
          <Loader2 className="animate-spin mr-2" />
          लोड हो रहा है...
        </div>
      )}

      {/* Error */}
      {errorMsg && (
        <div className="mt-4 p-3 bg-red-50 border border-red-300 rounded-lg flex items-center text-red-700">
          <AlertCircle className="mr-2" />
          {errorMsg}
        </div>
      )}

      {/* History List */}
      <div className="space-y-4">
        {history.length > 0 ? (
          history.map((item, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl p-4 border border-gray-200"
            >
              <div className="flex items-center text-gray-700 mb-2">
                <MessageCircle className="mr-2 text-green-600" />
                <span className="font-semibold">प्रश्न:</span>
              </div>
              <p className="ml-6 text-gray-800">{item.question}</p>

              {item.location && (
                <p className="ml-6 text-sm text-gray-500">📍 स्थान: {item.location}</p>
              )}
              {item.crop && (
                <p className="ml-6 text-sm text-gray-500">🌱 फसल: {item.crop}</p>
              )}

              <div className="flex items-center text-gray-700 mt-3 mb-1">
                <Bot className="mr-2 text-blue-600" />
                <span className="font-semibold">उत्तर:</span>
              </div>
              <pre className="ml-6 whitespace-pre-wrap text-gray-900 bg-gray-50 p-3 rounded-lg">
                {item.answer}
              </pre>

              <p className="text-xs text-gray-400 mt-2">
                ⏰ {new Date(item.createdAt).toLocaleString("hi-IN")}
              </p>
            </div>
          ))
        ) : (
          !loading && <p className="text-gray-600">⚠️ अभी तक कोई हिस्ट्री नहीं है।</p>
        )}
      </div>
    </section>
  );
}
