import { Link } from "react-router-dom";

export default function WorkshopCard({ id, _id, title, desc, description, image }) {
  const workshopId = _id || id;
  const summary = desc || description;

  return (
    <div className="card shadow-sm mb-4 h-100 bg-dark text-white">
      <img
        src={image}
        className="card-img-top"
        alt={title}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column ">
        <h5 className="card-title text-success fw-bold">
          {title}
        </h5>

        <p className="card-text text-muted">
          {summary}
        </p>

        <Link to={`/workshop/${workshopId}`} className="mt-auto">
          <button className="btn btn-success w-100">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}
