import React from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-gray-800 text-gray-300 dark:text-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center md:text-left">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">BrightWave</h3>
          <p className="text-gray-400 dark:text-gray-300 text-sm">
            Crafting beautiful and performant websites for modern businesses.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-3">
            <li>
              <a
                href="#features"
                className="hover:text-blue-500 dark:hover:text-blue-400 transition"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="hover:text-blue-500 dark:hover:text-blue-400 transition"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-blue-500 dark:hover:text-blue-400 transition"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-blue-500 dark:hover:text-blue-400 transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

 
        <div>
          <h4 className="text-white font-semibold mb-4">Follow Us</h4>
          <div className="flex justify-center md:justify-start space-x-4">
            <a
              href="#"
              className="p-2 bg-gray-700 dark:bg-gray-700 rounded-full hover:bg-blue-500 dark:hover:bg-blue-400 transition text-white"
            >
              <FaTwitter />
            </a>
            <a
             href="javascript:void(0)"
              className="p-2 bg-gray-700 dark:bg-gray-700 rounded-full hover:bg-blue-600 dark:hover:bg-blue-500 transition text-white"
            >
              <FaFacebookF />
            </a>
            <a
             href="javascript:void(0)"
              className="p-2 bg-gray-700 dark:bg-gray-700 rounded-full hover:bg-blue-700 dark:hover:bg-blue-600 transition text-white"
            >
              <FaLinkedinIn />
            </a>
            <a
             href="javascript:void(0)"
              className="p-2 bg-gray-700 dark:bg-gray-700 rounded-full hover:bg-pink-500 dark:hover:bg-pink-400 transition text-white"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
 
      <div className="border-t border-gray-700 dark:border-gray-600 mt-12 pt-6 text-center text-sm text-gray-500 dark:text-gray-400 transition">
        © {new Date().getFullYear()} BrightWave. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
