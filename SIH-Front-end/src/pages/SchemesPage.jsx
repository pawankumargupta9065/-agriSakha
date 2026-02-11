import { useEffect, useState } from "react";

export default function SchemesPage() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/api/schemes")
      .then((res) => res.json())
      .then((data) => {
        setSchemes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching schemes:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-4">Loading schemes...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-green-700 mb-4">
        Government Schemes
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {schemes.map((scheme) => (
          <div
            key={scheme._id}
            className="p-5 bg-white shadow rounded-2xl border border-gray-200"
          >
            <h3 className="font-semibold text-lg">{scheme.name}</h3>
            <p className="text-gray-700">{scheme.description}</p>
            <p className="mt-2">
              <strong>Benefit:</strong> {scheme.benefit}
            </p>
            <p>
              <strong>Eligibility:</strong> {scheme.eligibility}
            </p>
            <p>
              <strong>Location:</strong> {scheme.location}
            </p>
            <a
              href={scheme.applyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700"
            >
              Apply Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
