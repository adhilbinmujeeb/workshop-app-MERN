import { useEffect, useState } from "react";
import WorkshopCard from "../Components/WorkshopCard";
import AiImage from "../Assets/Ai.jpg";
import CyberImage from "../Assets/Cyber.jpg";
import WebImage from "../Assets/Web.jpg";
import DataScienceImage from "../Assets/Data.jpg";
import CloudComputingImage from "../Assets/Cloud.jpg";
import MobileAppDevelopmentImage from "../Assets/Mob_App.jpg";
import { getAllWorkshops } from "../services/api";

const imageByTitle = {
  "AI Workshop": AiImage,
  "Cyber Security": CyberImage,
  "Web Development": WebImage,
  "Data Science": DataScienceImage,
  "Cloud Computing": CloudComputingImage,
  "Mobile App Development": MobileAppDevelopmentImage,
};

export default function Home() {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadWorkshops = async () => {
      try {
        const data = await getAllWorkshops();
        setWorkshops(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadWorkshops();
  }, []);

  return (
    <div className="container mt-4 ">
      <h2 className="mb-4 text-center text-success fw-bold">
        Available Workshops
      </h2>

      {loading && <p className="text-center text-muted">Loading workshops...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="row g-4 ">
          {workshops.map((w) => (
            <div className="col-md-4 " key={w._id}>
              <WorkshopCard {...w} image={imageByTitle[w.title] || AiImage} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
