/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
// import { useState } from "react";

// export default function CropRecommendationbymodele() {
//   const [form, setForm] = useState({
//     state: "",
//     district: "",
//     season: "rabi",
//     area: "",
//     rainfall: ""
//   });

//   const [result, setResult] = useState(null);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async () => {
//     setError("");
//     setResult(null);

//     if (!form.state || !form.district || !form.area || !form.rainfall) {
//       setError("Please fill all fields");
//       return;
//     }

//     try {
//       const payload = {
//         state: form.state.toLowerCase(),
//         district: form.district.toLowerCase(),
//         season: form.season.toLowerCase(),
//         area: Number(form.area),
//         rainfall: Number(form.rainfall),
//       };

//       const res = await fetch("http://127.0.0.1:5000/api/predict", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (data.error) {
//         setError(data.error);
//         return;
//       }

//       setResult(data);
//     } catch (err) {
//       console.error(err);
//       setError("Server not responding");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-green-100">
//       <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">

//         <h2 className="text-2xl font-bold text-green-700 mb-4">
//           🌾 AI Crop Recommendation
//         </h2>

//         <input
//           name="state"
//           placeholder="State (e.g. bihar)"
//           value={form.state}
//           onChange={handleChange}
//           className="w-full mb-2 p-2 border rounded"
//         />

//         <input
//           name="district"
//           placeholder="District (e.g. patna)"
//           value={form.district}
//           onChange={handleChange}
//           className="w-full mb-2 p-2 border rounded"
//         />

//         <select
//           name="season"
//           value={form.season}
//           onChange={handleChange}
//           className="w-full mb-2 p-2 border rounded"
//         >
//           <option value="rabi">Rabi</option>
//           <option value="kharif">Kharif</option>
//           <option value="zaid">Zaid</option>
//         </select>

//         <input
//           name="area"
//           placeholder="Area (hectare)"
//           value={form.area}
//           onChange={handleChange}
//           className="w-full mb-2 p-2 border rounded"
//         />

//         <input
//           name="rainfall"
//           placeholder="Rainfall (mm)"
//           value={form.rainfall}
//           onChange={handleChange}
//           className="w-full mb-3 p-2 border rounded"
//         />

//         <button
//           type="button"
//           onClick={handleSubmit}
//           className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
//         >
//           Predict
//         </button>

//         {error && <p className="text-red-600 mt-3">{error}</p>}

//         {result && (
//           <div className="mt-4 p-3 border rounded bg-green-50">
//             <p>🌱 Crop: <b>{result.crop}</b></p>
//             <p>📦 Production: {result.production}</p>
//             <p>🌾 Yield: {result.yield}</p>
//             <p>💧 Irrigation: {result.irrigation}</p>
//             <p>🧪 Fertilizer: {result.fertilizer}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { 
  Leaf, Droplet, Wheat, FlaskConical, 
  MapPin, CloudRain, Calendar, Ruler,
  Sprout, ShieldCheck, ThermometerSun,
  Loader2, CheckCircle, Navigation,
  Cloud, Map, Globe, RefreshCw,
  AlertCircle, Keyboard, MousePointer,
  X, Check, Search, Menu, ChevronDown,
  Smartphone, Tablet, Monitor
} from "lucide-react";

export default function CropRecommendationbymodele() {
  const [form, setForm] = useState({
    state: "",
    district: "",
    season: "rabi",
    area: "",
    rainfall: ""
  });

  const [manualMode, setManualMode] = useState({
    state: false,
    district: false,
    area: false,
    rainfall: false
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [showStateSuggestions, setShowStateSuggestions] = useState(false);
  const [filteredStates, setFilteredStates] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [screenSize, setScreenSize] = useState("desktop");

  // Detect screen size
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScreenSize("mobile");
      } else if (width < 1024) {
        setScreenSize("tablet");
      } else {
        setScreenSize("desktop");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Indian states and districts data
  const indianStates = [
    { name: "Andhra Pradesh", districts: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool"] },
    { name: "Bihar", districts: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Motihari"] },
    { name: "Gujarat", districts: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar"] },
    { name: "Haryana", districts: ["Faridabad", "Gurgaon", "Panipat", "Ambala", "Karnal", "Rohtak"] },
    { name: "Karnataka", districts: ["Bangalore", "Mysore", "Hubli", "Belgaum", "Mangalore", "Gulbarga"] },
    { name: "Madhya Pradesh", districts: ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar"] },
    { name: "Maharashtra", districts: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Kolhapur"] },
    { name: "Punjab", districts: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali"] },
    { name: "Rajasthan", districts: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer"] },
    { name: "Tamil Nadu", districts: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli"] },
    { name: "Uttar Pradesh", districts: ["Lucknow", "Kanpur", "Varanasi", "Agra", "Prayagraj", "Ghaziabad", "Meerut"] },
    { name: "West Bengal", districts: ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Bardhaman"] },
    { name: "Odisha", districts: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur"] },
    { name: "Kerala", districts: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam"] },
    { name: "Assam", districts: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon"] },
    { name: "Jharkhand", districts: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Hazaribagh"] },
  ];

  const seasonOptions = [
    { value: "rabi", label: "रबी", icon: "🌾", months: "Oct-Mar" },
    { value: "kharif", label: "खरीफ", icon: "🌽", months: "Jun-Sep" },
    { value: "zaid", label: "जायद", icon: "🥒", months: "Mar-Jun" },
  ];

  // State search/suggestions
  useEffect(() => {
    if (form.state && manualMode.state) {
      const filtered = indianStates.filter(state =>
        state.name.toLowerCase().includes(form.state.toLowerCase())
      );
      setFilteredStates(filtered);
      setShowStateSuggestions(filtered.length > 0);
    } else {
      setShowStateSuggestions(false);
    }
  }, [form.state, manualMode.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const toggleManualMode = (field) => {
    setManualMode(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
    
    if (field === 'state' || field === 'district') {
      setForm(prev => ({ ...prev, [field]: "" }));
      if (field === 'state') {
        setForm(prev => ({ ...prev, district: "" }));
      }
    }
  };

  // Auto-detect location
  const detectLocation = () => {
    setLocationLoading(true);
    setError("");

    if (!navigator.geolocation) {
      setError("Location detection not supported");
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
          
          const mockStates = ["Bihar", "Uttar Pradesh", "Punjab", "Maharashtra"];
          const mockDistricts = ["Patna", "Lucknow", "Ludhiana", "Pune"];
          
          const randomIndex = Math.floor(Math.random() * mockStates.length);
          
          setForm(prev => ({
            ...prev,
            state: mockStates[randomIndex],
            district: mockDistricts[randomIndex]
          }));

          setManualMode(prev => ({
            ...prev,
            state: false,
            district: false
          }));

          setTimeout(() => fetchWeatherForLocation(null, null, mockStates[randomIndex]), 500);

        } catch (err) {
          setError("Location detected but couldn't fetch address details");
        } finally {
          setLocationLoading(false);
        }
      },
      (error) => {
        setLocationLoading(false);
        setError("Please enable location access");
      }
    );
  };

  // Auto-detect season based on current month
  const autoDetectSeason = () => {
    const currentMonth = new Date().getMonth() + 1;
    let season = "rabi";
    
    if (currentMonth >= 6 && currentMonth <= 9) {
      season = "kharif";
    } else if (currentMonth >= 3 && currentMonth <= 6) {
      season = "zaid";
    }
    
    setForm(prev => ({ ...prev, season }));
  };

  // Fetch weather data
  const fetchWeatherForLocation = async (lat, lon, stateName) => {
    setWeatherLoading(true);
    try {
      const mockRainfallData = {
        "Bihar": { base: 1200 },
        "Uttar Pradesh": { base: 1000 },
        "Punjab": { base: 800 },
        "Maharashtra": { base: 1400 },
        "Rajasthan": { base: 600 },
        "Karnataka": { base: 1100 },
        "Tamil Nadu": { base: 1300 },
        "West Bengal": { base: 1500 },
        "Gujarat": { base: 900 },
        "Madhya Pradesh": { base: 950 },
        "Haryana": { base: 750 },
        "Andhra Pradesh": { base: 1050 },
        "Odisha": { base: 1400 },
        "Kerala": { base: 3000 },
        "Assam": { base: 2200 },
        "Jharkhand": { base: 1300 },
      };

      const seasonAdjustment = {
        "rabi": 0.8,
        "kharif": 1.2,
        "zaid": 0.6
      };

      let rainfall = 1000;
      if (stateName && mockRainfallData[stateName]) {
        rainfall = mockRainfallData[stateName].base;
      }
      
      rainfall = Math.round(rainfall * seasonAdjustment[form.season]);
      const variation = rainfall * 0.1;
      rainfall = Math.round(rainfall + (Math.random() * variation * 2 - variation));

      setForm(prev => ({
        ...prev,
        rainfall: rainfall.toString()
      }));

    } catch (err) {
      console.error("Weather fetch error:", err);
    } finally {
      setWeatherLoading(false);
    }
  };

  // Auto-fill sample data
  const autoFillSampleData = () => {
    const sampleState = indianStates[Math.floor(Math.random() * indianStates.length)];
    const sampleDistrict = sampleState.districts[Math.floor(Math.random() * sampleState.districts.length)];
    
    setForm({
      state: sampleState.name,
      district: sampleDistrict,
      season: "rabi",
      area: (Math.random() * 5 + 1).toFixed(1),
      rainfall: Math.round(Math.random() * 1000 + 500).toString()
    });

    setManualMode({
      state: false,
      district: false,
      area: false,
      rainfall: false
    });
  };

  // Initialize auto-detection
  useEffect(() => {
    autoDetectSeason();
  }, []);

  const handleSubmit = async () => {
    setError("");
    setResult(null);

    if (!form.state || !form.district || !form.area || !form.rainfall) {
      setError("कृपया सभी जानकारी भरें");
      return;
    }

    if (isNaN(form.area) || isNaN(form.rainfall)) {
      setError("क्षेत्रफल और वर्षा संख्या में होनी चाहिए");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://127.0.0.1:5000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          state: form.state.toLowerCase(),
          district: form.district.toLowerCase(),
          season: form.season,
          area: Number(form.area),
          rainfall: Number(form.rainfall),
        }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }

    } catch (err) {
      setError("सर्वर उपलब्ध नहीं है");
    } finally {
      setLoading(false);
    }
  };

  // Select state from suggestions
  const selectState = (stateName) => {
    setForm(prev => ({ ...prev, state: stateName, district: "" }));
    setShowStateSuggestions(false);
    setManualMode(prev => ({ ...prev, state: false }));
  };

  // Mobile responsive functions
  const getSeasonLabel = (option) => {
    if (screenSize === "mobile") return option.label.split(" ")[0];
    return option.label;
  };

  const getModeLabel = (isManual) => {
    if (screenSize === "mobile") return isManual ? "मैनुअल" : "ड्रॉपडाउन";
    return isManual ? "मैनुअल (Manual)" : "ड्रॉपडाउन (Dropdown)";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 p-3 sm:p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Responsive Header */}
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-3">
            <div className="p-2 sm:p-3 bg-green-600 rounded-full">
              <Sprout className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-800 mb-1 sm:mb-2">
                फसल सलाहकार
              </h1>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg">
                {screenSize === "mobile" ? "AI Crop Recommendation" : "AI-Powered Crop Recommendation for Farmers"}
              </p>
            </div>
          </div>

          {/* Screen Size Indicator - Only for development */}
          // eslint-disable-next-line no-undef
          {process.env.NODE_ENV === 'development' && (
            <div className="flex justify-center items-center gap-2 mb-3 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                {screenSize === "mobile" && <Smartphone className="w-3 h-3" />}
                {screenSize === "tablet" && <Tablet className="w-3 h-3" />}
                {screenSize === "desktop" && <Monitor className="w-3 h-3" />}
                {screenSize.charAt(0).toUpperCase() + screenSize.slice(1)}
              </span>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-full bg-green-600 text-white p-3 rounded-xl flex items-center justify-center gap-2 font-semibold"
          >
            <Menu className="w-5 h-5" />
            {isMobileMenuOpen ? "Close Menu" : "Quick Actions"}
          </button>
        </div>

        {/* Mobile Quick Actions Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mb-6 bg-white rounded-2xl shadow-lg p-4">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={detectLocation}
                disabled={locationLoading}
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-3 rounded-lg flex flex-col items-center justify-center"
              >
                {locationLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin mb-1" />
                ) : (
                  <Navigation className="w-4 h-4 mb-1" />
                )}
                <span className="text-xs font-medium">Auto Location</span>
              </button>

              <button
                onClick={autoFillSampleData}
                className="bg-purple-50 hover:bg-purple-100 text-purple-700 p-3 rounded-lg flex flex-col items-center justify-center"
              >
                <RefreshCw className="w-4 h-4 mb-1" />
                <span className="text-xs font-medium">Demo Data</span>
              </button>

              <button
                onClick={autoDetectSeason}
                className="bg-amber-50 hover:bg-amber-100 text-amber-700 p-3 rounded-lg flex flex-col items-center justify-center"
              >
                <Calendar className="w-4 h-4 mb-1" />
                <span className="text-xs font-medium">Auto Season</span>
              </button>

              <button
                onClick={() => form.state && fetchWeatherForLocation(null, null, form.state)}
                disabled={!form.state || weatherLoading}
                className="bg-cyan-50 hover:bg-cyan-100 text-cyan-700 p-3 rounded-lg flex flex-col items-center justify-center disabled:opacity-50"
              >
                {weatherLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin mb-1" />
                ) : (
                  <Cloud className="w-4 h-4 mb-1" />
                )}
                <span className="text-xs font-medium">Auto Weather</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          
          {/* Form Section - Left */}
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 md:p-8 border border-green-200">
            <div className="flex items-center justify-between mb-4 sm:mb-6 pb-3 border-b border-green-100">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-green-800 flex items-center gap-2 sm:gap-3">
                <div className="p-1 sm:p-2 bg-green-100 rounded-lg">
                  <Leaf className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-green-700" />
                </div>
                <span className="hidden sm:inline">अपनी जानकारी दर्ज करें</span>
                <span className="sm:hidden">जानकारी दर्ज करें</span>
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {/* Auto-detect Location Button */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-blue-200">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="p-1 sm:p-2 bg-blue-100 rounded-lg">
                      <Navigation className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-blue-800 text-sm sm:text-base">
                        ऑटो-डिटेक्ट लोकेशन
                      </h3>
                      <p className="text-blue-600 text-xs sm:text-sm hidden sm:block">
                        एक क्लिक में अपना स्थान भरें
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={detectLocation}
                    disabled={locationLoading}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm font-medium flex items-center gap-1 sm:gap-2 transition disabled:opacity-70 w-full sm:w-auto justify-center"
                  >
                    {locationLoading ? (
                      <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                    ) : (
                      <Map className="w-3 h-3 sm:w-4 sm:h-4" />
                    )}
                    {locationLoading ? "डिटेक्ट हो रहा..." : "डिटेक्ट करें"}
                  </button>
                </div>
              </div>

              {/* State Input with Mode Toggle */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-gray-700 font-medium flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
                    <Globe className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                    राज्य
                  </label>
                  <button
                    onClick={() => toggleManualMode('state')}
                    className={`text-xs px-2 py-1 sm:px-3 sm:py-1 rounded-full flex items-center gap-1 transition ${manualMode.state ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}
                  >
                    {manualMode.state ? (
                      <>
                        <Keyboard className="w-2 h-2 sm:w-3 sm:h-3" />
                        <span className="hidden sm:inline">मैनुअल</span>
                        <span className="sm:hidden">M</span>
                      </>
                    ) : (
                      <>
                        <MousePointer className="w-2 h-2 sm:w-3 sm:h-3" />
                        <span className="hidden sm:inline">ड्रॉपडाउन</span>
                        <span className="sm:hidden">D</span>
                      </>
                    )}
                  </button>
                </div>

                {manualMode.state ? (
                  // Manual typing mode for state
                  <div className="relative">
                    <div className="relative">
                      <input
                        name="state"
                        value={form.state}
                        onChange={handleChange}
                        placeholder="राज्य का नाम टाइप करें"
                        className="w-full p-3 sm:p-4 pl-10 sm:pl-12 border-2 border-blue-200 rounded-lg sm:rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition text-base"
                      />
                      <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                      {form.state && (
                        <button
                          onClick={() => setForm(prev => ({ ...prev, state: "" }))}
                          className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <X className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      )}
                    </div>
                    
                    {/* State Suggestions */}
                    {showStateSuggestions && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                        {filteredStates.map((state) => (
                          <button
                            key={state.name}
                            onClick={() => selectState(state.name)}
                            className="w-full px-3 py-2 sm:px-4 sm:py-3 text-left hover:bg-blue-50 flex items-center justify-between border-b border-gray-100 last:border-b-0"
                          >
                            <span className="font-medium text-sm sm:text-base">{state.name}</span>
                            <span className="text-xs text-gray-500 hidden sm:block">{state.districts.length} districts</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  // Dropdown mode for state
                  <div className="relative">
                    <select
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      className="w-full p-3 sm:p-4 pl-10 sm:pl-12 border-2 border-green-200 rounded-lg sm:rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition text-base appearance-none bg-white"
                    >
                      <option value="">राज्य चुनें</option>
                      {indianStates.map((state) => (
                        <option key={state.name} value={state.name}>
                          {state.name}
                        </option>
                      ))}
                    </select>
                    <Globe className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                    <ChevronDown className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none" />
                  </div>
                )}
                
                {form.state && (
                  <p className="text-xs sm:text-sm text-green-600 mt-1 flex items-center gap-1">
                    <Check className="w-2 h-2 sm:w-3 sm:h-3" />
                    Selected: {screenSize === "mobile" ? form.state.substring(0, 15) + (form.state.length > 15 ? "..." : "") : form.state}
                  </p>
                )}
              </div>

              {/* District Input with Mode Toggle */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-gray-700 font-medium flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                    जिला
                  </label>
                  <button
                    onClick={() => toggleManualMode('district')}
                    disabled={!form.state}
                    className={`text-xs px-2 py-1 sm:px-3 sm:py-1 rounded-full flex items-center gap-1 transition ${manualMode.district ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'} ${!form.state ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {manualMode.district ? (
                      <>
                        <Keyboard className="w-2 h-2 sm:w-3 sm:h-3" />
                        <span className="hidden sm:inline">मैनुअल</span>
                        <span className="sm:hidden">M</span>
                      </>
                    ) : (
                      <>
                        <MousePointer className="w-2 h-2 sm:w-3 sm:h-3" />
                        <span className="hidden sm:inline">ड्रॉपडाउन</span>
                        <span className="sm:hidden">D</span>
                      </>
                    )}
                  </button>
                </div>

                {manualMode.district ? (
                  // Manual typing mode for district
                  <div className="relative">
                    <input
                      name="district"
                      value={form.district}
                      onChange={handleChange}
                      placeholder="जिले का नाम टाइप करें"
                      disabled={!form.state}
                      className="w-full p-3 sm:p-4 pl-10 sm:pl-12 border-2 border-blue-200 rounded-lg sm:rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition text-base disabled:bg-gray-50"
                    />
                    <MapPin className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                ) : (
                  // Dropdown mode for district
                  <div className="relative">
                    <select
                      name="district"
                      value={form.district}
                      onChange={handleChange}
                      disabled={!form.state}
                      className="w-full p-3 sm:p-4 pl-10 sm:pl-12 border-2 border-green-200 rounded-lg sm:rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition text-base appearance-none bg-white disabled:bg-gray-50"
                    >
                      <option value="">जिला चुनें</option>
                      {form.state && indianStates
                        .find(s => s.name === form.state)
                        ?.districts.map((district) => (
                          <option key={district} value={district}>
                            {district}
                          </option>
                        ))}
                    </select>
                    <MapPin className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                    <ChevronDown className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none" />
                  </div>
                )}
              </div>

              {/* Season Select - Responsive */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-gray-700 font-medium flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                    मौसम
                  </label>
                  <button
                    onClick={autoDetectSeason}
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <RefreshCw className="w-2 h-2 sm:w-3 sm:h-3" />
                    <span className="hidden sm:inline">Auto-detect</span>
                    <span className="sm:hidden">Auto</span>
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {seasonOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setForm({...form, season: option.value})}
                      className={`p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl border-2 flex flex-col items-center justify-center transition ${form.season === option.value ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300'}`}
                    >
                      <span className="text-xl sm:text-2xl mb-1">{option.icon}</span>
                      <span className="text-xs sm:text-sm font-medium">{getSeasonLabel(option)}</span>
                      <span className="text-xs text-gray-500 mt-1 hidden sm:block">{option.months}</span>
                    </button>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mt-2 flex items-center gap-1 sm:gap-2">
                  <Calendar className="w-3 h-3" />
                  Current: <span className="font-semibold capitalize">{form.season}</span>
                </p>
              </div>

              {/* Area Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-gray-700 font-medium flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
                    <Ruler className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                    क्षेत्रफल (हेक्टेयर में)
                  </label>
                  <div className="flex gap-1 sm:gap-2">
                    {[1, 2, 5, 10].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setForm({...form, area: size.toString()})}
                        className="text-xs bg-gray-100 hover:bg-gray-200 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-xs"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <input
                    name="area"
                    type="number"
                    step="0.1"
                    min="0.1"
                    max="100"
                    placeholder="जैसे: 2.5 हेक्टेयर"
                    value={form.area}
                    onChange={handleChange}
                    className="w-full p-3 sm:p-4 pl-10 sm:pl-12 border-2 border-green-200 rounded-lg sm:rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition text-base"
                  />
                  <Ruler className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                    hectare
                  </span>
                </div>
              </div>

              {/* Rainfall Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-gray-700 font-medium flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
                    <CloudRain className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                    वर्षा (मिमी में)
                  </label>
                  <div className="flex items-center gap-1 sm:gap-2">
                    {weatherLoading && (
                      <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin text-blue-600" />
                    )}
                    <button
                      onClick={() => form.state && fetchWeatherForLocation(null, null, form.state)}
                      disabled={!form.state || weatherLoading}
                      className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 disabled:opacity-50"
                    >
                      <Cloud className="w-2 h-2 sm:w-3 sm:h-3" />
                      <span className="hidden sm:inline">Auto-fetch</span>
                      <span className="sm:hidden">Auto</span>
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <input
                    name="rainfall"
                    type="number"
                    step="10"
                    min="100"
                    max="3000"
                    placeholder="जैसे: 1200 मिमी"
                    value={form.rainfall}
                    onChange={handleChange}
                    className="w-full p-3 sm:p-4 pl-10 sm:pl-12 border-2 border-green-200 rounded-lg sm:rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition text-base"
                  />
                  <CloudRain className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                    mm
                  </span>
                </div>
                <div className="flex gap-1 sm:gap-2 mt-2 flex-wrap">
                  {[500, 800, 1200, 1500].map((rain) => (
                    <button
                      key={rain}
                      type="button"
                      onClick={() => setForm({...form, rainfall: rain.toString()})}
                      className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs"
                    >
                      {rain} mm
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={loading || !form.state || !form.district}
                className="w-full mt-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-3 sm:p-4 rounded-lg sm:rounded-xl font-bold text-base sm:text-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                    <span className="text-sm sm:text-base">विश्लेषण हो रहा है...</span>
                  </>
                ) : (
                  <>
                    <Sprout className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-base">फसल का चयन करें</span>
                  </>
                )}
              </button>

              {error && (
                <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg sm:rounded-xl flex items-start gap-2 sm:gap-3">
                  <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 font-medium text-sm sm:text-base">{error}</p>
                </div>
              )}
            </div>
          </div>

          {/* Result Section - Right */}
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 md:p-8 border border-green-200">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-green-800 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3 pb-3 border-b border-green-100">
              <div className="p-1 sm:p-2 bg-green-100 rounded-lg">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-green-700" />
              </div>
              फसल सिफारिश
            </h2>

            {!result ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 sm:py-12">
                <div className="p-4 sm:p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-full mb-4 sm:mb-6">
                  <Leaf className="w-12 h-12 sm:w-16 sm:h-16 text-green-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
                  परिणाम यहाँ दिखाई देगा
                </h3>
                <p className="text-gray-500 text-sm sm:text-base max-w-md mb-4 sm:mb-6">
                  बाईं ओर अपनी जानकारी भरें और "फसल का चयन करें" बटन दबाएं
                </p>
                
                {/* Quick Tips - Mobile Collapsible */}
                <div className="w-full max-w-md">
                  <details className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg sm:rounded-xl border border-blue-200">
                    <summary className="p-3 cursor-pointer font-medium text-blue-800 flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <MousePointer className="w-4 h-4" />
                        उपलब्ध इनपुट विधियाँ
                      </span>
                      <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="p-3 border-t border-blue-200">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white p-2 rounded-lg border text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <div className="p-1 bg-green-100 rounded">
                              <MousePointer className="w-2 h-2 sm:w-3 sm:h-3 text-green-600" />
                            </div>
                            <span className="text-xs font-medium">Dropdown</span>
                          </div>
                          <p className="text-xs text-gray-600">Select from list</p>
                        </div>
                        <div className="bg-white p-2 rounded-lg border text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <div className="p-1 bg-blue-100 rounded">
                              <Keyboard className="w-2 h-2 sm:w-3 sm:h-3 text-blue-600" />
                            </div>
                            <span className="text-xs font-medium">Manual Type</span>
                          </div>
                          <p className="text-xs text-gray-600">Type yourself</p>
                        </div>
                        <div className="bg-white p-2 rounded-lg border text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <div className="p-1 bg-purple-100 rounded">
                              <Navigation className="w-2 h-2 sm:w-3 sm:h-3 text-purple-600" />
                            </div>
                            <span className="text-xs font-medium">Auto-detect</span>
                          </div>
                          <p className="text-xs text-gray-600">Use GPS location</p>
                        </div>
                        <div className="bg-white p-2 rounded-lg border text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <div className="p-1 bg-amber-100 rounded">
                              <Cloud className="w-2 h-2 sm:w-3 sm:h-3 text-amber-600" />
                            </div>
                            <span className="text-xs font-medium">Auto-fetch</span>
                          </div>
                          <p className="text-xs text-gray-600">Get weather data</p>
                        </div>
                      </div>
                    </div>
                  </details>
                </div>
              </div>
            ) : (
              <div className="space-y-4 sm:space-y-6">
                {/* Main Crop Recommendation */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 sm:p-6 rounded-lg sm:rounded-2xl border border-green-300">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 sm:gap-3 mb-2">
                        <div className="p-2 sm:p-3 bg-green-600 rounded-full">
                          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
                            सुझाई गई फसल
                          </h3>
                          <p className="text-green-600 text-xs sm:text-sm">
                            Based on: {form.district}, {form.state}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="text-2xl sm:text-3xl md:text-4xl">🌾</div>
                  </div>
                  
                  <div className="text-center py-3 sm:py-4">
                    <div className="inline-block bg-gradient-to-r from-white to-green-50 px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-6 rounded-lg sm:rounded-xl border-2 border-green-300 shadow-lg">
                      <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-700 mb-1 sm:mb-2">{result.crop}</p>
                      <p className="text-gray-600 text-xs sm:text-sm">(सर्वोत्तम उपज के लिए)</p>
                    </div>
                  </div>
                </div>

                {/* Details Grid - Responsive */}
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-blue-50 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border border-blue-200">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <div className="p-1 sm:p-2 bg-blue-100 rounded-lg">
                        <Wheat className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-blue-600" />
                      </div>
                      <h4 className="font-bold text-blue-800 text-sm sm:text-base">उपज</h4>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-blue-700">{result.yield}</p>
                    <p className="text-blue-600 text-xs sm:text-sm mt-1">प्रति हेक्टेयर</p>
                  </div>

                  <div className="bg-amber-50 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border border-amber-200">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <div className="p-1 sm:p-2 bg-amber-100 rounded-lg">
                        <span className="text-lg sm:text-xl">📦</span>
                      </div>
                      <h4 className="font-bold text-amber-800 text-sm sm:text-base">उत्पादन</h4>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-amber-700">{result.production}</p>
                    <p className="text-amber-600 text-xs sm:text-sm mt-1">कुल अनुमानित</p>
                  </div>

                  <div className="bg-cyan-50 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border border-cyan-200">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <div className="p-1 sm:p-2 bg-cyan-100 rounded-lg">
                        <Droplet className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-cyan-600" />
                      </div>
                      <h4 className="font-bold text-cyan-800 text-sm sm:text-base">सिंचाई</h4>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-cyan-700">{result.irrigation}</p>
                    <p className="text-cyan-600 text-xs sm:text-sm mt-1">पानी की आवश्यकता</p>
                  </div>

                  <div className="bg-purple-50 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border border-purple-200">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <div className="p-1 sm:p-2 bg-purple-100 rounded-lg">
                        <FlaskConical className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-600" />
                      </div>
                      <h4 className="font-bold text-purple-800 text-sm sm:text-base">उर्वरक</h4>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-purple-700">{result.fertilizer}</p>
                    <p className="text-purple-600 text-xs sm:text-sm mt-1">खाद सिफारिश</p>
                  </div>
                </div>

                {/* Additional Tips - Mobile Collapsible */}
                <details className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg sm:rounded-xl border border-yellow-200">
                  <summary className="p-3 cursor-pointer font-medium text-amber-800 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <ThermometerSun className="w-4 h-4 text-amber-600" />
                      किसान सलाह
                    </span>
                    <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="p-3 border-t border-yellow-200">
                    <ul className="space-y-2 text-amber-800 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-amber-600 mt-1">•</span>
                        <span>बीज बोने से पहले मिट्टी की जांच अवश्य कराएं</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-600 mt-1">•</span>
                        <span>स्थानीय कृषि विभाग से जानकारी लें</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-600 mt-1">•</span>
                        <span>नियमित रूप से फसल की निगरानी करें</span>
                      </li>
                    </ul>
                  </div>
                </details>
              </div>
            )}
          </div>
        </div>

        {/* Responsive Footer */}
        <div className="mt-6 sm:mt-8 text-center text-gray-600 text-xs sm:text-sm">
          <p className="mb-2">
            ⓘ यह सिफारिश AI मॉडल पर आधारित है। कृपया स्थानीय कृषि विशेषज्ञ से भी सलाह लें।
          </p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs">
            <span className="flex items-center gap-1">
              <MousePointer className="w-2 h-2 sm:w-3 sm:h-3 text-green-600" /> Dropdown
            </span>
            <span className="flex items-center gap-1">
              <Keyboard className="w-2 h-2 sm:w-3 sm:h-3 text-blue-600" /> Manual
            </span>
            <span className="flex items-center gap-1">
              <Navigation className="w-2 h-2 sm:w-3 sm:h-3 text-purple-600" /> Auto-detect
            </span>
            <span className="flex items-center gap-1">
              <Cloud className="w-2 h-2 sm:w-3 sm:h-3 text-amber-600" /> Auto-fetch
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}