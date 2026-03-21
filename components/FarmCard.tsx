import { Farm } from "@/lib/mockData";

interface FarmCardProps {
  id: string;
  name: string;
  location: string;
  yieldPercent: number;
  pricePerToken: number;
  availableShares: number;
  totalShares: number;
  imageUrl: string;
  riskLevel: "low" | "medium" | "high";
}

export default function FarmCard({
  id,
  name,
  location,
  yieldPercent,
  pricePerToken,
  availableShares,
  totalShares,
  imageUrl,
  riskLevel,
}: FarmCardProps) {
  const percentageAvailable = (availableShares / totalShares) * 100;
  const riskColors = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white">
      {/* Farm Image */}
      <div className="relative h-48 w-full bg-gray-100">
        <img
          src={imageUrl}
          alt={`${name} farm in ${location}`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card Content */}
      <div className="p-4">
        {/* Header */}
        <div className="flex justify-between items-start gap-2 mb-2">
          <div>
            <h3 className="font-display text-lg font-bold text-gray-900">
              {name}
            </h3>
            <p className="text-sm text-gray-600">{location}</p>
          </div>
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full ${riskColors[riskLevel]}`}
          >
            {riskLevel === "low" && "🟢 Low Risk"}
            {riskLevel === "medium" && "🟡 Medium Risk"}
            {riskLevel === "high" && "🔴 High Risk"}
          </span>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 mb-4 py-3 border-y border-gray-200">
          <div>
            <p className="text-xs text-gray-600">Yield</p>
            <p className="font-semibold text-green-700">
              {yieldPercent.toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Price/Token</p>
            <p className="font-semibold text-gray-900">
              ₱{pricePerToken.toFixed(0)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Available</p>
            <p className="font-semibold text-gray-900">{availableShares}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <p className="text-xs font-medium text-gray-700">Availability</p>
            <p className="text-xs text-gray-600">
              {percentageAvailable.toFixed(0)}%
            </p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-green-600 to-green-500 h-2 rounded-full transition-all"
              style={{ width: `${percentageAvailable}%` }}
            />
          </div>
        </div>

        {/* CTA Button */}
        <a
          href={`/farm/${id}`}
          className="block w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-3 rounded-lg text-center transition-colors"
        >
          View Details
        </a>
      </div>
    </div>
  );
}
