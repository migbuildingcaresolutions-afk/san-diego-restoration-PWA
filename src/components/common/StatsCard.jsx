// src/components/common/StatsCard.jsx

function StatsCard({ value, label, icon: Icon, color = 'text-blue-600' }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg text-center border border-gray-100">
      <div className={`mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 mb-3 ${color}`}>
        {/* Placeholder Icon - will use a real icon set later */}
        {Icon && <span className="text-2xl">{Icon}</span>} 
      </div>
      <p className="text-4xl font-extrabold text-gray-900">{value}</p>
      <p className="text-sm font-medium text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export default StatsCard;
