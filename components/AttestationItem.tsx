import { Attestation } from "@/lib/mockData";

interface AttestationItemProps {
  attestation: Attestation;
}

export default function AttestationItem({ attestation }: AttestationItemProps) {
  const typeIcons = {
    harvest: "🌾",
    inspection: "✓",
    payout: "💰",
    milestone: "🎯",
  };

  const typeBg = {
    harvest: "bg-yellow-50 border-yellow-200",
    inspection: "bg-blue-50 border-blue-200",
    payout: "bg-green-50 border-green-200",
    milestone: "bg-purple-50 border-purple-200",
  };

  const typeText = {
    harvest: "text-yellow-700",
    inspection: "text-blue-700",
    payout: "text-green-700",
    milestone: "text-purple-700",
  };

  return (
    <div className={`border rounded-lg p-4 ${typeBg[attestation.type]}`}>
      <div className="flex gap-4">
        {/* Icon and Date */}
        <div className="flex flex-col items-center">
          <div className="text-2xl">{typeIcons[attestation.type]}</div>
          <p className="text-xs text-gray-600 mt-2 whitespace-nowrap">
            {new Date(attestation.timestamp).toLocaleDateString()}
          </p>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className={`font-semibold ${typeText[attestation.type]}`}>
              {attestation.title}
            </h4>
            <span
              className={`text-xs px-2 py-1 rounded-full font-medium ${typeText[attestation.type]} bg-white/50`}
            >
              {attestation.type}
            </span>
          </div>
          <p className="text-sm text-gray-700 mb-3">
            {attestation.description}
          </p>

          {/* Image */}
          {attestation.image && (
            <img
              src={attestation.image}
              alt={attestation.title}
              className="w-full h-32 object-cover rounded-md"
            />
          )}
        </div>
      </div>
    </div>
  );
}
