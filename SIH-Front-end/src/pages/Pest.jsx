import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Pest() {
  const [lang, setLang] = useState("en"); // default language
  const [content, setContent] = useState({ title: "", description: "" });
  const [pests, setPests] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Dummy content for fallback (multi-language)
  const dummyData = {
    en: {
      title: "🐛 Pest Management",
      description:
        "Learn about common crop pests, prevention methods, and safe control techniques.",
      pests: [
        { name: "Aphids", detail: "They suck sap and make holes on leaves." },
        { name: "Locusts", detail: "They attack fields and destroy crops." },
        {
          name: "Stem Borer",
          detail: "Damages paddy and maize by boring into stems."
        }
      ]
    },
    hi: {
      title: "🐛 कीट प्रबंधन",
      description:
        "आम फसल कीट, रोकथाम के तरीके और सुरक्षित नियंत्रण तकनीकों के बारे में जानें।",
      pests: [
        { name: "चेपा कीट", detail: "पत्तियों का रस चूसते हैं और छेद करते हैं।" },
        { name: "टिड्डी", detail: "फसलों पर हमला करके नष्ट कर देती है।" },
        { name: "तना छेदक", detail: "धान और मक्का के तनों को नुकसान पहुंचाता है।" }
      ]
    },
    ml: {
      title: "🐛 കീട നിയന്ത്രണം",
      description:
        "പാരമ്പര്യമുള്ള വിള കീടങ്ങൾ, തടയൽ മാർഗങ്ങൾ, സുരക്ഷിത നിയന്ത്രണ സാങ്കേതികവിദ്യകൾ എന്നിവയെക്കുറിച്ച് പഠിക്കുക.",
      pests: [
        { name: "ചേപ്പുകൾ", detail: "ഇലകളിലെ നീര് ചൂഷണം ചെയ്യുന്നു." },
        { name: "വണ്ടുകൾ", detail: "വിളകൾ ആക്രമിച്ച് നശിപ്പിക്കുന്നു." },
        {
          name: "തണ്ട് തുരന്ന",
          detail: "നേല്, മക ചെടികളുടെ തണ്ടുകൾക്ക് കേടുവരുത്തുന്നു."
        }
      ]
    }
  };

  // 🔹 Fetch dynamic translations/content from backend
  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/content/pest?lang=${lang}`);
        if (res.data && res.data.title) {
          setContent(res.data);
          setPests(res.data.pests || []);
        } else {
          setContent(dummyData[lang] || dummyData.en);
          setPests((dummyData[lang] || dummyData.en).pests);
        }
      } catch (err) {
        console.error("Error fetching pest content:", err);
        setContent(dummyData[lang] || dummyData.en);
        setPests((dummyData[lang] || dummyData.en).pests);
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
      {/* 🔹 Language Selector */}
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
        <div>Loading pest content...</div>
      ) : (
        <>
          {/* 🔹 Hero Section */}
          <div className="bg-green-100 p-6 rounded-xl shadow mb-6">
            <h2 className="text-2xl font-bold text-green-800">{content.title}</h2>
            <p className="text-gray-700 mt-2">{content.description}</p>
          </div>

          {/* 🔹 Pest Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {pests.map((pest, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition-shadow border border-green-100"
              >
                <h3 className="font-semibold text-lg text-green-700">
                  🐞 {pest.name}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{pest.detail}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
