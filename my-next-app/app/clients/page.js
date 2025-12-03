"use client";
import Link from "next/link";
import { useState } from "react";

import {
  AiOutlineTeam,
  AiOutlineProduct,
  AiOutlineUsergroupAdd,AiOutlineUser,
  AiOutlineRobot,
} from "react-icons/ai";

import {
  FiMessageSquare,
  FiSettings,
  FiDollarSign,
} from "react-icons/fi";

import { LiaFileInvoiceSolid } from "react-icons/lia";
import { MdFolderCopy } from "react-icons/md";
import { GoBell } from "react-icons/go";
import { CiSearch } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEye } from "react-icons/fa";
import { BsPencilSquare } from "react-icons/bs";
import { FaPlus } from "react-icons/fa6";

export default function ClientsPage() {
  const [openSidebar, setOpenSidebar] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <AiOutlineProduct size={22} /> },
    { name: "Clients", icon: <AiOutlineUsergroupAdd size={22} /> },
    { name: "Projects", icon: <MdFolderCopy size={22} /> },
    { name: "AI Assistant", icon: <AiOutlineRobot size={22} /> },
    { name: "Invoices", icon: <LiaFileInvoiceSolid size={22} /> },
    { name: "WhatsApp", icon: <FiMessageSquare size={22} /> },
    { name: "Team", icon: <AiOutlineTeam size={22} /> },
    { name: "Settings", icon: <FiSettings size={22} /> },
  ];

  const clients = [
    { name: "ABC Corporation", email: "contact@abc.com", phone: "+1 234 567 8900", country: "USA", projects: 5, status: "Active" },
    { name: "XYZ Industries", email: "info@xyz.com", phone: "+1 234 567 8901", country: "Canada", projects: 3, status: "Active" },
    { name: "Tech Startup Inc", email: "hello@techstartup.com", phone: "+1 234 567 8902", country: "UK", projects: 8, status: "Active" },
    { name: "Digital Marketing Co", email: "contact@digital.com", phone: "+1 234 567 8903", country: "Australia", projects: 2, status: "Inactive" },
    { name: "Brand Plus Agency", email: "team@brandplus.com", phone: "+1 234 567 8904", country: "USA", projects: 6, status: "Active" },
    { name: "Creative Solutions", email: "info@creative.com", phone: "+1 234 567 8905", country: "Germany", projects: 4, status: "Active" }
  ];

  return (
    <div className="flex bg-[#f8fafc]">

      {/* MOBILE MENU BUTTON */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded-lg shadow"
        onClick={() => setOpenSidebar(!openSidebar)}
      >
        ☰
      </button>

      {/* SIDEBAR */}
      <aside
        className={`w-64 bg-gray-800 text-white flex flex-col fixed top-0 left-0 h-full transition-all duration-300 md:translate-x-0 
        ${openSidebar ? "translate-x-0" : "-translate-x-64"}`}
      >
        <div className="text-2xl font-bold p-6">MicroCRM</div>

        <nav className="flex-1 px-4 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.name === "Clients" ? "/clients" : "#"}
            >
              <div className="flex items-center p-3 rounded-lg cursor-pointer hover:bg-gray-700">
                <span className="mr-3">{item.icon}</span>
                <span>{item.name}</span>
              </div>
            </Link>
          ))}
        </nav>
      </aside>

      {/* MAIN AREA */}
      <main className="md:ml-64 p-4 sm:p-6 md:p-8 w-full">

        {/* TOP BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="relative w-full md:w-[450px]">
            <input
              type="text"
              placeholder="Search..."
              className="w-full p-3 pl-12 rounded-lg border border-[#dcdcdd] bg-[#f1f5f9] focus:ring-2 focus:ring-purple-300 outline-none"
            />
            <CiSearch
              size={22}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
            />
          </div>

          <div className="flex items-center gap-6 text-gray-700">
            <button className="relative">
              <GoBell size={25} />
            </button>

            <div className="w-10 h-10 rounded-full bg-[#7263f2] text-white flex items-center justify-center">
               <AiOutlineUser size={24}/>
            </div>
          </div>
        </div>

       {/* PAGE TITLE */}
<div className="p-2 sm:p-4">

  {/* FLEX FOR DESKTOP / COLUMN FOR MOBILE */}
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">

    {/* LEFT SIDE */}
    <div>
      <h1 className="text-xl sm:text-2xl font-semibold mb-1">Clients</h1>
      <p className="text-gray-500">Manage your client relationships</p>
    </div>

    {/* RIGHT SIDE BUTTON */}
   <button className="flex items-center gap-2 px-5 py-2 bg-[#6534f7] text-white rounded-xl hover:bg-purple-700">
  <FaPlus className="text-white text-lg" />
  <span>Add New Client</span>
</button>

  </div>
</div>
        <div className="mt-6">

          {/* Search + Filter Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-5">
            <input
              type="text"
              placeholder="Search clients..."
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-300 outline-none"
            />

            <button className="px-5 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-100">
              Filter
            </button>

            <button className="px-5 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-100">
              Export
            </button>
          </div>

        {/* TABLE + MOBILE CARDS */}
<div className="mt-5">

  {/* Desktop Table */}
  <div className="hidden md:block overflow-x-auto rounded-xl shadow bg-white">
    <table className="w-full border-collapse">
      <thead className="bg-gray-50 text-gray-600 text-sm">
        <tr>
          <th className="p-4 text-left">Client</th>
          <th className="p-4 text-left">Email</th>
          <th className="p-4 text-left">Phone</th>
          <th className="p-4 text-left">Country</th>
          <th className="p-4 text-left">Projects</th>
          <th className="p-4 text-left">Status</th>
          <th className="p-4 text-left">Actions</th>
        </tr>
      </thead>

      <tbody className="text-sm">
        {clients.map((client, i) => (
          <tr key={i} className="border-t hover:bg-gray-50">
            <td className="p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gray-200 grid place-items-center font-semibold">
                {client.name.charAt(0)}
              </div>
              {client.name}
            </td>
            <td className="p-4">{client.email}</td>
            <td className="p-4">{client.phone}</td>
            <td className="p-4">{client.country}</td>
            <td className="p-4">{client.projects}</td>

            <td className="p-4">
              <span className={`px-3 py-1 text-xs rounded-full 
                ${client.status === "Active"
                  ? "bg-green-100 text-green-600"
                  : "bg-gray-200 text-gray-600"}`}
              >
                {client.status}
              </span>
            </td>

            <td className="p-4 flex gap-3 text-lg text-gray-700">
              <FaRegEye className="cursor-pointer" />
              <BsPencilSquare className="cursor-pointer" />
              <RiDeleteBin6Line className="cursor-pointer" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* MOBILE BEAUTIFUL CARDS */}
  <div className="md:hidden space-y-4">
    {clients.map((client, index) => (
      <div key={index} className="bg-white rounded-2xl shadow p-4 border border-gray-200">

        {/* Top Row - Avatar + Name + Status */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gray-200 grid place-items-center font-bold text-lg">
              {client.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-[16px]">{client.name}</h3>
              <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-600">
                {client.status}
              </span>
            </div>
          </div>

          {/* 3-dot menu (optional) */}
          <button className="text-gray-500 text-xl">⋮</button>
        </div>

        {/* Info */}
        <div className="mt-4 space-y-1 text-gray-600 text-sm">
          <p>{client.email}</p>
          <p>{client.phone}</p>
          <p>{client.country}</p>
        </div>

        {/* Projects count */}
        <div className="mt-3 text-sm font-medium text-gray-700">
          {client.projects} projects
        </div>

        {/* Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 py-2 rounded-xl border border-gray-300 hover:bg-gray-100">
            <FaRegEye /> View
          </button>
          <button className="flex items-center justify-center gap-2 py-2 rounded-xl border border-gray-300 hover:bg-gray-100">
            <BsPencilSquare /> Edit
          </button>
        </div>
      </div>
    ))}
  </div>

</div>


          {/* Pagination */}
          <div className="flex flex-col sm:flex-row justify-between items-center mt-4 text-sm text-gray-600 gap-3">
            <span>Showing 1 to 6 of 24 clients</span>

            <div className="flex gap-2">
              <button className="px-3 py-1 border hover:bg-gray-200 rounded-lg">Previous</button>
              <button className="px-3 py-1 bg-black text-white rounded-lg">1</button>
              <button className="px-3 py-1 border hover:bg-gray-200 rounded-lg">2</button>
              <button className="px-3 py-1 border hover:bg-gray-200 rounded-lg">3</button>
              <button className="px-3 py-1 border hover:bg-gray-200 rounded-lg">Next</button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
