import { ScanLine } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-2 rounded-lg shadow-lg shadow-orange-500/20">
                <ScanLine className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">AadhaarSense OCR</h3>
                <p className="text-sm text-slate-500">Smart Aadhaar Recognition</p>
              </div>
            </div>
            <p className="text-slate-400">
              Next-generation AI-powered OCR for instant and accurate Aadhaar digitisation.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Product</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">API</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Documentation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Support</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Updates</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-8 pt-8 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} AadhaarSense OCR. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer