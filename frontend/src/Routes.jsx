import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PGPropertyDetailPage from './pages/pg-property-detail-page';
import UserAuthenticationPage from './pages/user-authentication-login-register';
import StudentDashboard from './pages/student-dashboard';
import PGOwnerDashboard from './pages/pg-owner-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<PGOwnerDashboard />} />
        <Route path="/pg-property-detail-page" element={<PGPropertyDetailPage />} />
        <Route path="/user-authentication-login-register" element={<UserAuthenticationPage />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/pg-owner-dashboard" element={<PGOwnerDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
