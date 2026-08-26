/**
 * Loader - Spinning loader for loading states
 * 
 * Props:
 * - size: 'sm' | 'md' | 'lg' (default: 'md')
 * - text: optional loading text
 * - fullScreen: boolean - center on full screen
 */
const Loader = ({ size = 'md', text, fullScreen = false }) => {
  const sizeClasses = {
    sm: 'h-5 w-5 border-2',
    md: 'h-10 w-10 border-t-2 border-b-2',
    lg: 'h-16 w-16 border-4',
  };

  const loader = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`animate-spin rounded-full border-primary-600 ${sizeClasses[size]}`}
        style={{ borderTopColor: 'transparent', borderRightColor: 'transparent' }}
      ></div>
      {text && <p className="text-sm text-gray-500 animate-pulse">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center">{loader}</div>
    );
  }

  return loader;
};

export default Loader;
