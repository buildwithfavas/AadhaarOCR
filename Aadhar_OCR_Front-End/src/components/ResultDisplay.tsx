import { FileText, User, Calendar, CreditCard, MapPin, Copy, Check, PinIcon } from 'lucide-react';
import { useState } from 'react';
import type { AadhaarData } from '../interface/IAadhaar';
import Skeleton from './Skeleton';

const ResultsDisplay: React.FC<{
  data: AadhaarData;
  isLoading: boolean;
}> = ({ data, isLoading }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const copyAllData = async () => {
    const allDataText = Object.entries(data)
      .filter(([_, value]) => value)
      .map(([key, value]) => {
        const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
        return `${label}: ${value}`;
      })
      .join('\n');

    try {
      await navigator.clipboard.writeText(allDataText);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch (err) {
      console.error('Failed to copy all data: ', err);
    }
  };

  if (isLoading) {
    return (
      <Skeleton />
    );
  }

  const fields = [
    { label: 'Full Name', value: data.name, icon: User, key: 'name' },
    { label: 'Date of Birth', value: data.dob, icon: Calendar, key: 'dob' },
    { label: 'Aadhaar Number', value: data.aadhaarNumber, icon: CreditCard, key: 'aadhaarNumber' },
    { label: 'Gender', value: data.gender, icon: User, key: 'gender' },
    { label: 'Address', value: data.address, icon: MapPin, key: 'address' },
    { label: 'Guardian\'s Name', value: data.guardianName, icon: User, key: 'guardianName' },
    { label: 'Mobile Number', value: data.mobileNumber, icon: User, key: 'mobileNumber' },
    { label: 'Pin Code', value: data.pincode, icon: PinIcon, key: 'pincode' },

  ];

  return (
    <div className="bg-slate-900 rounded-xl shadow-2xl p-6 border border-slate-800">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-amber-500" />
          <h3 className="text-xl font-bold text-white tracking-wide">Extracted Details</h3>
        </div>
        <button
          onClick={copyAllData}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-amber-500 border border-slate-700 rounded-lg hover:bg-slate-700 hover:text-amber-400 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          {copiedAll ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy All
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map(({ label, value, icon: Icon, key }) => (
          value && (
            <div key={label} className="bg-slate-950 rounded-lg p-4 border border-slate-800 group hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-emerald-500" />
                  <label className="text-sm font-medium text-slate-400">{label}</label>
                </div>
                <button
                  onClick={() => copyToClipboard(value, key)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                  title="Copy to clipboard"
                >
                  {copiedField === key ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-gray-100 font-medium break-all tracking-wide">{value}</p>
            </div>
          )
        ))}
      </div>
    </div>
  );
};

export default ResultsDisplay