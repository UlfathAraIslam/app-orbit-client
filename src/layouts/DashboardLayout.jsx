import React from 'react';
import { NavLink, Outlet } from 'react-router';
import {
  FaHome,
  FaBoxOpen,
  FaMoneyCheckAlt,
  FaUserEdit,
  FaSearchLocation
} from 'react-icons/fa';

const DashboardLayout = () => {
  return (
    <div className="drawer lg:drawer-open">
      {/* Toggle Checkbox */}
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      {/* Main Content */}
      <div className="drawer-content flex flex-col min-h-screen bg-base-100">

        {/* Top Navbar - visible only on small & medium devices */}
        <div className="w-full navbar bg-base-300 lg:hidden">
          <div className="flex-none">
            <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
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

      {/* Sidebar Drawer */}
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
              <FaBoxOpen className="inline-block mr-2" />
              My Profile
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/addProduct">
              <FaMoneyCheckAlt className="inline-block mr-2" />
              Add Product
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/myProduct">
              <FaSearchLocation className="inline-block mr-2" />
              My Product
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default DashboardLayout;
