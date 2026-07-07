import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();

  // Temporary login (until backend is connected)
  localStorage.setItem("token", "insurance-token");
  localStorage.setItem("user", "Suraj");

  // Redirect to Dashboard
  navigate("/dashboard");
};

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #2563eb, #60a5fa)",
      }}
    >
      <div
        className="row justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="col-md-5">

          <div className="card shadow-lg border-0 rounded-4 p-4">

            <div className="text-center mb-4">
              <h2 className="fw-bold text-primary">
                Insurance Portal
              </h2>

              <p className="text-muted">
                Login to your account
              </p>
            </div>

            <form onSubmit={handleLogin}>

              <div className="mb-3">
                <label className="form-label">
                  Email Address
                </label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="d-flex justify-content-between mb-3">

                <div>
                  <input type="checkbox" /> Remember Me
                </div>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>

              </div>

              <button
                className="btn btn-primary w-100"
                type="submit"
              >
                Login
              </button>

            </form>

            <div className="text-center mt-4">
              Don't have an account?{" "}
              <Link to="/register">
                Register
              </Link>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;