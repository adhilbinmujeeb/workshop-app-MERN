export default function Form({ title }) {
  return (
    <div className="container mt-5">
      <div className="col-md-6 mx-auto">
        <form className="shadow p-4 rounded bg-light">
          <h3 className="mb-3 text-center">{title}</h3>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
            />
          </div>

          <button className="btn btn-success w-100">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}