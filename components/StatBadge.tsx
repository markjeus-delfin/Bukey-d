interface StatBadgeProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "neutral";
}

export default function StatBadge({
  label,
  value,
  icon,
  variant = "neutral",
}: StatBadgeProps) {
  const bgColors = {
    primary: "bg-blue-50 border-blue-200",
    success: "bg-green-50 border-green-200",
    warning: "bg-amber-50 border-amber-200",
    neutral: "bg-gray-50 border-gray-200",
  };

  const textColors = {
    primary: "text-blue-700",
    success: "text-green-700",
    warning: "text-amber-700",
    neutral: "text-gray-700",
  };

  return (
    <div
      className={`flex items-center gap-2 px-4 py-3 rounded-lg border ${bgColors[variant]}`}
    >
      {icon && <span className="text-xl">{icon}</span>}
      <div>
        <p className="text-xs text-gray-600 font-medium">LABEL</p>
        <p className={`text-lg font-semibold ${textColors[variant]}`}>
          {value}
        </p>
      </div>
    </div>
  );
}
