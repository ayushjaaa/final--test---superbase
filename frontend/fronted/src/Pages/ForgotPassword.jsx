import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const sendOtp = async () => {
    if (!email.trim()) {
      setMessage("Please enter your email");
      return;
    }

    try {
      const res = await axiosInstance.post("/forgot-password", { email });


      setMessage(res.data.message);
      setTimeout(() => {
        navigate(`/reset-password/email=${email}`);
      }, 2000);
    } catch (err) {
 
      if (err.response?.status === 404) {
        setMessage("User with this email does not exist");
      } else {
        setMessage(err.response?.data?.message || "Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-2xl font-bold text-center mb-4">Forgot Password</h2>

        {message && <p className="text-center text-red-500 mb-2">{message}</p>}

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full rounded mb-3"
        />

        <button
          onClick={sendOtp}
          className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
        >
          Send OTP
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;
