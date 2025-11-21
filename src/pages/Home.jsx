// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import qr from "../assets/qr.png";

// Rotating Images
import img1 from "../assets/ss1.png";
import img2 from "../assets/ss2.png";
import img3 from "../assets/ss3.png";
import img4 from "../assets/ss4.png";
import img5 from "../assets/ss5.png";

// Stock Inventory Logo
import stockLogo from "../assets/stocklogo.png";

// Optional: using the uploaded screenshot as an inline logo preview
const uploadedPreview = "/mnt/data/eacf9d5a-5aa0-4970-a464-4a8af732906b.png";

export default function Home() {

  const images = [img1, img2, img3, img4, img5];

  const topics = [
    "Real-Time Check-In / Check-Out",
    "Automatic Work Hour Calculation",
    "Leave & Permission Management",
    "Attendance Insights",
    "Exportable Reports",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Auto-rotate images every 5 seconds (as desired earlier)
    const interval = setInterval(
      () => setIndex((prev) => (prev + 1) % images.length),
      5000
    );
    return () => clearInterval(interval);
  }, []);

  // (Theme is handled globally by ThemeProvider)

  const changeImage = () => setIndex((prev) => (prev + 1) % images.length);

  return (
    // wrapper - add width and smooth background transition
    <div className="w-full transition-colors duration-300 ease-in-out">

      {/* ===== HERO SECTION ===== */}
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-black flex items-center justify-center px-6 md:px-24 pt-24 md:pt-28 transition-colors duration-300">
        <div className="max-w-3xl text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-700 to-blue-400 text-transparent bg-clip-text leading-tight">
            Smart Attendance Tracking for Modern Teams
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-700 dark:text-gray-300 opacity-90">
            Accurate, automated, and effortless.
          </p>

          <p className="mt-2 text-xl md:text-2xl text-gray-700 dark:text-gray-300 opacity-90">
            Manage your workforce with complete clarity in one powerful
          </p>

          <p className="mt-1 text-xl md:text-2xl text-gray-700 dark:text-gray-300 opacity-90">
            platform.
          </p>

          <div className="mt-10 flex justify-center">
            <button className="w-36 py-3 bg-blue-600 text-white rounded-2xl shadow-md transition hover:bg-blue-700 hover:shadow-xl hover:scale-105 flex flex-col items-center">
              <span className="text-[10px] opacity-80 tracking-wide">See This</span>
              <span className="text-base font-bold">Pricing</span>
            </button>
          </div>

          <div className="mt-14 flex justify-center">
            <img src={qr} alt="EFIQ One Attendance QR code" className="w-56 h-56 md:w-80 md:h-80 object-contain drop-shadow-2xl rounded-lg" />
          </div>

          <p className="mt-10 text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Everything you need to</p>
          <p className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-blue-400 text-transparent bg-clip-text">
            track attendance
          </p>
          <p className="text-xl md:text-2xl font-extrabold text-blue-700 dark:text-blue-300">without the manual work.</p>

          <div className="mt-12 space-y-2 text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            <p>EFIQ One Attendance replaces outdated registers,</p>
            <p>spreadsheets, and scattered tracking methods with a clean,</p>
            <p>unified platform that simplifies daily operations.</p>
          </div>
        </div>
      </div>

      {/* ===== SLIDESHOW ===== */}
      <div className="mt-16 px-6 md:px-12 pb-24 flex flex-col items-center transition-colors duration-300">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-12">
          Built for accurate, effortless attendance.
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-7xl">
          <div className="relative w-[520px] md:w-[760px]">
            <div
              className="w-full h-[380px] md:h-[520px] bg-white dark:bg-gray-800 rounded-[28px] shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 cursor-pointer active:scale-95 transition-transform duration-300"
              onClick={changeImage}
            >
              <img
                key={index}
                src={images[index]}
                alt="Feature"
                className="w-full h-full object-contain p-4 duration-700"
              />
            </div>
            <div className="w-[200px] mx-auto mt-3 h-[6px] bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          </div>

          <ul className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 space-y-6">
            {topics.map((t, i) => (
              <li
                key={i}
                className={`duration-500 ${i === index ? "text-blue-700 dark:text-blue-400 font-extrabold scale-110 translate-x-3" : "opacity-40"}`}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-3xl font-bold text-center text-gray-900 dark:text-white">Make attendance simple, smart,</p>
        <p className="text-3xl font-bold text-center text-gray-900 dark:text-white">and stress-free.</p>

        <div className="mt-12 flex justify-center">
          <button className="w-36 py-3 bg-blue-600 text-white rounded-2xl shadow-md transition hover:bg-blue-700 hover:shadow-xl hover:scale-105 flex flex-col items-center">
            <span className="text-[10px] opacity-80 tracking-wide">See This</span>
            <span className="text-base font-bold">Pricing</span>
          </button>
        </div>
      </div>

      {/* ===== OTHER APPS ===== */}
      <div className="bg-gray-50 dark:bg-gray-900 py-20 px-6 md:px-24 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
          Expand Your Workflow with <br /> Other EFIQ One Apps
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="w-72 h-56 bg-white dark:bg-gray-800 rounded-2xl shadow-md flex flex-col items-center justify-center p-6 hover:shadow-xl transition cursor-pointer">
            <img
              src={stockLogo}
              alt="Stock Inventory"
              className="w-24 h-24 object-contain mb-3 rounded-md"
            />
            <p className="text-lg font-semibold text-gray-700 dark:text-white">Stock Inventory</p>
          </div>

          <div className="px-6 py-3 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-200 text-lg font-bold tracking-wider">
            Coming Soon
          </div>
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#E5E8EF] dark:bg-gray-800 pt-16 pb-10 px-6 md:px-24 transition-colors duration-300">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* LEFT — FOLLOW US */}
          <div className="flex flex-col items-start">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Follow us</h3>

            <div className="flex gap-4 mt-4">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-lg cursor-pointer">
                in
              </div>

              <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center text-white text-lg cursor-pointer">
                f
              </div>

              <div className="w-10 h-10 bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 rounded-xl flex items-center justify-center text-white cursor-pointer">
                <span className="relative block w-5 h-5 border-[2px] rounded-md border-white">
                  <span className="absolute top-[2px] right-[2px] w-[5px] h-[5px] bg-white rounded-full"></span>
                </span>
              </div>
            </div>
          </div>

          {/* CENTER — DOWNLOADS */}
          <div className="flex flex-col items-start">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Downloads</h3>
            <ul className="text-gray-700 dark:text-gray-300 space-y-2 text-lg text-left">
              <li>Android</li>
              <li>iOS</li>
              <li>macOS</li>
              <li>Windows</li>
            </ul>
          </div>

          {/* RIGHT — CONTACT */}
          <div className="flex flex-col items-end">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Contact Us</h3>
            <ul className="text-gray-700 dark:text-gray-300 space-y-2 text-lg text-left">
              <li>Get a Demo</li>
              <li>Support</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>

        <div className="w-full h-px bg-gray-400 dark:bg-gray-600 mt-10 mb-6"></div>

        <div className="flex flex-col md:flex-row items-center justify-between text-gray-700 dark:text-gray-300 text-lg">
          <p>© 2025 EFIQONE</p>

          <div className="flex gap-8 mt-3 md:mt-0">
            <p className="cursor-pointer hover:text-black dark:hover:text-white">Privacy</p>
            <p className="cursor-pointer hover:text-black dark:hover:text-white">Terms</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
