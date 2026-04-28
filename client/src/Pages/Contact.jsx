import axios from 'axios';
import React, { useState } from 'react';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { FiSend, FiMapPin, FiMail, FiPhone, FiClock, FiUser, FiLoader } from 'react-icons/fi';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const currentDateTime = new Date().toISOString();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`http://localhost:5000/usercontact/post-message`, {
        name,
        email,
        message,
        createdAt: currentDateTime
      });
      console.log(res);
      // Show first toast
      toast.success(`🎉 Message delivered successfully!`, {
        position: 'top-right',
        autoClose: 1500,
        transition: Bounce,
      });

      // Show second toast after a short delay (sequential effect)
      setTimeout(() => {
        toast.info(`📧 Our team will get back to you shortly!`, {
          position: 'top-right',
          autoClose: 3000,
          transition: Bounce,
        });
      }, 500);

      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      const errMessage = error.response?.data?.message || "Something went wrong";
      setError(errMessage);
      toast.error(errMessage, { transition: Bounce });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <ToastContainer limit={2} />
      
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <h2 className="text-4xl font-black text-gray-900">Contact Us</h2>
          <p className="text-gray-500 mt-2 font-medium italic">We’d love to hear from you!</p>
        </header>

        <div className="bg-white shadow-2xl rounded-3xl overflow-hidden grid md:grid-cols-5 border border-gray-100">
          
          {/* Left Side: Contact Info */}
          <div className="md:col-span-2 bg-blue-600 p-8 text-white flex flex-col justify-center space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-6 border-b border-blue-400 pb-2">Information</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <FiMapPin className="mt-1 text-blue-200" size={20} />
                  <span>123 Tech Avenue,<br />Switzerland, Europe</span>
                </li>
                <li className="flex items-center gap-4">
                  <FiMail className="text-blue-200" size={20} />
                  <span>support@onlineshop.com</span>
                </li>
                <li className="flex items-center gap-4">
                  <FiPhone className="text-blue-200" size={20} />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-4">
                  <FiClock className="text-blue-200" size={20} />
                  <span>Mon - Sat: 9 AM – 6 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="md:col-span-3 p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Message</label>
                <textarea
                  rows="4"
                  placeholder="How can we help?"
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition resize-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              {error && <p className="text-sm text-red-500 font-semibold">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition transform active:scale-95 cursor-pointer shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
              >
                {loading ? <FiLoader className="animate-spin" /> : <FiSend />}
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;