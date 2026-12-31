import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ClocheIcon } from "../components/Icons";

function Login() {
  const [credentials, setCredentials] = React.useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`${process.env.REACT_APP_API_URL}/api/loginuser`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });
    const json = await response.json();
    console.log(json);

    if (!json.success) {
      alert("Enter valid credentials");
    }
    if (json.success) {
      sessionStorage.setItem("userEmail", json.email);
      sessionStorage.setItem("authToken", json.authToken);
      if (json.name) {
        sessionStorage.setItem("userName", json.name);
      }
      console.log(sessionStorage.getItem("authToken"));
      navigate("/");
    }
  };
  const onChange = (event) => {
    setCredentials({ ...credentials, [event.target.name]: event.target.value });
  };
  return (
    <div className="gf-auth-page">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="card gf-auth-card">
          <div className="gf-auth-icon">
            <ClocheIcon size={30} />
          </div>
          <h2 className="gf-auth-title">Welcome Back</h2>
          <p className="text-center text-muted gf-auth-sub mb-4">
            Login to order your favorite food
          </p>

          <form onSubmit={handleSubmit}>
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
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-success gf-auth-submit">
                Login
              </button>

              <Link to="/createuser" className="btn gf-btn-ghost w-100 mt-2">
                I'm a New User
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
