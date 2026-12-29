import React  from "react";
import { Link, useNavigate } from "react-router-dom";
import { ClocheIcon } from "../components/Icons";

function Signup() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = React.useState({name: "", email: "", password: "",geolocation: ""});
  const handleSubmit = async(e) => {
    e.preventDefault();
    const response = await fetch(`${process.env.REACT_APP_API_URL}/api/createuser`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
        location: credentials.geolocation
      }),
    });
      const json = await response.json();
      console.log(json);

      if (!json.success) {
  alert("Enter valid credentials");
} else {
  alert("Signup Successful!");
  navigate("/login");
}
    }
    const onChange = (event) => {
      setCredentials({...credentials, [event.target.name]: event.target.value})
    };

  return (
    <div className="gf-auth-page">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="card gf-auth-card">
          <div className="gf-auth-icon">
            <ClocheIcon size={30} />
          </div>
          <h2 className="gf-auth-title">Create Account</h2>
          <p className="text-center text-muted gf-auth-sub mb-4">
            Join GoFood and start ordering
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={credentials.name}
                onChange={onChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Email Address
              </label>
              <input
                type="email"
                className="form-control"
                id="exampleInputEmail1"
                name="email"
                value={credentials.email}
                onChange={onChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="exampleInputPassword1"
                name="password"
                value={credentials.password}
                onChange={onChange}
                placeholder="Enter password"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="exampleInputGeolocation" className="form-label">
                Location
              </label>
              <input
                type="text"
                className="form-control"
                id="exampleInputGeolocation"
                name="geolocation"
                value={credentials.geolocation}
                onChange={onChange}
                placeholder="Enter your location"
                required
              />
            </div>

            <div className="d-grid gap-2 mt-4">
              <button type="submit" className="btn btn-success gf-auth-submit">
                Create Account
              </button>

              <Link to="/login" className="btn gf-btn-ghost w-100 mt-2">
                Already have an account? Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
