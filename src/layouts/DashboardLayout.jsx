import React from 'react';
import { NavLink, Outlet } from 'react-router';
import {
  FaHome,
  FaBoxOpen,
  FaMoneyCheckAlt,
  FaUserEdit,
  FaUserShield,
  FaUsersCog,
  FaTasks
} from 'react-icons/fa';
import useAuth from '../hooks/useAuth';
import useUserRole from '../hooks/useUserRole';

const DashboardLayout = () => {
  // eslint-disable-next-line no-unused-vars
  const { user, loading: authLoading } = useAuth();
  const { role: roleData, roleLoading } = useUserRole();
  console.log(roleData);

  if (authLoading || roleLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      {/* Main Content */}
      <div className="drawer-content flex flex-col min-h-screen bg-base-100">
        <div className="w-full navbar bg-base-300 lg:hidden">
          <div className="flex-none">
            <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </label>
          </div>
          <div className="ml-4 text-xl font-semibold">Dashboard</div>
        </div>

        {/* Outlet for Nested Routes */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>

      {/* Sidebar */}
      <div className="drawer-side z-40">
        <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
        <ul className="menu p-4 w-72 min-h-full bg-base-200 text-base-content space-y-1">

          <li>
            <NavLink to="/">
              <FaHome className="inline-block mr-2" />
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/myProfile">
              <FaUserEdit className="inline-block mr-2" />
              My Profile
            </NavLink>
          </li>

          {/* Role-based navigation */}
          {roleData === 'user' && (
            <>
              <li>
                <NavLink to="/dashboard/addProduct">
                  <FaMoneyCheckAlt className="inline-block mr-2" />
                  Add Product
                </NavLink>
              </li>
              <li>
                <NavLink to="/dashboard/myProduct">
                  <FaBoxOpen className="inline-block mr-2" />
                  My Product
                </NavLink>
              </li>
            </>
          )}

          {roleData === 'moderator' && (
            <li>
              <NavLink to="/dashboard/reviewProducts">
                <FaTasks className="inline-block mr-2" />
                Product Review Queue
              </NavLink>
              <NavLink to="/dashboard/reportedContents">
                <FaTasks className="inline-block mr-2" />
                Reported Contents
              </NavLink>
            </li>
          )}

          {roleData === 'admin' && (
            <>
              <li>
                <NavLink to="/dashboard/manageUsers">
                  <FaUsersCog className="inline-block mr-2" />
                  Manage Users
                </NavLink>
              </li>
              <li>
                <NavLink to="/dashboard/manageCoupon">
                  <FaUsersCog className="inline-block mr-2" />
                  Manage Coupon
                </NavLink>
              </li>
              <li>
                <NavLink to="/dashboard/statistics">
                  <FaUsersCog className="inline-block mr-2" />
                  Statistics
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DashboardLayout;
