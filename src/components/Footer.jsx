import React from 'react'
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
  FaGlobe,
  FaLeaf
} from "react-icons/fa";

export default function Footer() {
  return (
    <div>
<footer className="bg-gradient-to-br from-gray-950 via-green-950 to-black text-white">

  <div className="mx-auto max-w-screen-xl px-6 py-14">

    {/* Top Section */}
    <div className="grid grid-cols-1 gap-100 md:grid-cols-2">

      {/* Logo & Description */}
      <div>
        <a href="#" className="mb-5 flex items-center gap-3">
          <img
            src="https://static.vecteezy.com/system/resources/previews/006/961/235/original/green-pin-location-with-leaf-inside-free-vector.jpg"
            className="h-12 w-12 rounded-full border-2 border-green-400 object-cover"
            alt="Green Points Logo"
          />

          <span className="text-2xl font-extrabold tracking-wide text-green-400">
            Green Points
          </span>
        </a>

        <p className="max-w-sm text-sm leading-7 text-gray-400">
          Growing a greener future through sustainable habits, recycling,
          and rewarding eco-friendly actions. Together, let's make every
          action count!
        </p>

        <div className="mt-5 flex gap-3">
          <a href="#" className="rounded-full bg-green-900 p-3 text-green-300 transition hover:bg-green-500 hover:text-white">
            <FaFacebookF />
          </a>

          <a href="#" className="rounded-full bg-green-900 p-3 text-green-300 transition hover:bg-green-500 hover:text-white">
            <FaInstagram />
          </a>

          <a href="#" className="rounded-full bg-green-900 p-3 text-green-300 transition hover:bg-green-500 hover:text-white">
            <FaTwitter />
          </a>

          <a href="#" className="rounded-full bg-green-900 p-3 text-green-300 transition hover:bg-green-500 hover:text-white">
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      {/* Quick Links */}
      {/* <div>
        <h2 className="mb-6 text-lg font-bold text-green-400">
          Quick Links
        </h2>

        <ul className="space-y-4 text-sm text-gray-400">
          <li>
            <a href="#" className="transition hover:pl-2 hover:text-green-400">
              About
            </a>
          </li>

          <li>
            <a href="#" className="transition hover:pl-2 hover:text-green-400">
              Privacy Policy
            </a>
          </li>

          <li>
            <a href="#" className="transition hover:pl-2 hover:text-green-400">
              Terms & Conditions
            </a>
          </li>

          <li>
            <a href="#" className="transition hover:pl-2 hover:text-green-400">
              Contact
            </a>
          </li>
        </ul>
      </div> */}

      {/* Contact */}
      <div>
        <h2 className="mb-6 text-lg font-bold text-green-400">
          Get In Touch
        </h2>

        <ul className="space-y-5 text-sm text-gray-400">
          <li className="flex items-center gap-3">
            <FaEnvelope className="text-lg text-green-400" />
            support@greenpoints.com
          </li>

          <li className="flex items-center gap-3">
            <FaGlobe className="text-lg text-green-400" />
            www.greenpoints.com
          </li>

          <li className="flex items-center gap-3">
            <FaLeaf className="text-lg text-green-400" />
            Let's make Earth greener!
          </li>
        </ul>
      </div>

    </div>

    {/* Divider */}
    <div className="my-10 border-t border-green-900"></div>

    {/* Bottom Section */}
    <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">

      <p className="text-sm text-gray-400">
        © 2026{" "}
        <span className="font-bold text-green-400">Green Points™</span>
        . All Rights Reserved.
      </p>

      <p className="text-sm font-medium text-green-400">
        Growing a greener future, one point at a time. 🌱
      </p>

    </div>

  </div>
</footer>
    </div>
  )
}
