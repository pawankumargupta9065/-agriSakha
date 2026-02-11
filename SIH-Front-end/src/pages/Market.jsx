import { useEffect, useState } from "react";
import api from "../api/axios";
import { MapPin, ArrowUp, ArrowDown, Search } from "lucide-react";

export default function Market() {
  const [lang, setLang] = useState("en");
  const [marketData, setMarketData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState("Thrissur, Kerala");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchMarketData = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/market/prices?lang=${lang}&location=${location}`);
        setMarketData(res.data);
        setFilteredData(res.data);
      } catch (err) {
        console.error(err);
        setMarketData(fallbackData);
        setFilteredData(fallbackData);
      } finally {
        setLoading(false);
      }
    };
    fetchMarketData();
  }, [lang, location]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = marketData.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.variety && item.variety.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(marketData);
    }
  }, [searchQuery, marketData]);

  const getTitle = () => {
    switch (lang) {
      case "hi": return "सब्जी-फल बाजार भाव";
      case "ml": return "പഴങ്ങളുടെയും കായ്കനികളുടെയും വില";
      default: return "Vegetable & Fruit Market Prices";
    }
  };

  const getLocationText = () => {
    switch (lang) {
      case "hi": return "स्थान: ";
      case "ml": return "സ്ഥലം: ";
      default: return "Location: ";
    }
  };

  const getChangeText = () => {
    switch (lang) {
      case "hi": return "कल से ";
      case "ml": return "ഇന്നലെ മുതൽ ";
      default: return "from yesterday";
    }
  };

  const getSearchPlaceholder = () => {
    switch (lang) {
      case "hi": return "सब्जी या फल खोजें...";
      case "ml": return "പഴം അല്ലെങ്കിൽ കായ്കനി തിരയുക...";
      default: return "Search vegetable or fruit...";
    }
  };

  const toggleLocation = () => {
    setLocation(prev => prev === "Thrissur, Kerala" ? "Delhi, India" : "Thrissur, Kerala");
  };

  // Get image for each product
  const getProductImage = (name) => {
    const imageMap = {
      "Tomato": "🍅",
      "Onion": "🧅",
      "Potato": "🥔",
      "Brinjal": "🍆",
      "Cabbage": "🥬",
      "Cauliflower": "🥦",
      "Carrot": "🥕",
      "Lady Finger": "🥬",
      "Cucumber": "🥒",
      "Spinach": "🥬",
      "Banana": "🍌",
      "Apple": "🍎",
      "Orange": "🍊",
      "Mango": "🥭",
      "Paddy": "🌾",
      "Coconut": "🥥",
      "Grapes": "🍇",
      "Pomegranate": "🍈",
      "Watermelon": "🍉",
      "Papaya": "🍈"
    };
    
    return imageMap[name] || "🌱";
  };

  return (
    <div className="market-app">
      <div className="container">
        {/* Header */}
        <h2 className="header">
          {getTitle()}
        </h2>

        {/* Location Bar */}
        <div className="location-bar">
          <p className="location-text">
            <MapPin className="location-icon" />
            {getLocationText()}{location}
          </p>
          <button
            onClick={toggleLocation}
            className="location-button"
          >
            Change
          </button>
        </div>

        {/* Search Bar */}
        <div className="search-container">
          <div className="search-icon-container">
            <Search className="search-icon" />
          </div>
          <input
            type="text"
            placeholder={getSearchPlaceholder()}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Market Data */}
        {loading ? (
          <div className="loading">Loading market data...</div>
        ) : filteredData.length === 0 ? (
          <div className="no-data">
            No market data available for your search
          </div>
        ) : (
          <div className="products-grid">
            {filteredData.map((item, index) => (
              <div
                key={index}
                className="product-card"
              >
                <div className="product-image">
                  {getProductImage(item.name)}
                </div>
                <div className="product-info">
                  <h3 className="product-name">{item.name}</h3>
                  {item.variety && <p className="product-variety">{item.variety}</p>}
                </div>
                <div className="price-info">
                  <p className="product-price">
                    ₹{item.price}/{item.unit}
                  </p>
                  <p className={`price-change ${item.change >= 0 ? 'price-up' : 'price-down'}`}>
                    ₹{Math.abs(item.change)}{" "}
                    {item.change >= 0 ? (
                      <ArrowUp className="change-icon" />
                    ) : (
                      <ArrowDown className="change-icon" />
                    )}
                    {getChangeText()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <p className="footer-text">
          Krishi Mitra - Every Farmer's Digital Assistant <br />
          In collaboration with the Ministry of Agriculture, Government of India
        </p>
        <div className="language-buttons">
          {[
            { code: "hi", label: "हिंदी" },
            { code: "en", label: "English" },
            { code: "ml", label: "മലയാളം" },
          ].map((l) => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className={`lang-button ${lang === l.code ? 'active' : ''}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </footer>
      
      <style jsx>{`
        .market-app {
          background-color: #f0f8f0;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          width: 100%;
        }
        
        .header {
          font-size: 32px;
          font-weight: bold;
          color: #2e7d32;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          border-bottom: 3px solid #4caf50;
          padding-bottom: 15px;
        }
        
        .location-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: white;
          border-radius: 12px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          padding: 16px;
          margin-bottom: 20px;
        }
        
        .location-text {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #374151;
          font-size: 18px;
          margin: 0;
        }
        
        .location-icon {
          width: 24px;
          height: 24px;
          color: #4caf50;
        }
        
        .location-button {
          padding: 10px 20px;
          border-radius: 50px;
          background-color: #e8f5e9;
          color: #2e7d32;
          border: none;
          font-weight: 600;
          cursor: pointer;
          font-size: 16px;
          transition: background-color 0.3s;
        }
        
        .location-button:hover {
          background-color: #c8e6c9;
        }
        
        .search-container {
          position: relative;
          margin-bottom: 30px;
        }
        
        .search-icon-container {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 15px;
          display: flex;
          align-items: center;
          pointer-events: none;
        }
        
        .search-icon {
          height: 22px;
          width: 22px;
          color: #9ca3af;
        }
        
        .search-input {
          display: block;
          width: 100%;
          padding: 16px 16px 16px 50px;
          border: 2px solid #d1d5db;
          border-radius: 12px;
          background-color: white;
          font-size: 18px;
          transition: border-color 0.3s;
        }
        
        .search-input:focus {
          outline: none;
          border-color: #4caf50;
          box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.2);
        }
        
        .loading, .no-data {
          text-align: center;
          padding: 40px;
          font-size: 20px;
          color: #6b7280;
        }
        
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }
        
        .product-card {
          background-color: white;
          border-radius: 16px;
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: transform 0.3s, box-shadow 0.3s;
          height: 280px;
          justify-content: space-between;
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 20px rgba(0, 0, 0, 0.15);
        }
        
        .product-image {
          font-size: 60px;
          margin-bottom: 15px;
        }
        
        .product-info {
          margin-bottom: 15px;
          width: 100%;
        }
        
        .product-name {
          font-size: 22px;
          font-weight: 700;
          color: #1f2937;
          margin: 0 0 8px 0;
        }
        
        .product-variety {
          font-size: 16px;
          color: #6b7280;
          margin: 0;
        }
        
        .price-info {
          width: 100%;
        }
        
        .product-price {
          font-size: 24px;
          font-weight: 800;
          color: #2e7d32;
          margin: 0 0 8px 0;
        }
        
        .price-change {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          font-size: 16px;
          margin: 0;
        }
        
        .price-up {
          color: #2563eb;
        }
        
        .price-down {
          color: #dc2626;
        }
        
        .change-icon {
          width: 18px;
          height: 18px;
        }
        
        .app-footer {
          background-color: #2e7d32;
          color: white;
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
        
        .footer-text {
          text-align: center;
          font-size: 16px;
          margin: 0;
          line-height: 1.5;
        }
        
        .language-buttons {
          display: flex;
          gap: 12px;
        }
        
        .lang-button {
          padding: 10px 20px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: all 0.3s;
        }
        
        .lang-button.active {
          background-color: white;
          color: #2e7d32;
        }
        
        .lang-button:not(.active) {
          background-color: #4caf50;
          color: white;
        }
        
        .lang-button:hover:not(.active) {
          background-color: #81c784;
        }
        
        @media (min-width: 768px) {
          .app-footer {
            flex-direction: row;
            justify-content: space-between;
          }
        }
      `}</style>
    </div>
  );
}

// Fallback data
const fallbackData = [
  { name: "Tomato", variety: "Hybrid", price: 40, unit: "kg", change: 5 },
  { name: "Onion", variety: "Nashik Red", price: 30, unit: "kg", change: -2 },
  { name: "Potato", variety: "Desi", price: 25, unit: "kg", change: 3 },
  { name: "Brinjal", variety: "Purple", price: 35, unit: "kg", change: 4 },
  { name: "Cabbage", variety: "Green", price: 20, unit: "kg", change: -1 },
  { name: "Cauliflower", variety: null, price: 30, unit: "kg", change: 2 },
  { name: "Carrot", variety: "Orange", price: 50, unit: "kg", change: 7 },
  { name: "Lady Finger", variety: null, price: 45, unit: "kg", change: 3 },
  { name: "Cucumber", variety: "Green", price: 25, unit: "kg", change: -2 },
  { name: "Spinach", variety: "Palak", price: 20, unit: "kg", change: 1 },
  { name: "Banana", variety: "Nendran", price: 52, unit: "kg", change: 5 },
  { name: "Apple", variety: "Kashmiri", price: 120, unit: "kg", change: -10 },
  { name: "Orange", variety: "Nagpur", price: 80, unit: "kg", change: 5 },
  { name: "Mango", variety: "Alphonso", price: 150, unit: "kg", change: 20 },
  { name: "Paddy", variety: "Jaya", price: 28, unit: "kg", change: 2 },
  { name: "Coconut", variety: null, price: 35, unit: "piece", change: 3 },
  { name: "Grapes", variety: "Green", price: 90, unit: "kg", change: -5 },
  { name: "Pomegranate", variety: null, price: 110, unit: "kg", change: 8 },
  { name: "Watermelon", variety: null, price: 25, unit: "kg", change: -3 },
  { name: "Papaya", variety: "Red Lady", price: 30, unit: "kg", change: 2 },
];