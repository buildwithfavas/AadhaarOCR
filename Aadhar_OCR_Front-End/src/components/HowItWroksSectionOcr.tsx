import React from "react";
import { UploadCloud, ScanEye, FileJson, CopyCheck } from "lucide-react";

const HowItWorksSectionOrc: React.FC = () => {
  const data = [
    {
      step: 1,
      title: "System Initiation",
      desc: "Initialize the secure scanning environment and upload your document.",
      icon: UploadCloud,
    },
    {
      step: 2,
      title: "Intelligent Analysis",
      desc: "Our AI algorithms detect, segment, and parse text blocks with high precision.",
      icon: ScanEye,
    },
    {
      step: 3,
      title: "Data Structuring",
      desc: "Raw extracted text is organized into standardized, validated fields.",
      icon: FileJson,
    },
    {
      step: 4,
      title: "Verification & Export",
      desc: "Review the accuracy of extracted data and export it for immediate use.",
      icon: CopyCheck,
    },
  ];

  return (
    <div className="py-12 relative">
      <div className="absolute top-24 left-0 w-full h-0.5 bg-slate-800 hidden lg:block -z-10 transform -translate-y-1/2"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {data.map(({ step, title, desc, icon: Icon }) => (
          <div key={step} className="flex flex-col items-center text-center group">
            {/* Step Number Circle */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xl mb-6 shadow-lg shadow-orange-500/20 z-10 relative">
              {step}
            </div>

            {/* Icon */}
            <div className="mb-4 text-slate-400 group-hover:text-amber-500 transition-colors duration-300">
              <Icon className="w-8 h-8" />
            </div>

            {/* Content */}
            <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorksSectionOrc;