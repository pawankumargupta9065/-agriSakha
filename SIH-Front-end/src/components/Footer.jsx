import { useState,  } from "react";
// import api from "../api/axios";

export default function Footer() {
  // const [lang, setLang] = useState("en"); // Default language
  const [translations] = useState({
    tagline: "🌾 कृषि मित्र - हर किसान का डिजिटल सहायक",
    credit: "भारत सरकार के कृषि मंत्रालय के सहयोग से",
    copyright: "All rights reserved."
  });

  

  // // Fetch dynamic translations from backend
  // useEffect(() => {
  //   const fetchTranslations = async () => {
  //     try {
  //       const res = await api.get(`/content/footer?lang=${lang}`);
  //       setTranslations(res.data);
  //     } catch (err) {
  //       console.error("Error fetching footer translations:", err);
  //     }
  //   };
  //   fetchTranslations();
  // }, [lang]);

  return (
    <footer className="bg-[#347928] text-white py-8 mt-auto shadow-inner">
      <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
        <p className="text-lg font-semibold">{translations.tagline}</p>
        <p className="text-sm opacity-90">{translations.credit}</p>

        

        <p className="text-xs mt-4 opacity-80">
          &copy; {new Date().getFullYear()} कृषि मित्र. {translations.copyright}
        </p>
      </div>
    </footer>
  );
}
