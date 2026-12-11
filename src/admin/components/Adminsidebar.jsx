import React from 'react'
import {
  Sidebar,
  SidebarItems,
  SidebarItemGroup,
  SidebarItem,
} from "flowbite-react";

import {
  HiOutlineSquares2X2,
  HiOutlineUsers,
  HiOutlineClipboardDocumentCheck,
  HiOutlineBolt,
  HiOutlineGift,
  HiOutlineChartBar,
  HiOutlineCog6Tooth,
  HiOutlineArrowLeftOnRectangle,
} from "react-icons/hi2";

import { GiPlantSeed } from "react-icons/gi";
import { useNavigate } from 'react-router-dom';

export default function Adminsidebar() {

  const navigate=useNavigate()

    const handleLogout = () => {
    // Clear session
    localStorage.clear();
    sessionStorage.clear();

    // Redirect to login
    navigate("/login", { replace: true });
  };
  return (
    <Sidebar className="h-auto w-80 !border-0 !bg-green-900 p-3 shadow-none [&>div]:!bg-green-900">

      {/* Logo */}
      <div className="mb-5 flex items-center gap-3 border-b border-green-700 pb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
          <GiPlantSeed size={30} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">
            GreenPoints
          </h2>
          <p className="text-sm font-medium text-green-200">
            ADMIN PANEL
          </p>
        </div>
      </div>

      <SidebarItems>
        <SidebarItemGroup className="space-y-3">

          <SidebarItem
            href="/admindashboard"
            icon={HiOutlineSquares2X2}
            className="rounded-xl !bg-white !font-semibold !text-green-800 [&>span]:!text-green-800"
          >
            Dashboard
          </SidebarItem>

          <SidebarItem
            href="/users"
            icon={HiOutlineUsers}
            className="rounded-xl !text-white hover:!bg-green-800 [&>span]:!text-white"
          >
            Users
          </SidebarItem>

          <SidebarItem
            href="/adminactivities"
            icon={HiOutlineClipboardDocumentCheck}
            className="rounded-xl !text-white hover:!bg-green-800 [&>span]:!text-white"
          >
            Activities & Verification
          </SidebarItem>

          <SidebarItem
            href="/admin/collectorinfo"
            icon={HiOutlineBolt}
            className="rounded-xl !text-white hover:!bg-green-800 [&>span]:!text-white"
          >
            Collectors
          </SidebarItem>

          {/* <SidebarItem
            href="/admin/rewards"
            icon={HiOutlineGift}
            className="rounded-xl !text-white hover:!bg-green-800 [&>span]:!text-white"
          >
            Rewards
          </SidebarItem> */}

          <SidebarItem
            href="/report"
            icon={HiOutlineChartBar}
            className="rounded-xl !text-white hover:!bg-green-800 [&>span]:!text-white"
          >
            Reports & Analytics
          </SidebarItem>

          {/* <SidebarItem
            href="/admin/settings"
            icon={HiOutlineCog6Tooth}
            className="rounded-xl !text-white hover:!bg-green-800 [&>span]:!text-white"
          >
            Settings
          </SidebarItem> */}

        </SidebarItemGroup>

        {/* Logout */}
    <SidebarItemGroup className="mt-75 border-t border-green-700 pt-5">
      <button
        onClick={handleLogout}
        className="w-full text-left"
      >
        <SidebarItem
          icon={HiOutlineArrowLeftOnRectangle}
          className="rounded-xl !text-red-300 hover:!bg-green-800 [&>span]:!text-red-300"
        >
          Logout
        </SidebarItem>
      </button>
    </SidebarItemGroup>

      </SidebarItems>
    </Sidebar>
  )
}