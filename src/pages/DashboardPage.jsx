import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PremiumDashboard from '../components/Dashboard/PremiumDashboard';
import EnhancedVisualDashboard from '../components/VisualEffects/EnhancedVisualDashboard';
import ReadableVisualDashboard from '../components/VisualEffects/ReadableVisualDashboard';
import TestDashboard from '../components/VisualEffects/TestDashboard';
import SimpleVisualDashboard from '../components/VisualEffects/SimpleVisualDashboard';

/**
 * 대시보드 메인 페이지
 */
const DashboardPage = () => {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<PremiumDashboard />} />
        <Route path="/visual" element={<SimpleVisualDashboard />} />
        <Route path="/visual-test" element={<TestDashboard />} />
        <Route path="/visual-full" element={<ReadableVisualDashboard />} />
        <Route path="/visual-original" element={<EnhancedVisualDashboard />} />
        <Route path="/analytics" element={<div>Analytics Page (개발 예정)</div>} />
        <Route path="/reports" element={<div>Reports Page (개발 예정)</div>} />
        <Route path="/settings" element={<div>Settings Page (개발 예정)</div>} />
      </Routes>
    </div>
  );
};

export default DashboardPage;