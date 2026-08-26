/**
 * EmptyState - Display when no data / empty lists
 * 
 * Props:
 * - icon: emoji or ReactNode
 * - title: main heading
 * - description: supporting text
 * - action: { label, onClick } - optional button
 */
const EmptyState = ({ icon = '📭', title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-gray-500 max-w-sm">{description}</p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 btn-primary text-sm"
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
