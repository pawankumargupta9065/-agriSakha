import { useEffect, useState } from "react";
import api from "../api/axios";
import { Calendar, Filter, Search, RefreshCw, AlertTriangle, Thermometer, Droplets, Bug } from "lucide-react";

export default function DiseaseHistory() {
  const [diseaseData, setDiseaseData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedCrop, setSelectedCrop] = useState("all");
  const [selectedDisease, setSelectedDisease] = useState("all");
  const [stats, setStats] = useState({
    totalCases: 0,
    resolvedCases: 0,
    commonDisease: "",
    mostAffectedCrop: ""
  });

  // Fetch data from API
  const fetchDiseaseData = async () => {
    try {
      const res = await api.get("/crop-disease-history");
      setDiseaseData(res.data);
      setFilteredData(res.data);
      calculateStats(res.data);
    } catch (err) {
      console.error("API Error:", err);
      // Fallback to sample data if API fails
      setDiseaseData(sampleData);
      setFilteredData(sampleData);
      calculateStats(sampleData);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Calculate statistics
  const calculateStats = (data) => {
    const totalCases = data.length;
    const resolvedCases = data.filter(item => item.status === "resolved").length;
    
    // Find most common disease
    const diseaseCount = {};
    data.forEach(item => {
      diseaseCount[item.diseaseName] = (diseaseCount[item.diseaseName] || 0) + 1;
    });
    const commonDisease = Object.keys(diseaseCount).reduce((a, b) => 
      diseaseCount[a] > diseaseCount[b] ? a : b, "");
    
    // Find most affected crop
    const cropCount = {};
    data.forEach(item => {
      cropCount[item.cropName] = (cropCount[item.cropName] || 0) + 1;
    });
    const mostAffectedCrop = Object.keys(cropCount).reduce((a, b) => 
      cropCount[a] > cropCount[b] ? a : b, "");
    
    setStats({
      totalCases,
      resolvedCases,
      commonDisease,
      mostAffectedCrop
    });
  };

  // Refresh data
  const handleRefresh = () => {
    setRefreshing(true);
    fetchDiseaseData();
  };

  useEffect(() => {
    fetchDiseaseData();
  }, []);

  // Apply filters whenever filters or data change
  useEffect(() => {
    let filtered = diseaseData;
    
    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.diseaseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.symptoms.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply year filter
    if (selectedYear !== "all") {
      filtered = filtered.filter(item => item.year === parseInt(selectedYear));
    }
    
    // Apply crop filter
    if (selectedCrop !== "all") {
      filtered = filtered.filter(item => item.cropName === selectedCrop);
    }
    
    // Apply disease filter
    if (selectedDisease !== "all") {
      filtered = filtered.filter(item => item.diseaseName === selectedDisease);
    }
    
    setFilteredData(filtered);
    calculateStats(filtered);
  }, [searchQuery, selectedYear, selectedCrop, selectedDisease, diseaseData]);

  // Get unique values for filters
  const years = [...new Set(diseaseData.map(item => item.year))].sort((a, b) => b - a);
  const crops = [...new Set(diseaseData.map(item => item.cropName))];
  const diseases = [...new Set(diseaseData.map(item => item.diseaseName))];

  // Get icon for disease type
  const getDiseaseIcon = (type) => {
    switch(type) {
      case "fungal": return <Droplets className="h-5 w-5 text-blue-500" />;
      case "bacterial": return <Thermometer className="h-5 w-5 text-red-500" />;
      case "viral": return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case "pest": return <Bug className="h-5 w-5 text-green-500" />;
      default: return <AlertTriangle className="h-5 w-5 text-gray-500" />;
    }
  };

  // Get severity color
  const getSeverityColor = (severity) => {
    switch(severity) {
      case "low": return "bg-green-100 text-green-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "high": return "bg-orange-100 text-orange-800";
      case "critical": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case "resolved": return "bg-green-100 text-green-800";
      case "ongoing": return "bg-blue-100 text-blue-800";
      case "recurring": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="h-8 w-8 text-red-600" />
          <h1 className="text-2xl md:text-3xl font-bold text-red-800">
            फसल बीमारी इतिहास (Crop Disease History)
          </h1>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="ml-auto flex items-center gap-2 px-4 py-2 bg-red-100 text-red-800 rounded-lg hover:bg-red-200 disabled:opacity-50"
          >
            <RefreshCw className={`h-5 w-5 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-md p-4 md:p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="फसल, बीमारी या लक्षण खोजें..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>
            
            <div className="flex gap-2">
              <select 
                value={selectedYear} 
                onChange={(e) => setSelectedYear(e.target.value)}
                className="flex-1 px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="all">सभी वर्ष</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>

              <select 
                value={selectedCrop} 
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="flex-1 px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="all">सभी फसलें</option>
                {crops.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>

              <select 
                value={selectedDisease} 
                onChange={(e) => setSelectedDisease(e.target.value)}
                className="flex-1 px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="all">सभी बीमारियां</option>
                {diseases.map(disease => (
                  <option key={disease} value={disease}>{disease}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-600">
              {filteredData.length} रिकॉर्ड मिले
            </p>
          </div>
        </div>

        {/* Statistics */}
        {!loading && filteredData.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-md p-4 flex items-center">
              <div className="bg-red-100 p-3 rounded-lg mr-4">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">कुल बीमारी केस</p>
                <p className="text-xl font-bold text-red-800">{stats.totalCases}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4 flex items-center">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <AlertTriangle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">हल हुए केस</p>
                <p className="text-xl font-bold text-green-800">{stats.resolvedCases}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4 flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <AlertTriangle className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">सामान्य बीमारी</p>
                <p className="text-xl font-bold text-blue-800">{stats.commonDisease}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4 flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg mr-4">
                <AlertTriangle className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">सबसे प्रभावित फसल</p>
                <p className="text-xl font-bold text-purple-800">{stats.mostAffectedCrop}</p>
              </div>
            </div>
          </div>
        )}

        {/* Disease Data */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
          </div>
        ) : filteredData.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-500 text-lg">कोई बीमारी रिकॉर्ड उपलब्ध नहीं है</p>
            <button 
              onClick={() => {
                setSearchQuery("");
                setSelectedYear("all");
                setSelectedCrop("all");
                setSelectedDisease("all");
              }}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              सभी फिल्टर हटाएं
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {filteredData.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        {getDiseaseIcon(item.diseaseType)}
                        <h3 className="text-xl font-bold text-gray-800">{item.cropName} - {item.diseaseName}</h3>
                      </div>
                      <p className="text-gray-500">{item.variety}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(item.severity)}`}>
                        {item.severity === "low" ? "कम" : 
                         item.severity === "medium" ? "मध्यम" : 
                         item.severity === "high" ? "उच्च" : "गंभीर"}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                        {item.status === "resolved" ? "हल हुआ" : 
                         item.status === "ongoing" ? "चल रहा" : "बार-बार"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">लक्षण (Symptoms):</h4>
                      <p className="text-gray-600">{item.symptoms}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">उपचार (Treatment):</h4>
                      <p className="text-gray-600">{item.treatment}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-sm text-gray-600">वर्ष (Year)</p>
                      <p className="font-medium">{item.year}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">मौसम (Season)</p>
                      <p className="font-medium">{item.season}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">क्षेत्र (Area)</p>
                      <p className="font-medium">{item.area} एकड़</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">प्रभाव (%)</p>
                      <p className="font-medium">{item.affectedPercentage}%</p>
                    </div>
                  </div>
                  
                  {item.notes && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-700 mb-2">नोट्स (Notes):</h4>
                      <p className="text-gray-600">{item.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Sample data
const sampleData = [
  {
    cropName: "गेहूं",
    variety: "कल्याण सोना",
    diseaseName: "किट्ट रोग (Rust Disease)",
    diseaseType: "fungal",
    symptoms: "पत्तियों पर नारंगी-भूरे रंग के धब्बे, पत्तियों का सूखना",
    treatment: "रिडोमिल गोल्ड या मैन्कोजेब का छिड़काव, प्रतिरोधी किस्मों का उपयोग",
    year: 2023,
    season: "रबी",
    area: 2.5,
    affectedPercentage: 15,
    severity: "medium",
    status: "resolved",
    notes: "समय पर उपचार से नुकसान कम हुआ"
  },
  {
    cropName: "धान",
    variety: "बासमती",
    diseaseName: "झोंका रोग (Blast Disease)",
    diseaseType: "fungal",
    symptoms: "पत्तियों पर हीरे के आकार के धब्बे, दानों का खाली होना",
    treatment: "ट्राइसाइक्लाजोल या कार्बेंडाजिम का छिड़काव",
    year: 2023,
    season: "खरीफ",
    area: 3,
    affectedPercentage: 25,
    severity: "high",
    status: "resolved",
    notes: "बारिश के मौसम में अधिक फैलाव"
  },
  {
    cropName: "मक्का",
    variety: "संकर",
    diseaseName: "तुलासिता रोग (Downy Mildew)",
    diseaseType: "fungal",
    symptoms: "पत्तियों पर सफेद पाउडर जैसा दिखना, पौधों का बौना रह जाना",
    treatment: "मेटालैक्सिल या मैन्कोजेब का छिड़काव",
    year: 2023,
    season: "खरीफ",
    area: 2,
    affectedPercentage: 10,
    severity: "low",
    status: "resolved"
  },
  {
    cropName: "टमाटर",
    variety: "हाइब्रिड",
    diseaseName: "शिथिलता रोग (Bacterial Wilt)",
    diseaseType: "bacterial",
    symptoms: "पौधों का मुरझाना और सूखना, तनों से सफेद स्राव",
    treatment: "स्ट्रेप्टोसाइक्लिन का उपयोग, फसल चक्र अपनाना",
    year: 2022,
    season: "खरीफ",
    area: 1,
    affectedPercentage: 40,
    severity: "critical",
    status: "resolved",
    notes: "मृदा उपचार आवश्यक है"
  },
  {
    cropName: "आलू",
    variety: "कुफरी",
    diseaseName: "झुलसा रोग (Late Blight)",
    diseaseType: "fungal",
    symptoms: "पत्तियों पर भूरे-काले धब्बे, कंदों का सड़ना",
    treatment: "मैन्कोजेब या क्लोरोथालोनिल का छिड़काव",
    year: 2022,
    season: "रबी",
    area: 1.5,
    affectedPercentage: 30,
    severity: "high",
    status: "resolved"
  },
  {
    cropName: "कपास",
    variety: "बीटी",
    diseaseName: "लाल सड़न रोग (Red Rot)",
    diseaseType: "fungal",
    symptoms: "तनों का लाल होना और सड़ना, पौधों का मुरझाना",
    treatment: "कार्बेंडाजिम का छिड़काव, प्रतिरोधी किस्मों का उपयोग",
    year: 2022,
    season: "खरीफ",
    area: 3.5,
    affectedPercentage: 20,
    severity: "medium",
    status: "resolved"
  },
  {
    cropName: "चना",
    variety: "देशी",
    diseaseName: "उकठा रोग (Wilt Disease)",
    diseaseType: "fungal",
    symptoms: "पौधों का अचानक मुरझाना और सूखना",
    treatment: "कार्बेंडाजिम से बीज उपचार, ट्राइकोडर्मा का उपयोग",
    year: 2023,
    season: "रबी",
    area: 2,
    affectedPercentage: 15,
    severity: "medium",
    status: "ongoing",
    notes: "मृदा जांच की आवश्यकता"
  },
  {
    cropName: "सोयाबीन",
    variety: "जेएस-335",
    diseaseName: "पीला मोज़ेक वायरस (Yellow Mosaic Virus)",
    diseaseType: "viral",
    symptoms: "पत्तियों पर पीले-हरे धब्बे, पौधों का बौनापन",
    treatment: "वायरस मुक्त बीज का उपयोग, सफेद मक्खी का नियंत्रण",
    year: 2023,
    season: "खरीफ",
    area: 3,
    affectedPercentage: 10,
    severity: "low",
    status: "resolved"
  }
];