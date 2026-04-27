import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AiImage from "../Assets/Ai.jpg";
import CyberImage from "../Assets/Cyber.jpg";
import WebImage from "../Assets/Web.jpg";
import DataScienceImage from "../Assets/Data.jpg";
import CloudComputingImage from "../Assets/Cloud.jpg";
import AppDevelopmentImage from "../Assets/Mob_App.jpg";
import { getWorkshopById, registerForWorkshop } from "../services/api";

const imageByTitle = {
  "AI Workshop": AiImage,
  "Cyber Security": CyberImage,
  "Web Development": WebImage,
  "Data Science": DataScienceImage,
  "Cloud Computing": CloudComputingImage,
  "Mobile App Development": AppDevelopmentImage,
};

export default function WorkshopDetails() {
  const { id } = useParams();
  const [workshop, setWorkshop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadWorkshop = async () => {
      try {
        const data = await getWorkshopById(id);
        setWorkshop(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadWorkshop();
  }, [id]);

  const registerWorkshop = async () => {
    setError("");
    setMessage("");

    try {
      const response = await registerForWorkshop(id);
      setMessage(response.message);
      if (response.workshop) {
        setWorkshop(response.workshop);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <h3 className="text-center mt-5">Loading workshop...</h3>;
  }

  if (!workshop) {
    return <h3 className="text-center mt-5">Workshop not found</h3>;
  }

  const remainingSeats = Math.max(
    (workshop.capacity || 0) - (workshop.registeredUsers?.length || 0),
    0
  );

  return (
    <div className="container mt-4 ">
      <div className="card shadow-lg bg-dark text-white">
        
        {/* Image */}
        <img
          src={imageByTitle[workshop.title] || AiImage}
          alt={workshop.title}
          className="card-img-top"
          style={{ height: "350px", objectFit: "cover" }}
        />

        {/* Content */}
        <div className="card-body bg-dark text-white">
          <h2 className="text-success fw-bold">
            {workshop.title}
          </h2>
          <p className="text-muted mt-3 ">
            {workshop.description}
          </p>

          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          {/* Extra info (optional) */}
          <ul className="list-group list-group-flush mt-3 ">
            <li className="list-group-item bg-dark text-white">Date: {new Date(workshop.date).toLocaleDateString()}</li>
            <li className="list-group-item bg-dark text-white">Location: {workshop.location}</li>
            <li className="list-group-item bg-dark text-white">Available Seats: {remainingSeats}</li>
          </ul>

          <button
          className="btn btn-success mt-4"
          onClick={registerWorkshop}
          disabled={remainingSeats === 0}
          >
          Register Now
          </button>
        </div>
        
      </div>
    </div>
    
  );
}
