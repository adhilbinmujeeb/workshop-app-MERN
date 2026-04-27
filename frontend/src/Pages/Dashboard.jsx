import { useEffect, useState } from "react";
import WorkshopCard from "../Components/WorkshopCard";
import AiImage from "../Assets/Ai.jpg";
import CyberImage from "../Assets/Cyber.jpg";
import WebImage from "../Assets/Web.jpg";
import DataScienceImage from "../Assets/Data.jpg";
import CloudComputingImage from "../Assets/Cloud.jpg";
import MobileAppDevelopmentImage from "../Assets/Mob_App.jpg";
import { getMyRegisteredWorkshops } from "../services/api";

const imageByTitle = {
  "AI Workshop": AiImage,
  "Cyber Security": CyberImage,
  "Web Development": WebImage,
  "Data Science": DataScienceImage,
  "Cloud Computing": CloudComputingImage,
  "Mobile App Development": MobileAppDevelopmentImage,
};

export default function Dashboard() {
  const [registeredWorkshops, setRegisteredWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRegistrations = async () => {
      try {
        const data = await getMyRegisteredWorkshops();
        setRegisteredWorkshops(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadRegistrations();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Registered Workshops</h2>

      {loading && <p className="text-muted">Loading registrations...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && registeredWorkshops.length === 0 ? (
        <p className="text-muted">No workshops registered yet.</p>
      ) : null}

      {!loading && !error && registeredWorkshops.length > 0 && (
        <div className="row g-4">
          {registeredWorkshops.map((w) => (
            <div className="col-md-4" key={w._id}>
              <WorkshopCard {...w} image={imageByTitle[w.title] || AiImage} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
