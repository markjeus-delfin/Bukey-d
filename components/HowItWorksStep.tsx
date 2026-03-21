interface HowItWorksStepProps {
  stepNumber: number;
  icon: string;
  title: string;
  description: string;
}

export default function HowItWorksStep({
  stepNumber,
  icon,
  title,
  description,
}: HowItWorksStepProps) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Step Number Circle */}
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-green-700 text-white font-bold text-lg mb-4">
        {stepNumber}
      </div>

      {/* Icon */}
      <div className="text-5xl mb-4">{icon}</div>

      {/* Title */}
      <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
