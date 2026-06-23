import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white text-gray-700 border-t border-gray-200">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">🧭</span>
              </div>
              <div>
                <div className="text-xl font-bold bg-gradient-to-r from-orange-600 to-orange-700 bg-clip-text text-transparent">Saarthi</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Helping MHT-CET aspirants find their dream college and excel in their admission journey.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center hover:bg-orange-200 transition-colors">
                <span className="text-sm">📘</span>
              </a>
              <a href="#" className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center hover:bg-orange-200 transition-colors">
                <span className="text-sm">🐦</span>
              </a>
              <a href="#" className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center hover:bg-orange-200 transition-colors">
                <span className="text-sm">📷</span>
              </a>
              <a href="#" className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center hover:bg-orange-200 transition-colors">
                <span className="text-sm">💼</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-orange-600 transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-orange-600 transition-colors">Features</a></li>
              <li><a href="#counseling" className="hover:text-orange-600 transition-colors">Counseling</a></li>
              <li><a href="#how-it-works" className="hover:text-orange-600 transition-colors">How It Works</a></li>
              <li><a href="#faq" className="hover:text-orange-600 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Important Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#contact" className="hover:text-orange-600 transition-colors">Important Dates</a></li>
              <li><a href="#contact" className="hover:text-orange-600 transition-colors">Seat Matrix</a></li>
              <li><a href="#features" className="hover:text-orange-600 transition-colors">Cutoff Explorer</a></li>
              <li><a href="#contact" className="hover:text-orange-600 transition-colors">Downloads</a></li>
              <li><a href="#contact" className="hover:text-orange-600 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#faq" className="hover:text-orange-600 transition-colors">Help Center</a></li>
              <li><a href="#contact" className="hover:text-orange-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#contact" className="hover:text-orange-600 transition-colors">Terms & Conditions</a></li>
              <li><a href="#faq" className="hover:text-orange-600 transition-colors">FAQs</a></li>
            </ul>
            <div className="mt-6">
              <h4 className="text-gray-900 font-semibold mb-2">Contact Us</h4>
              <p className="text-sm mb-1">📞 +91 7666679366</p>
              <p className="text-sm mb-1">✉️ support@saarthi.in</p>
              <p className="text-sm">📍 Pune, Maharashtra, India</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
          <p>© 2025 Saarthi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
