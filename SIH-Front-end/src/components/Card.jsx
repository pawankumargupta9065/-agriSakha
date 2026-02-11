import React from "react";
import { Bug, CloudSun, IndianRupee, LineChart } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeatureCards() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

      {/* Pest Management */}
      <Link
        to="/CropRecommendation"
        className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 flex flex-col items-center text-center"
      >
        <div className="bg-green-100 p-4 rounded-full mb-4 group-hover:scale-110 transition">
          <Bug className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">
          Pest Management
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Detect & control crop diseases
        </p>
      </Link>

      {/* Season */}
      <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 flex flex-col items-center text-center cursor-pointer">
        <div className="bg-yellow-100 p-4 rounded-full mb-4 group-hover:scale-110 transition">
          <CloudSun className="w-10 h-10 text-yellow-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">
          Season
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Best crops for the season
        </p>
      </div>

      {/* Subsidy */}
      <Link
        to="/CropRecommendation"
        className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 flex flex-col items-center text-center"
      >
        <div className="bg-green-100 p-4 rounded-full mb-4 group-hover:scale-110 transition">
          <IndianRupee className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">
          Subsidy
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Government support schemes
        </p>
      </Link>

      {/* Market Price */}
      <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 flex flex-col items-center text-center cursor-pointer">
        <div className="bg-blue-100 p-4 rounded-full mb-4 group-hover:scale-110 transition">
          <LineChart className="w-10 h-10 text-blue-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">
          Market Price
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Live crop market prices
        </p>
      </div>

    </div>
  );
}
