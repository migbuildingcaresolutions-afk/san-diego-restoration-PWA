// src/components/ui/Button.jsx

function Button({ children, onClick, variant = 'primary', className = '', ...props }) {

  // Define base and variant styles using Tailwind
  const baseStyles = 'px-4 py-2 rounded-lg font-semibold transition duration-150 ease-in-out';

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:outline-none focus:ring-4 focus:ring-gray-400',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300',
  };

  // Combine styles
  const buttonClassName = `${baseStyles} ${variants[variant]} ${className}`;

  return (
    <button 
      className={buttonClassName} 
      onClick={onClick}
      {...props} // Allows passing native button props like 'type', 'disabled', etc.
    >
      {children}
    </button>
  );
}

export default Button;
