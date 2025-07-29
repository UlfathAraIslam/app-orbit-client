import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content px-5 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold mb-2">AppOrbit</h2>
          <p className="mb-4">Innovating tomorrow's product ecosystem.</p>
          <div className="flex space-x-3 text-xl">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/products" className="hover:underline">Products</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p>Email: support@apporbit.com</p>
          <p>Phone: +81 1234-567-890</p>
          <p>Address: Tokyo, Japan</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center mt-10 border-t border-base-300 pt-5 text-sm">
        <p>© {new Date().getFullYear()} AppOrbit. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
