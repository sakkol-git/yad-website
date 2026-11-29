interface ProgressIndicatorProps {
  currentStep: 1 | 2;
}

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const steps = [
    { id: 1, label: "Details" },
    { id: 2, label: "Payment" },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto mb-10">
      <div className="flex items-center justify-between gap-2 md:gap-4">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;

          return (
            <div
              aria-current={isActive ? "step" : undefined}
              key={step.id}
              className="flex items-center gap-2 md:gap-4 flex-1"
            >
              <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
                <div
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-label-bold text-sm md:text-base transition-colors duration-200 ease-in-out ${
                    isCompleted
                      ? "bg-primary text-on-primary"
                      : isActive
                        ? "bg-primary text-on-primary ring-2 ring-primary/20"
                        : "bg-surface-variant text-on-surface-variant"
                  }`}
                >
                  {isCompleted ? (
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-sm md:text-base"
                    >
                      check
                    </span>
                  ) : (
                    step.id
                  )}
                </div>
                <span
                  className={`font-label-bold text-sm md:text-base inline transition-colors duration-300 ${
                    isActive
                      ? "text-primary"
                      : isCompleted
                        ? "text-primary"
                        : "text-on-surface-variant"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={`h-1 flex-grow rounded-full transition-colors duration-150 ${
                    isCompleted ? "bg-primary" : "bg-surface-variant/50"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
