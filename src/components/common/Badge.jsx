/**
 * Badge - Status indicator with color variants
 * 
 * Props:
 * - variant: 'success' | 'warning' | 'error' | 'info' | 'neutral' (default: 'neutral')
 * - size: 'sm' | 'md' (default: 'sm')
 * - dot: boolean - show a dot indicator (default: false)
 * - children: badge text
 * 
 * Usage:
 *   <Badge variant="success">Active</Badge>
 *   <Badge variant="warning" dot>Pending</Badge>
 *   <Badge variant="error">Cancelled</Badge>
 */
const Badge = ({ variant = 'neutral', size = 'sm', dot = false, children }) => {
  const variantClasses = {
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    error: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    neutral: 'bg-gray-100 text-gray-700',
  };

  const dotColors = {
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    neutral: 'bg-gray-500',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`}></span>}
      {children}
    </span>
  );
};

export default Badge;
