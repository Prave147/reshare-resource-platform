import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import PublicLayout from '../layouts/PublicLayout';
import AppLayout from '../layouts/AppLayout';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';

// Public Pages
import Home from '../pages/public/Home';
import Explore from '../pages/public/Explore';
import ExploreMap from '../pages/public/ExploreMap';
import Categories from '../pages/public/Categories';
import CategoryDetail from '../pages/public/CategoryDetail';
import ResourceDetail from '../pages/public/ResourceDetail';
import HowItWorks from '../pages/public/HowItWorks';
import Impact from '../pages/public/Impact';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';
import Unauthorized from '../pages/public/Unauthorized';

// Individual Pages
import IndividualDashboard from '../pages/individual/IndividualDashboard';
import MyRequests from '../pages/individual/MyRequests';
import MyPurchases from '../pages/individual/MyPurchases';
import WishlistPage from '../pages/individual/WishlistPage';

// Provider Pages
import ProviderDashboard from '../pages/provider/ProviderDashboard';
import MyResources from '../pages/provider/MyResources';
import AddEditResource from '../pages/provider/AddEditResource';
import ProviderRequests from '../pages/provider/ProviderRequests';
import PickupManagement from '../pages/provider/PickupManagement';
import ProviderImpact from '../pages/provider/ProviderImpact';

// NGO Pages
import NgoDashboard from '../pages/ngo/NgoDashboard';
import NgoNeeds from '../pages/ngo/NgoNeeds';
import AddEditNeed from '../pages/ngo/AddEditNeed';
import NgoRequests from '../pages/ngo/NgoRequests';
import ReceivedResources from '../pages/ngo/ReceivedResources';
import NgoImpact from '../pages/ngo/NgoImpact';

// Delivery Partner Pages
import DeliveryDashboard from '../pages/delivery/DeliveryDashboard';
import AvailableTasks from '../pages/delivery/AvailableTasks';
import ActiveDelivery from '../pages/delivery/ActiveDelivery';
import DeliveryHistory from '../pages/delivery/DeliveryHistory';
import DeliveryEarnings from '../pages/delivery/DeliveryEarnings';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import UserManagement from '../pages/admin/UserManagement';
import ResourceManagement from '../pages/admin/ResourceManagement';
import VerificationManagement from '../pages/admin/VerificationManagement';
import ReportManagement from '../pages/admin/ReportManagement';
import AnalyticsPage from '../pages/admin/AnalyticsPage';
import AuditLogsPage from '../pages/admin/AuditLogsPage';

// Shared Authenticated Pages
import NotificationsPage from '../pages/shared/NotificationsPage';
import ProfilePage from '../pages/shared/ProfilePage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. Public Visitor Experience Layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/explore/map" element={<ExploreMap />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:categoryName" element={<CategoryDetail />} />
        <Route path="/resources/:id" element={<ResourceDetail />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Route>

      {/* 2. Authenticated Experience Layout */}
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        {/* INDIVIDUAL Role Routes */}
        <Route
          path="/app/dashboard"
          element={
            <RoleRoute roles={['INDIVIDUAL', 'PROVIDER', 'NGO', 'ADMIN', 'DELIVERY_PARTNER']}>
              <IndividualDashboard />
            </RoleRoute>
          }
        />
        <Route path="/app/requests" element={<MyRequests />} />
        <Route path="/app/purchases" element={<MyPurchases />} />
        <Route path="/app/wishlist" element={<WishlistPage />} />

        {/* PROVIDER Role Routes */}
        <Route
          path="/provider/dashboard"
          element={
            <RoleRoute roles={['PROVIDER', 'ADMIN']}>
              <ProviderDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/provider/resources"
          element={
            <RoleRoute roles={['PROVIDER', 'ADMIN']}>
              <MyResources />
            </RoleRoute>
          }
        />
        <Route
          path="/provider/resources/new"
          element={
            <RoleRoute roles={['PROVIDER', 'NGO', 'INDIVIDUAL', 'ADMIN']}>
              <AddEditResource />
            </RoleRoute>
          }
        />
        <Route
          path="/provider/requests"
          element={
            <RoleRoute roles={['PROVIDER', 'ADMIN']}>
              <ProviderRequests />
            </RoleRoute>
          }
        />
        <Route
          path="/provider/pickups"
          element={
            <RoleRoute roles={['PROVIDER', 'ADMIN']}>
              <PickupManagement />
            </RoleRoute>
          }
        />
        <Route
          path="/provider/impact"
          element={
            <RoleRoute roles={['PROVIDER', 'ADMIN']}>
              <ProviderImpact />
            </RoleRoute>
          }
        />

        {/* NGO Role Routes */}
        <Route
          path="/ngo/dashboard"
          element={
            <RoleRoute roles={['NGO', 'ADMIN']}>
              <NgoDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/ngo/needs"
          element={
            <RoleRoute roles={['NGO', 'ADMIN']}>
              <NgoNeeds />
            </RoleRoute>
          }
        />
        <Route
          path="/ngo/needs/new"
          element={
            <RoleRoute roles={['NGO', 'ADMIN']}>
              <AddEditNeed />
            </RoleRoute>
          }
        />
        <Route
          path="/ngo/requests"
          element={
            <RoleRoute roles={['NGO', 'ADMIN']}>
              <NgoRequests />
            </RoleRoute>
          }
        />
        <Route
          path="/ngo/received"
          element={
            <RoleRoute roles={['NGO', 'ADMIN']}>
              <ReceivedResources />
            </RoleRoute>
          }
        />
        <Route
          path="/ngo/impact"
          element={
            <RoleRoute roles={['NGO', 'ADMIN']}>
              <NgoImpact />
            </RoleRoute>
          }
        />

        {/* DELIVERY PARTNER Role Routes */}
        <Route
          path="/delivery/dashboard"
          element={
            <RoleRoute roles={['DELIVERY_PARTNER', 'ADMIN']}>
              <DeliveryDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/delivery/tasks"
          element={
            <RoleRoute roles={['DELIVERY_PARTNER', 'ADMIN']}>
              <AvailableTasks />
            </RoleRoute>
          }
        />
        <Route
          path="/delivery/active"
          element={
            <RoleRoute roles={['DELIVERY_PARTNER', 'ADMIN']}>
              <ActiveDelivery />
            </RoleRoute>
          }
        />
        <Route
          path="/delivery/history"
          element={
            <RoleRoute roles={['DELIVERY_PARTNER', 'ADMIN']}>
              <DeliveryHistory />
            </RoleRoute>
          }
        />
        <Route
          path="/delivery/earnings"
          element={
            <RoleRoute roles={['DELIVERY_PARTNER', 'ADMIN']}>
              <DeliveryEarnings />
            </RoleRoute>
          }
        />

        {/* ADMIN Role Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <RoleRoute roles={['ADMIN']}>
              <AdminDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <RoleRoute roles={['ADMIN']}>
              <UserManagement />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/resources"
          element={
            <RoleRoute roles={['ADMIN']}>
              <ResourceManagement />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/verification"
          element={
            <RoleRoute roles={['ADMIN']}>
              <VerificationManagement />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <RoleRoute roles={['ADMIN']}>
              <ReportManagement />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <RoleRoute roles={['ADMIN']}>
              <AnalyticsPage />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/audit-logs"
          element={
            <RoleRoute roles={['ADMIN']}>
              <AuditLogsPage />
            </RoleRoute>
          }
        />

        {/* Shared Authenticated Pages */}
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      {/* Catch-all Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
