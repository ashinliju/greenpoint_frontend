
import React from 'react'
import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate=useNavigate()
  const userToken=sessionStorage.getItem('userToken')
  const userData=JSON.parse(sessionStorage.getItem("user"))

  const logout=()=>{
    sessionStorage.clear()
    navigate('/')
  }
  return (
    <div>
      <Navbar
        fluid
        rounded
        className="sticky top-0 z-50 border-b border-green-100 bg-green-50 px-4 py-3 shadow-md dark:border-green-800 dark:bg-green-950"
      >
        <NavbarBrand href="">
          <img
            src="https://static.vecteezy.com/system/resources/previews/006/961/235/original/green-pin-location-with-leaf-inside-free-vector.jpg"
            className="mr-3 h-9 w-9 rounded-full object-cover sm:h-10 sm:w-10"
            alt="Flowbite React Logo"
          />
          <span className="self-center whitespace-nowrap text-xl font-extrabold tracking-wide text-green-800 dark:text-green-300">
            Green Points
          </span>
        </NavbarBrand>

        <div className="flex md:order-2">
{
  userToken ?
<div>

   <Dropdown
            arrowIcon={false}
            inline
            label={
              <Avatar
                alt="User settings"
                img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                rounded
                bordered
                color="success"
              />
            }
          >
            <DropdownHeader>
              <span className="block text-sm">{userData?.username}</span>
              <span className="block truncate text-sm font-medium">
                {userData?.email}
              </span>
            </DropdownHeader>

            <Link to='/profile'>
              <DropdownItem>Profile</DropdownItem>
            </Link>

            <DropdownDivider />
            <DropdownItem onClick={logout}>Sign out</DropdownItem>
          </Dropdown>


</div>
  :
            <div className="p-2">
<Link to='/login'>
  <Button className="rounded-lg bg-green-700 px-5 py-2 font-semibold text-white shadow-sm transition duration-300 hover:bg-green-800 focus:ring-4 focus:ring-green-200">
    Login
  </Button>
  </Link>
</div>
}
         
          <NavbarToggle />
        </div>

        <NavbarCollapse>
          <Link
            to="/"
            className="rounded-lg bg-green-700 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-green-800"
          >
            Home
          </Link>

          {
            userToken ?
              <div>
                <Link
            to="/activities"
            className="rounded-lg px-4 py-2 font-medium text-green-800 transition hover:bg-green-100 hover:text-green-950 dark:text-green-300 dark:hover:bg-green-900"
          >
            Activities
          </Link>

          <Link
            to="/achievements"
            className="rounded-lg px-4 py-2 font-medium text-green-800 transition hover:bg-green-100 hover:text-green-950 dark:text-green-300 dark:hover:bg-green-900"
          >
            Achievements
          </Link>

          <Link
            to="/leaderboard"
            className="rounded-lg px-4 py-2 font-medium text-green-800 transition hover:bg-green-100 hover:text-green-950 dark:text-green-300 dark:hover:bg-green-900"
          >
            Leaderboard
          </Link>
              </div>
            :
            <div>
              
            </div>
          }
        </NavbarCollapse>
      </Navbar>
    </div>
  )
}
