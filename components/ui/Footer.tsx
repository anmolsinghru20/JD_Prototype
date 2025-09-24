// components/ui/Footer.tsx
import { FaYoutube, FaInstagram, FaFacebook, FaLinkedin, FaTwitter, FaApple, FaGooglePlay } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-indigo-900 to-blue-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-center md:text-left">
        
        {/* Logo & Description */}
        <div>
          <h3 className="text-xl font-bold mb-3"> JobAI Pro</h3>
          <p className="text-gray-300 mb-4">
            The AI-powered platform that helps you create professional job descriptions in seconds.
          </p>
          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-4 text-2xl">
            <a href="https://www.youtube.com/channel/UCo-MFebTXY9m_QFWLteBZGw" target="_blank" className="hover:text-red-500"><FaYoutube /></a>
            <a href="https://www.instagram.com/guhuza_/" target="_blank" className="hover:text-pink-400"><FaInstagram /></a>
            <a href="https://x.com/guhuza_" target="_blank" className="hover:text-blue-400"><FaTwitter /></a>
            <a href="https://www.facebook.com/Guhuza/" target="_blank" className="hover:text-blue-500"><FaFacebook /></a>
            <a href="https://www.linkedin.com/company/guhuza" target="_blank" className="hover:text-blue-300"><FaLinkedin /></a>
            <a href="https://apps.apple.com/us/app/guhuza/id1611562767" target="_blank" className="hover:text-gray-300"><FaApple /></a>
            <a href="https://play.google.com/store/search?q=guhuza&c=apps" target="_blank" className="hover:text-green-400"><FaGooglePlay /></a>
          </div>
        </div>

        {/* Product Section */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-blue-400">Features</a></li>
            <li><a href="#" className="hover:text-blue-400">Templates</a></li>
            <li><a href="#" className="hover:text-blue-400">Pricing</a></li>
            <li><a href="#" className="hover:text-blue-400">Integrations</a></li>
          </ul>
        </div>

        {/* Company Info */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Company Info</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="https://guhuza.com/about-us" target="_blank" className="hover:text-blue-400">About Us</a></li>
            <li><a href="https://guhuza.com/employer/use-cases" target="_blank" className="hover:text-blue-400">Use Cases</a></li>
            <li><a href="mailto:investors@guhuza.com" className="hover:text-blue-400">Investor Relations</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="https://guhuza.com/contact" target="_blank" className="hover:text-blue-400">Contact Us</a></li>
            <li><a href="http://guhuza.com/help" target="_blank" className="hover:text-blue-400">Help</a></li>
            <li><a href="https://brain-boost.guhuza.com" target="_blank" className="hover:text-blue-400">Brain Boost</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 text-center text-gray-400 text-sm">
        © 2025 JobAI Pro. All rights reserved.
      </div>
    </footer>
  );
}
