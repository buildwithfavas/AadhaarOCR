import { ArrowRight, CheckCircle, CreditCard, ScanLine, Play, Zap } from "lucide-react";
type HeroSectionProps = {
  setPage: (page: 'home' | 'ocr') => void;
};

const HeroSection: React.FC<HeroSectionProps> = ({ setPage }) => {
  return (
    <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-2 rounded-full text-sm font-medium">
                <Zap className="w-4 h-4" />
                Next-Gen OCR Engine
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Instant Aadhaar
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                  Recognition
                </span>
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Unlock the power of automated Aadhaar verification. Our AI-driven platform extracts and validates data from official cards with unmatched speed and precision.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setPage('ocr')}
                className="group bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-xl font-bold hover:from-amber-600 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg shadow-orange-500/20"
              >
                <div className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Start Processing
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">99.9%</div>
                <div className="text-slate-500 uppercase text-sm tracking-wider font-medium">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">2.3s</div>
                <div className="text-slate-500 uppercase text-sm tracking-wider font-medium">Avg Process Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">50K+</div>
                <div className="text-slate-500 uppercase text-sm tracking-wider font-medium">Documents</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <CreditCard className="w-24 h-24 text-white" />
                  </div>
                  <div className="flex items-center gap-3 mb-4 relative z-10">
                    <div className="w-10 h-10 rounded bg-slate-700 flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Aadhaar Card</h3>
                      <div className="text-xs text-slate-400">Government of India</div>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm relative z-10 font-mono text-slate-300">
                    <div className="flex justify-between border-b border-slate-700 pb-2">
                      <span>Name</span>
                      <span className="text-white">Mohammed Favas</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-700 pb-2">
                      <span>DOB</span>
                      <span className="text-white">01/01/1992</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Aadhaar</span>
                      <span className="text-amber-500 font-bold">1234 5678 9012</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                    <ScanLine className="w-6 h-6 text-amber-500 animate-pulse" />
                  </div>
                  <div className="flex-1">
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-orange-600 rounded-full animate-pulse w-2/3"></div>
                    </div>
                    <div className="text-sm text-slate-400 mt-2 font-mono">Analyzing document structure...</div>
                  </div>
                </div>

                {/* Results */}
                <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-500/30">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="font-semibold text-emerald-400">Extraction Complete</span>
                  </div>
                  <div className="text-sm text-emerald-300/80">
                    All fields extracted successfully
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection