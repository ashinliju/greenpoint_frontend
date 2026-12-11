
import React from "react";

import {
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
} from "flowbite-react";

import {
  HiOutlineSearch,
  HiOutlineBell,
  HiOutlineMenu,
} from "react-icons/hi";

export default function AdminHeader() {
  return (
    <div className="w-full rounded-t-xl bg-green-50 p-3">

      <div className="flex items-center justify-between border-b border-green-100 bg-white px-4 py-4 sm:px-5">

        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button className="text-green-800 transition hover:text-green-600">
            <HiOutlineMenu size={22} />
          </button>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Admin Dashboard
            </h2>
            <p className="text-xs text-gray-500">
              Welcome back, Admin!
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 sm:gap-5">

          <button className="text-gray-600 transition hover:text-green-700">
            <HiOutlineSearch size={20} />
          </button>

          <button className="text-gray-600 transition hover:text-green-700">
            <HiOutlineBell size={20} />
          </button>

          {/* Profile Dropdown */}
          <Dropdown
            arrowIcon={false}
            inline
            label={
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 font-semibold text-green-800 hover:bg-green-200">
                AD
              </div>
            }
          >
            <DropdownHeader>
              <span className="block text-sm font-semibold text-gray-800">
                Admin Panel
              </span>
              <span className="block truncate text-sm text-gray-500">
                admin@greenpoints.com
              </span>
            </DropdownHeader>

            <DropdownItem>Dashboard</DropdownItem>
            <DropdownItem>Settings</DropdownItem>
            <DropdownDivider />
            <DropdownItem className="text-red-600">
              Logout
            </DropdownItem>
          </Dropdown>

        </div>
      </div>
    </div>
  );
}

