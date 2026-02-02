import { Award, Clock, ScanLine, FileText, Shield, Users } from "lucide-react";

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: ScanLine,
      title: "Advanced OCR Technology",
      description: "State-of-the-art AI algorithms for accurate text extraction from any quality Aadhaar image.",
      color: "amber"
    },
    {
      icon: Shield,
      title: "Secure Processing",
      description: "Bank-grade security ensures your sensitive identity data is processed safely and privately.",
      color: "amber"
    },
    {
      icon: Clock,
      title: "Lightning Fast",
      description: "Process Aadhaar cards in under 3 seconds with our optimized processing pipeline.",
      color: "amber"
    },
    {
      icon: FileText,
      title: "Multiple Formats",
      description: "Support for various image formats including JPG, PNG, JPEG with high accuracy.",
      color: "amber"
    },
    {
      icon: Users,
      title: "Batch Support",
      description: "Designed to handle high-volume Aadhaar verification requests efficiently.",
      color: "amber"
    },
    {
      icon: Award,
      title: "99.9% Accuracy",
      description: "Industry-leading accuracy rates validated by thousands of real-world Aadhaar scans.",
      color: "amber"
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Powerful Features for Aadhaar Processing
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Our OCR system combines cutting-edge AI with user-friendly design to deliver exceptional results every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group bg-slate-900 rounded-xl shadow-xl p-8 border border-slate-800 hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10">
              <div className={`w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-slate-700 group-hover:border-amber-500/50`}>
                <feature.icon className={`w-8 h-8 text-amber-500`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection