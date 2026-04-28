import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { FiMail, FiLock, FiUser, FiArrowRight, FiLoader } from 'react-icons/fi';
import 'react-toastify/dist/ReactToastify.css';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // signup = false means "Create Account", signup = true means "Login"
    const [signup, setSignUp] = useState(false); 
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const onHandleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;

        setLoading(true);
        const endpoint = signup ? 'login' : 'signup';
        
        // Prepare payload: only send name if we are signing up
        const payload = signup ? { email, password } : { name, email, password };

        try {
            const res = await axios.post(`http://localhost:5000/userAuth/${endpoint}`, payload);

            toast.success(`🎉 ${signup ? 'Welcome Back!' : 'Account Created!'}`, {
                transition: Bounce,
            });

            localStorage.setItem('token', res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            
            setTimeout(() => navigate('/'), 2000);

        } catch (error) {
            const errMsg = error.response?.data?.message || 'Authentication failed';
            toast.error(errMsg, { transition: Bounce });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <ToastContainer />
            
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-white">
                {/* Header Decoration */}
                <div className="bg-blue-600 p-8 text-center text-white">
                    <h2 className="text-3xl font-black mb-2">
                        {signup ? 'Welcome Back' : 'Get Started'}
                    </h2>
                    <p className="text-blue-100 text-sm">
                        {signup ? 'Enter your details to access your account' : 'Create an account to start shopping'}
                    </p>
                </div>

                <form className="p-8 space-y-5" onSubmit={onHandleSubmit}>
                    {/* Name Field - Only shows if NOT in login mode */}
                    {!signup && (
                        <div className="space-y-1 animate-fadeIn">
                            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Full Name</label>
                            <div className="relative">
                                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition"
                                    required={!signup}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {/* Email Field */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Email Address</label>
                        <div className="relative">
                            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="email"
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Password</label>
                        <div className="relative">
                            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="password"
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Action Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all transform active:scale-95 flex items-center justify-center cursor-pointer gap-2 mt-4"
                    >
                        {loading ? (
                            <FiLoader className="animate-spin" />
                        ) : (
                            <>
                                {signup ? 'Login' : 'Create Account'}
                            </>
                        )}
                    </button>

                    {/* Toggle Switch */}
                    <div className="text-center mt-6">
                        <p className="text-gray-500 text-sm">
                            {signup ? "Don't have an account?" : "Already have an account?"}
                            <span 
                                onClick={() => {
                                    setSignUp(!signup);
                                    setName(''); // Clear name when switching
                                }} 
                                className="text-blue-600 font-bold ml-1 cursor-pointer hover:underline"
                            >
                                {signup ? 'Sign Up' : 'Log In'}
                            </span>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;