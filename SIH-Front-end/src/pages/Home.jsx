 
import { useEffect, useState } from "react";
import api from "../api/axios";
import HeroSlider from "../components/HeroSlider";
import Card from "../components/Card";
import AskQuestion from "../components/AskQuestion";
import DiseaseDetector from "../components/DiseaseDetector";
import Weather from "./Weather";
import Navbar from "../components/Navbar";
import CropRecommendationbymodle from "../components/CropRecommendationbymodele";
import AgricultureQA from "../components/AgricultureQA";




export default function Home() {
  const [lang] = useState("en"); // default language
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch cards dynamically based on selected language
  useEffect(() => {
    const fetchCards = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/cards?lang=${lang}`);
        setCards(res.data);
      } catch (err) {
        console.error("Error fetching cards:", err);
        setCards([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCards();
  }, [lang]);

  // const languages = [
  //   { code: "hi", label: "हिंदी" },
  //   { code: "en", label: "English" },
  //   { code: "ml", label: "മലയാളം" },
  // ];

  return (
    <div className=" bg-gradient-to-b from-green-50 to-emerald-100 min-h-screen flex flex-col">
      
       {/* <Navbar/> */}
      <HeroSlider />

        
      <section className="max-w-7xl mx-auto px-6 py-10 w-full">
        <div className="bg-gradient-to-r from-green-700 to-green-500 text-white p-10 rounded-3xl shadow-lg text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold drop-shadow">
            {cards[0]?.title || "👨‍🌾 Hello Farmers!"}
          </h2>
          <p className="opacity-90 mt-3 text-base md:text-lg">
            {cards[0]?.description || "Your digital agricultural advisor"}
          </p>
        </div>
      </section>
        <Card />
        {/* <Weather /> */}
        {/* <AskQuestion /> */} 
          <CropRecommendationbymodle/>
     <DiseaseDetector />
    {/* <AgricultureQA/>      */}
      <section className="max-w-7xl mx-auto px-6 py-8 flex-1">
        {loading ? (
          <div className="text-center text-gray-700 font-medium">Loading...</div>
        ) : cards.length === 0 ? (
          <div className="text-center text-gray-600 font-medium">
            
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cards.map((c) => (
              <div
                key={c._id}
                className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                {c.icon && <div className="text-5xl mb-3">{c.icon}</div>}
                <h3 className="font-semibold text-lg text-gray-800">{c.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{c.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>
      
    </div>
  );
}
