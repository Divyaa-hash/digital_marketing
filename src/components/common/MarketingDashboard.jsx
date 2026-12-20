import { motion } from 'framer-motion';
import { TrendingUp, Users, BarChart3, Target } from 'lucide-react';

const MarketingDashboard = ({ className = '' }) => {
  return (
    <div className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-white font-semibold text-sm">Campaign Performance</h4>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 text-xs">Live</span>
        </div>
      </div>
      
      {/* Animated Chart */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
            <TrendingUp className="text-accent" size={16} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>Conversions</span>
              <span className="text-accent">+245%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-accent to-lightAccent rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '85%' }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center">
            <Users className="text-secondary" size={16} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>Reach</span>
              <span className="text-secondary">+180%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-secondary to-accent rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '72%' }}
                transition={{ duration: 2, delay: 0.7 }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-lightAccent/20 flex items-center justify-center">
            <BarChart3 className="text-lightAccent" size={16} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>Engagement</span>
              <span className="text-lightAccent">+156%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-lightAccent to-secondary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '64%' }}
                transition={{ duration: 2, delay: 0.9 }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
            <Target className="text-accent" size={16} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>ROI</span>
              <span className="text-accent">+320%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-accent to-lightAccent rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '92%' }}
                transition={{ duration: 2, delay: 1.1 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingDashboard;
