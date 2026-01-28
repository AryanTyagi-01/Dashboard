import { useNavigate } from "react-router-dom";

function Pagenotfound() {
  const navigate = useNavigate();

  return (
    <div className="found">
      <div className="notfound-card">
        <h1>404</h1>
        <h3>Page Not Found</h3>
        <p>Sorry, the page you are looking for does not exist.</p>

        <button
          className="dash-button"
          onClick={() => navigate("/Dashboard")}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Pagenotfound;
