import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); // Purana error saaf karein

    try {
      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

      const res = await axios.post(url, formData);

      if (isLogin) {
        // --- LOGIN LOGIC ---
        // Pehle check karein ki data sahi aaya hai
        if (res.data.user) {
          localStorage.setItem("jitm_user", JSON.stringify(res.data.user));
          localStorage.setItem("jitm_token", res.data.token);
          
          navigate("/");
          window.location.reload(); 
        } else {
          setError("User data not found from server.");
        }
      } else {
        // --- REGISTER LOGIC ---
        alert("Registration Successful! Now please Sign In.");
        setIsLogin(true); // Login mode mein switch karein
        setFormData({ ...formData, password: "" }); // Password reset karein security ke liye
      }
    } catch (err) {
      // Backend se aane wala asli error dikhayein
      setError(err.response?.data?.msg || "Connection Error: Check if Backend is running");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-4 bg-[#fcf8fa]">
      <div className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        
        {/* LEFT SIDE: BRANDING */}
        <div className="md:w-1/2 bg-gradient-to-br from-[#6449b0] via-[#8c2054] to-[#ec2c7f] p-10 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-10">
              <div className="bg-white p-2 rounded-lg text-[#8c2054]">
                <span className="text-2xl font-black">J</span>
              </div>
              <span className="text-xl font-bold tracking-tight uppercase">JITM Diagnostics</span>
            </div>
            <h2 className="text-4xl font-black mb-6 leading-tight">
              {isLogin ? "Welcome Back to Precision Care." : "Join the Future of Diagnostics."}
            </h2>
            <div className="space-y-5">
              {["Instant Access to Reports", "Secure Patient Dashboard", "Home Collection Tracking"].map((item, index) => (
                <div key={index} className="flex items-center gap-3 font-bold text-sm opacity-90">
                  <CheckCircle2 size={18} className="text-[#ec2c7f]" /> {item}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/20">
            <p className="text-[10px] uppercase tracking-[3px] font-bold opacity-60">Trusted by 10,000+ Patients</p>
          </div>
        </div>

        {/* RIGHT SIDE: FORM */}
        <div className="md:w-1/2 p-8 lg:p-14 bg-white">
          <div className="mb-8">
            <h3 className="text-2xl font-black text-[#6449b0]">{isLogin ? "Sign In" : "Create Account"}</h3>
            <p className="text-gray-400 text-sm font-bold mt-1">
              {isLogin ? "New to Jitm?" : "Already a member?"}
              <button
                type="button"
                onClick={() => { setIsLogin(!isLogin); setError(""); }}
                className="text-[#ec2c7f] ml-2 hover:underline transition-all"
              >
                {isLogin ? "Register here" : "Login here"}
              </button>
            </p>
          </div>

          {/* Error Message Display */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-600 text-[10px] font-black uppercase rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase ml-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input
                    type="text" required
                    placeholder="Enter your name"
                    className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ec2c7f]/20 focus:bg-white rounded-2xl py-3.5 px-12 text-sm font-bold outline-none transition-all"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input
                  type="email" required
                  placeholder="name@company.com"
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ec2c7f]/20 focus:bg-white rounded-2xl py-3.5 px-12 text-sm font-bold outline-none transition-all"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input
                  type={showPassword ? "text" : "password"} required
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-[#ec2c7f]/20 focus:bg-white rounded-2xl py-3.5 px-12 text-sm font-bold outline-none transition-all"
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6449b0]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#8c2054] hover:bg-[#6449b0] text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-[#8c2054]/20 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>{isLogin ? "SIGN IN" : "CREATE ACCOUNT"} <ArrowRight size={18} /></>
              )}
            </button>

            <div className="flex items-center gap-2 justify-center text-gray-400 font-bold text-[9px] mt-6">
              <ShieldCheck size={14} className="text-green-500" />
              SECURE 256-BIT ENCRYPTED LOGIN
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;