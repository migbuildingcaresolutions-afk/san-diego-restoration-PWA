// src/pages/public/HomePage.jsx (REPLACE ALL CONTENT)

import Button from '../../components/ui/Button.jsx';
import StatsCard from '../../components/common/StatsCard.jsx'; 
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  // Mock data for the Stats Section (using required metrics)
  const restorationStats = [
    { value: '48 Hrs', label: 'Max Response Time', icon: '⏱️', color: 'text-red-500' },
    { value: '18 Min', label: 'Average Customer Wait', icon: '📞', color: 'text-orange-500' },
    { value: '99.5%', label: 'Water Damage Success', icon: '💧', color: 'text-blue-500' },
    { value: '20+', label: 'Years Experience', icon: '🏆', color: 'text-green-500' },
  ];

  return (
    <div className="space-y-12">
      
      {/* ----------------- 1. HERO / CTA SECTION ----------------- */}
      <div className="relative bg-gray-900 rounded-xl shadow-2xl overflow-hidden">
        <img 
          src="https://via.placeholder.com/1400x400.png?text=San+Diego+Water+Damage+Restoration+Hero"
          alt="Water damage restoration team working"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8">
          <h1 className="text-5xl font-extrabold text-white mb-4">
            EMERGENCY WATER DAMAGE? CALL NOW.
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl">
            We provide rapid 24/7 restoration services across San Diego County. Don't wait—damage spreads quickly.
          </p>
          <Button 
            onClick={() => window.location.href = 'tel:555-0100'} 
            variant="danger" 
            className="text-lg px-8 py-3 animate-pulse"
          >
            CALL US 24/7: (555) 0100
          </Button>
          <Button 
            onClick={() => navigate('/admin')} 
            variant="secondary" 
            className="mt-4"
          >
            Client Login
          </Button>
        </div>
      </div>

      {/* ----------------- 2. STATS SECTION ----------------- */}
      <div className="pt-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Why Choose San Diego Restoration?
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {restorationStats.map((stat) => (
            <StatsCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
      
      {/* ----------------- 3. SERVICES PREVIEW ----------------- */}
      <div className="pt-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Our Primary Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-600">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Water Damage Repair</h3>
            <p className="text-gray-600">Complete extraction, structural drying, and remediation for all types of water intrusion.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-600">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Mold Remediation</h3>
            <p className="text-gray-600">Expert removal of mold, sanitization, and prevention of future growth.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-600">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Fire & Smoke Damage</h3>
            <p className="text-gray-600">Soot cleaning, odor removal, and full rebuild services to restore your property.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
export default HomePage;
