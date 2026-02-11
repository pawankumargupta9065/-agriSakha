import axios from "axios";

export const getDoctors = async (req, res) => {
  try {
    const { lat, lon, radius = 2000 } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: "Missing lat/lon" });

    const query = `
      [out:json][timeout:25];
      (
        node(around:${radius},${lat},${lon})[amenity=doctors];
        node(around:${radius},${lat},${lon})[healthcare=doctor];
        node(around:${radius},${lat},${lon})[amenity=clinic];
        node(around:${radius},${lat},${lon})[amenity=hospital];
      );
      out center tags;
    `;
    const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(
      query
    )}`;
    const { data } = await axios.get(url);

    const doctors = data.elements.map((el) => ({
      id: `${el.type}/${el.id}`,
      name: el.tags?.name || "Unnamed Doctor",
      phone: el.tags?.phone || el.tags?.["contact:phone"] || "",
      address: [el.tags?.["addr:housenumber"], el.tags?.["addr:street"], el.tags?.["addr:city"]]
        .filter(Boolean)
        .join(", "),
      lat: el.lat || el.center?.lat,
      lon: el.lon || el.center?.lon,
    }));

    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: "Doctor fetch failed" });
  }
};
