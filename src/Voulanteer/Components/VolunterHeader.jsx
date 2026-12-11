import React from "react";
import { Link } from "react-router-dom";
import {
  Dropdown,
  DropdownHeader,
  DropdownItem,
  Avatar,
  Button,
} from "flowbite-react";

import {
  HiOutlineUser,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

export default function VolunterHeader() {
  return (
    <header className="w-full bg-green-900 px-5 py-3 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-4">

        {/* Logo */}
        <h2 className="text-lg font-bold text-white">
          GreenPoints
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-1 flex-wrap items-center justify-center gap-2">
          <Link
            to="/volunteerdashboard"
            className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-green-800"
          >
            Dashboard
          </Link>

          <Link
            to="/volunteercollection"
            className="rounded-lg px-3 py-2 text-sm font-medium text-white transition hover:bg-green-800"
          >
            Collection Requests
          </Link>

          {/* <Link
            to="/volunteercollectionstatus"
            className="rounded-lg px-3 py-2 text-sm font-medium text-white transition hover:bg-green-800"
          >
            My Collections
          </Link> */}

          <Link
            to="/volunteercollectionhistory"
            className="rounded-lg px-3 py-2 text-sm font-medium text-white transition hover:bg-green-800"
          >
            Collection History
          </Link>
        </nav>

        {/* Profile and Logout Dropdowns */}
        <div className="flex items-center gap-3">

          {/* Profile Dropdown */}
          <Dropdown
            arrowIcon={false}
            inline
            label={
              <Avatar
                rounded
                bordered
                color="success"
                img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                alt="Profile"
              />
            }
          >
            <DropdownHeader>
              <span className="block text-sm font-semibold">
                Volunteer
              </span>
              <span className="block truncate text-xs text-gray-500">
                volunteer@gmail.com
              </span>
            </DropdownHeader>

            <DropdownItem>
              <Link
                to="/volunteerprofile"
                className="flex w-full items-center gap-2"
              >
                <HiOutlineUser size={18} />
                My Profile
              </Link>
            </DropdownItem>
          </Dropdown>

          {/* Logout Dropdown */}
<Link to="">
  <Button color="failure"  className="flex items-center gap-2 text-white font-bold ">
    <HiOutlineArrowRightOnRectangle size={19} />
    Logout
  </Button>
</Link>

        </div>
      </div>
    </header>
  );
}