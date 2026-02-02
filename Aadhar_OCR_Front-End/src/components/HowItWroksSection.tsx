import { UploadCloud, ScanEye, FileJson, CopyCheck } from "lucide-react";

const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: 1,
      title: "System Initiation",
      description: "Initialize the secure scanning environment and upload your document.",
      icon: UploadCloud
    },
    {
      step: 2,
      title: "Intelligent Analysis",
      description: "Our AI algorithms detect, segment, and parse text blocks with high precision.",
      icon: ScanEye
    },
    {
      step: 3,
      title: "Data Structuring",
      description: "Raw extracted text is organized into standardized, validated fields.",
      icon: FileJson
    },
    {
      step: 4,
      title: "Verification & Export",
      description: "Review the accuracy of extracted data and export it for immediate use.",
      icon: CopyCheck
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            A seamless automated workflow designed for speed and accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Line Container (absolute to the grid) */}
          <div className="hidden lg:block absolute top-[2.5rem] left-0 right-0 h-0.5 bg-slate-800 -z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="text-center relative z-10 group">

              <div className="flex flex-col items-center">
                {/* Step Circle */}
                <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border-4 border-slate-950 mb-6 relative">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-orange-500/20">
                    {step.step}
                  </div>
                </div>

                {/* Icon */}
                <div className="mb-6 p-4 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-amber-500/50 transition-colors duration-300">
                  <step.icon className="w-10 h-10 text-amber-500" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection