import PropTypes from 'prop-types';

function StatusTimeline({ steps }) {
  return (
    <div className="relative space-y-3 pl-8">
      <div className="absolute left-2 top-3 bottom-3 w-0.5 bg-gradient-to-b from-brand-400 via-brand-300 to-transparent" />
      {steps.map((step, index) => (
        <div
          key={step.label}
          className={`relative rounded-xl p-4 transition ${
            step.completed
              ? 'border border-brand-200/60 bg-white shadow-soft ring-1 ring-brand-100'
              : 'bg-slate-50/80'
          }`}
        >
          <div
            className={`absolute -left-6 top-5 h-3 w-3 rounded-full border-2 transition ${
              step.completed
                ? 'border-brand-500 bg-brand-500 shadow-md shadow-brand-500/50'
                : 'border-slate-300 bg-white'
            }`}
          />
          <strong className="block text-sm font-semibold text-slate-900">
            {index + 1}. {step.label}
          </strong>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.description}</p>
        </div>
      ))}
    </div>
  );
}

StatusTimeline.propTypes = {
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      completed: PropTypes.bool,
    }),
  ).isRequired,
};

export default StatusTimeline;
