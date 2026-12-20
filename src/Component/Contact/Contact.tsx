import { LuPhoneCall } from "react-icons/lu";
  import {  toast } from 'react-toastify';
  
import axios from "axios";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { useState, type FormEvent } from "react";

const Contact = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [message, setmessage] = useState("");

  //Handle SUbmit button

 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();

  if (!name || !email || !message) {
    toast.error('Please fill all fields');
    return;
  }

  try {
    const res = await axios.post(
      'http://localhost:8000/api/v1/portfolio/sendemail',
      { name, email, message }
    );

    if (res.data.success) {
      toast.success(res.data.message);
      setname('');
      setemail('');
      setmessage('');
    } else {
      toast.error(res.data.message);
    }
  } catch (error: any) {
    console.error("Axios error:", error.response || error);
    toast.error(
      error.response?.data?.message || "Something went wrong. Please try again."
    );
  }
};


  return (
    <>
      <span id="Contact"></span>

      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-6 md:px-20">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-blue-600 mb-4">
              Contact Us
            </h1>
            <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto text-lg">
              Embark on your academic journey with us! For inquiries or any
              assistance, reach out and let's explore the possibilities
              together.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-10 space-y-6">
              <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
                Leave a Message
              </h2>

              <form className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setemail(e.target.value)}
                    id="email"
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setmessage(e.target.value)}
                    placeholder="Enter your message"
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
                  ></textarea>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition w-full"
                  onClick={handleSubmit}
                >
                  Submit
                </button>
              </form>
            </div>

            {/* Contact Info + Map */}
            <div className="space-y-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-blue-500 mb-4">
                  <LuPhoneCall className="text-blue-500 text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-blue-600 mb-2">
                  Contact
                </h3>
                <p>Phone: +977-01-5104450</p>
                <p className="mt-2">
                  Email:{" "}
                  <a
                    href="mailto:info@tritoncollege.edu.np"
                    className="text-blue-500 hover:underline"
                  >
                    info@tritoncollege.edu.np
                  </a>
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden shadow">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.6766211082554!2d85.34968597578937!3d27.69638797618894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19864ac026ff%3A0x58b6319af6431c3a!2sBridgewater%20International%20College!5e0!3m2!1sen!2snp!4v1749561648472!5m2!1sen!2snp"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-12 text-center">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">Follow Us</h2>
            <p className="text-gray-700 dark:text-gray-300">
              Connect with us for updates and support.
            </p>

            <div className="flex justify-center items-center gap-8 mt-5 text-2xl">
              <a href="#" className="text-blue-500 hover:text-blue-600">
                <FaFacebook />
              </a>
              <a href="#" className="text-pink-500 hover:text-pink-600">
                <FaInstagram />
              </a>
              <a href="#" className="text-blue-700 hover:text-blue-800">
                <FaLinkedinIn />
              </a>
              <a href="#" className="text-blue-400 hover:text-blue-500">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
