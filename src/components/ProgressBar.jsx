// src/components/ProgressBar.jsx
export default function ProgressBar({ steps, currentStep }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        {steps.map((label, index) => (
          <span
            key={index}
            className={`text-xs font-medium ${
              index <= currentStep ? 'text-primary-600' : 'text-gray-400'
            }`}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        ></div>
      </div>
    </div>
  )
}