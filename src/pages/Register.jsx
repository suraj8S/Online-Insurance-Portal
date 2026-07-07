import { Link } from "react-router-dom";

function Register() {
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
        <div className="col-md-6">

          <div className="card shadow-lg border-0 rounded-4 p-4">

            <div className="text-center mb-4">
              <h2 className="text-primary fw-bold">
                Create Account
              </h2>

              <p className="text-muted">
                Join Insurance Portal
              </p>
            </div>

            <form>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Name"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Phone"
                  />
                </div>

              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter Email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Enter Address"
                ></textarea>
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Password"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm Password"
                  />
                </div>

              </div>

              <button className="btn btn-primary w-100">
                Register
              </button>

            </form>

            <div className="text-center mt-3">

              Already have an account?

              <Link to="/login" className="ms-2">
                Login
              </Link>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;