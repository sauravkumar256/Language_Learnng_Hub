import React from 'react';
import { FaTwitter, FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Learning Hub</h3>
            <p className="text-sm text-gray-400">
              AI-powered learning platform for students. Master programming with smart learning tools.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#features" className="hover:text-white transition">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#blog" className="hover:text-white transition">Blog</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#privacy" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect With Us</h4>
            <p className="text-sm mb-4 flex items-center gap-2">
              <MdEmail className="text-xl" />
              <a href="mailto:support@learninghub.com" className="hover:text-white transition">
                support@learninghub.com
              </a>
            </p>
            <div className="flex gap-4">
              <a href="#twitter" className="text-lg hover:text-blue-400 transition">
                <FaTwitter />
              </a>
              <a href="#github" className="text-lg hover:text-white transition">
                <FaGithub />
              </a>
              <a href="#linkedin" className="text-lg hover:text-blue-600 transition">
                <FaLinkedin />
              </a>
              <a href="#facebook" className="text-lg hover:text-blue-500 transition">
                <FaFacebook />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} Learning Hub. All rights reserved.</p>
          <p>Made with ❤️ for students worldwide</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
