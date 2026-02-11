import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Subsidy() {
  const [lang, setLang] = useState("en"); // default language
  const [content, setContent] = useState({ title: "", description: "", subsidies: [] });
  const [loading, setLoading] = useState(true);

  // Dummy fallback data
  const dummyData = {
    en: {
      title: "💰 Government Subsidy",
      description: "Information about available subsidies for farmers will be shown here...",
      subsidies: [
        { name: "Fertilizer Subsidy", amount: "₹2,000 per hectare" },
        { name: "Seed Subsidy", amount: "₹1,500 per hectare" },
        { name: "Irrigation Subsidy", amount: "50% of installation cost" },
      ]
    },
    hi: {
      title: "💰 सरकारी सब्सिडी",
      description: "यहाँ किसानों के लिए उपलब्ध सब्सिडी की जानकारी होगी...",
      subsidies: [
        { name: "उर्वरक सब्सिडी", amount: "₹2,000 प्रति हेक्टेयर" },
        { name: "बीज सब्सिडी", amount: "₹1,500 प्रति हेक्टेयर" },
        { name: "सिंचाई सब्सिडी", amount: "स्थापना लागत का 50%" },
      ]
    },
    ml: {
      title: "💰 സര്‍ക്കാര്‍ സബ്സിഡി",
      description: "കർഷകർക്ക് ലഭ്യമായ സബ്സിഡികളുടെ വിവരങ്ങൾ ഇവിടെ കാണിക്കും...",
      subsidies: [
        { name: "ഉരവരി സബ്സിഡി", amount: "₹2,000 ഓരോ ഹെക്ടറിനും" },
        { name: "ബീജ് സബ്സിഡി", amount: "₹1,500 ഓരോ ഹെക്ടറിനും" },
        { name: "ജലസേചനം സബ്സിഡി", amount: "സ്ഥാപന ചെലവിന്റെ 50%" },
      ]
    }
  };

  // Fetch dynamic content from backend (if available)
  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/content/subsidy?lang=${lang}`);
        if (res.data && res.data.title) {
          setContent(res.data);
        } else {
          setContent(dummyData[lang] || dummyData.en);
        }
      } catch (err) {
        console.error("Error fetching subsidy content:", err);
        setContent(dummyData[lang] || dummyData.en);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [lang]);

  const languages = [
    { code: "hi", label: "हिंदी" },
    { code: "en", label: "English" },
    { code: "ml", label: "മലയാളം" }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Language Selector */}
      <div className="flex justify-end gap-3 mb-4">
        {languages.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            className={`px-3 py-1 rounded-full font-medium transition-all duration-200 ${
              lang === l.code
                ? "bg-green-700 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div>Loading subsidy information...</div>
      ) : (
        <>
          <h2 className="text-xl font-bold mb-2">{content.title}</h2>
          <p className="text-gray-700 mb-4">{content.description}</p>

          {/* Dummy Subsidy List */}
          <ul className="space-y-2">
            {content.subsidies.map((sub, idx) => (
              <li key={idx} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h3 className="font-semibold">{sub.name}</h3>
                <p className="text-green-700 font-medium">{sub.amount}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
