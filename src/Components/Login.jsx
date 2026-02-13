import { useState } from "react";
import "../Components/Login.css";
import loginImg from "../assets/login.png";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Login() {
  const [mobileNum, setMobileNum] = useState("");
  const [role, setRole] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  const [mobileNumValidation, setMobileNumValidation] = useState("");
  const [roleValidation, setRoleValidation] = useState("");
  const [otpValidation, setOtpValidation] = useState("");
  
  // Added missing loading state
  const [loading, setLoading] = useState(false); 

  const navigate = useNavigate();

 
  const handleGenerateOtp = (e) => {
    e.preventDefault();
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);
    alert("Your OTP is: " + newOtp);
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMobileNumValidation("");
    setRoleValidation("");
    setOtpValidation("");

    let isValid = true;

    if (!mobileNum) {
      setMobileNumValidation("* Enter mobile number");
      isValid = false;
    }

    if (!role) {
      setRoleValidation("* Select a role");
      isValid = false;
    }

    if (!otp) {
      setOtpValidation("* Enter OTP");
      isValid = false;
    }

    if (otp !== generatedOtp) {
      setOtpValidation("* OTP does not match");
      isValid = false;
    }

    if (!isValid) return;

    const formData = { 
      mobileNumber: mobileNum, 
      role, 
      otp, 
      createdAt: new Date().toString() 
    };

    try {
      setLoading(true);
      const res = await fetch("https://696e0696d7bacd2dd715749c.mockapi.io/exploreData/user");
      const users = await res.json();

      const existingUser = users?.find(
        (user) => user.mobileNumber === mobileNum 
        && user.role === role
      );

      if (existingUser) {
        toast.success("Login successfully");
        setTimeout(() => {
          localStorage.setItem("loginData", JSON.stringify(existingUser));
          navigate("/");
        }, 2000);
      } else {
        const url = 'https://696b1d8d624d7ddccaa04909.mockapi.io/users';
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          toast.error("Invalid Request");
          return;
        }

        const data = await response.json();
        toast.success("Login successfully (New User)");
        setTimeout(() => {
          localStorage.setItem("loginData", JSON.stringify(data));
          navigate("/");
        }, 2000);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-main">
      <div className="login-left">
        <img className="login-img" src={loginImg} alt="Login" />
      </div>

      <form className="login-right" onSubmit={handleSubmit}>
        <h1>Hello Again 👋</h1>
        <p>Welcome back, let's get started!</p>

        <input
          type="text"
          placeholder="Mobile Number"
          maxLength={10}
          value={mobileNum}
          onChange={(e) => setMobileNum(e.target.value)}
          className="login-text"
        />
        {mobileNumValidation && <p className="error">{mobileNumValidation}</p>}

        <select
          className="login-text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="User">User</option>
          <option value="Admin">Admin</option>
        </select>
        {roleValidation && <p className="error">{roleValidation}</p>}

        {/* Changed onClick to handleGenerateOtp as it was incorrectly calling handleSubmit */}
        <button type="button" className="login-btn" onClick={handleGenerateOtp}>
          Generate OTP
        </button>

        <input
          type="text"
          placeholder="Enter OTP"
          maxLength={4}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="login-text"
        />
        {otpValidation && <p className="error">{otpValidation}</p>}

        <button type="submit" className="login-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;