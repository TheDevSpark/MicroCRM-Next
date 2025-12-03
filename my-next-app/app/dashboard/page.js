"use client";
import Link from "next/link";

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
import { useState } from "react";

export default function Dashboard() {
  const [open, setOpen] = useState(false);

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

  return (
    <div className="flex bg-[#f8fafc] min-h-screen relative">

      {/* Mobile Toggle Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      {/* Sidebar for Desktop */}
      <aside className="w-64 bg-gray-800 text-white flex-col fixed top-0 left-0 h-full hidden md:flex z-50">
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

      {/* Mobile Sidebar */}
      {open && (
        <aside className="w-64 bg-gray-800 text-white flex flex-col fixed top-0 left-0 h-full z-[60] md:hidden">
          <div className="flex justify-between items-center px-6 py-4">
            <h2 className="text-xl font-bold">MicroCRM</h2>
            <button onClick={() => setOpen(false)} className="text-white text-xl">✕</button>
          </div>

          <nav className="flex-1 px-4 overflow-y-auto">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.name === "Clients" ? "/clients" : "#"}
                onClick={() => setOpen(false)}
              >
                <div className="flex items-center p-3 rounded-lg cursor-pointer hover:bg-gray-700">
                  <span className="mr-3">{item.icon}</span>
                  <span>{item.name}</span>
                </div>
              </Link>
            ))}
          </nav>
        </aside>
      )}

      {/* MAIN CONTENT */}
      <main className="w-full md:ml-64 p-4 sm:p-6 lg:p-8">

        {/* Top Bar */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-center mb-8">
          <div className="relative w-full lg:w-[600px]">
            <input
              type="text"
              placeholder="Search..."
              className="w-full p-3 pl-12 rounded-lg border border-[#666679]  bg-[#f1f5f9]"
            />
            <CiSearch
              size={24}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
            />
          </div>

          <div className="flex items-center gap-6 text-gray-700">
            <button className="relative">
              <GoBell size={25} />
              <span className="absolute -top-1 -right-2 w-3 h-3 bg-red-500 text-white rounded-full text-xs"></span>
            </button>

            <div className="w-10 h-10 rounded-full bg-[#7263f2] text-white flex items-center justify-center">
              <AiOutlineUser size={24}/>
            </div>
          </div>
        </div>

        <div className="p-2 sm:p-4 lg:p-6">
          <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>
          <p className="text-gray-500 mb-6">
            Welcome back! Here's what's happening with your business.
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white p-4 rounded-xl border border-[#dcdcdd] shadow flex justify-between items-center transition transform hover:scale-105">
              <div>
                <p className="text-gray-500 text-md">Active Clients</p>
                <p className="text-lg font-semibold">24</p>
              </div>
              <div className="bg-[#5547fa] text-white p-3 rounded-lg">
                <AiOutlineUsergroupAdd size={22} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#dcdcdd] shadow flex justify-between items-center transition transform hover:scale-105">
              <div>
                <p className="text-gray-500 text-md">Active Projects</p>
                <p className="text-lg font-semibold">18</p>
              </div>
              <div className="bg-[#a436ff] text-white p-3 rounded-lg">
                <MdFolderCopy size={22} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow border border-[#dcdcdd] flex justify-between items-center transition transform hover:scale-105">
              <div>
                <p className="text-gray-500 text-md">Pending Invoices</p>
                <p className="text-lg font-semibold">7</p>
              </div>
              <div className="bg-[#00a4c8] text-white p-3 rounded-lg">
                <LiaFileInvoiceSolid size={22} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#dcdcdd] shadow flex justify-between items-center transition transform hover:scale-105">
              <div>
                <p className="text-gray-500 text-md">Monthly Earnings</p>
                <p className="text-lg font-semibold">$12,450</p>
              </div>
              <div className="bg-[#00ab71] text-white p-3 rounded-lg">
                <FiDollarSign size={22} />
              </div>
            </div>
          </div>

          {/* Overview + Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Project Overview */}
            <div className="col-span-2 bg-white p-6 rounded-xl shadow">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
                <h2 className="text-lg font-semibold">Project Overview</h2>
                <button className="px-4 py-2 border bg-[#f3f4f6] hover:bg-indigo-600 hover:text-[white] border-[#dcdcdd] rounded-lg text-sm text-gray-600">
                  View Full Board
                </button>
              </div>

              {/* Overview Stats */}
              <div className="flex flex-wrap gap-6 mb-4">
                <div className="text-center transition transform hover:scale-105">
                  <p className="text-gray-500">To Do</p>
                  <p className="text-xl font-bold text-indigo-600">5</p>
                </div>

                <div className="text-center transition transform hover:scale-105">
                  <p className="text-gray-500">In Progress</p>
                  <p className="text-xl font-bold text-purple-600">8</p>
                </div>

                <div className="text-center transition transform hover:scale-105">
                  <p className="text-gray-500">Review</p>
                  <p className="text-xl font-bold text-yellow-600">3</p>
                </div>

                <div className="text-center transition transform hover:scale-105">
                  <p className="text-gray-500">Completed</p>
                  <p className="text-xl font-bold text-green-600">12</p>
                </div>
              </div>

              {/* Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-indigo-50 shadow transition transform hover:scale-105">
                  <h3 className="font-semibold">Website Redesign</h3>
                  <p className="text-gray-500 text-sm">ABC Corp</p>

                  <div className="flex justify-between mt-2">
                    <span className="text-gray-500 text-sm">Dec 5</span>
                    <span className="bg-red-200 text-red-700 px-2 py-1 rounded text-xs">
                      High
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-purple-50 shadow transition transform hover:scale-105">
                  <h3 className="font-semibold">Logo Design</h3>
                  <p className="text-gray-500 text-sm">Tech Start</p>

                  <div className="flex justify-between mt-2">
                    <span className="text-gray-500 text-sm">Dec 3</span>
                    <span className="bg-red-200 text-red-700 px-2 py-1 rounded text-xs">
                      High
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-yellow-50 shadow transition transform hover:scale-105">
                  <h3 className="font-semibold">Brand Strategy</h3>
                  <p className="text-gray-500 text-sm">Brand Plus</p>

                  <div className="flex justify-between mt-2">
                    <span className="text-gray-500 text-sm">Dec 2</span>
                    <span className="bg-yellow-200 text-yellow-700 px-2 py-1 rounded text-xs">
                      Medium
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-green-50 shadow transition transform hover:scale-105">
                  <h3 className="font-semibold">Social Media</h3>
                  <p className="text-gray-500 text-sm">Marketing Pro</p>

                  <div className="flex justify-between mt-2">
                    <span className="text-gray-500 text-sm">Nov 28</span>
                    <span className="bg-green-200 text-green-700 px-2 py-1 rounded text-xs">
                      Low
                    </span>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-green-50 shadow transition transform hover:scale-105">
                   <h3 className="font-semibold">Mobile App</h3>
                    <p className="text-gray-500 text-sm">XYZ Inc</p> 
                    <div className="flex justify-between mt-2">
                       <span className="text-gray-500 text-sm">Dec 8</span>
                        <span className="bg-green-200 text-green-700 px-2 py-1 rounded text-xs"> Medium </span>
                         </div>
                          </div>
                <div className="p-4 rounded-xl bg-[#faf5ff] shadow transition transform hover:scale-105">
                   <h3 className="font-semibold">SEO Optimization</h3>
                    <p className="text-gray-500 text-sm">Digital Co</p>
                     <div className="flex justify-between mt-2">
                       <span className="text-gray-500 text-sm">Dec 6</span>
                        <span className="bg-green-200 text-green-700 px-2 py-1 rounded text-xs"> Low </span>
                         </div> 
                         </div>
              </div>
            </div>

            {/* Quick Actions + Recent Activity */}
            <div className="flex flex-col gap-6">

              {/* Quick Actions */}
              <div className="bg-white p-5 rounded-xl shadow">
                <h2 className="text-md font-bold mb-4">Quick Actions</h2>

                <div className="flex flex-col gap-3 ">
                  <button className="p-2 text-[15px] border transition transform hover:scale-105 border-[#dcdcdd] rounded-lg bg-gray-100 flex items-center gap-2">
                    <AiOutlineUsergroupAdd size={20} color="#503af6" /> Add Client
                  </button>

                  <button className="p-2 text-[15px] border transition transform hover:scale-105 border-[#dcdcdd] rounded-lg bg-gray-100 flex items-center gap-2">
                    <MdFolderCopy size={19} color="#9810fa" /> Add Project
                  </button>

                  <button className="p-2 text-[15px] border transition transform hover:scale-105 border-[#dcdcdd] rounded-lg bg-gray-100 flex items-center gap-2">
                    <LiaFileInvoiceSolid size={20} color="#3badc9" /> Generate Invoice
                  </button>

                  <button className="p-2 text-[15px] border transition transform hover:scale-105 border-[#dcdcdd] rounded-lg bg-gray-100 flex items-center gap-2">
                    <FiMessageSquare size={20} color="#009966" /> Send Message
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>

                <div className="flex flex-col gap-3">

                  <div className="rounded-lg hover:bg-gray-100 transition p-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#ad46ff]"></span>
                      <h3 className="font-medium">New project created</h3>
                    </div>
                    <p className="text-sm text-gray-500 px-4">2 hours ago</p>
                  </div>

                  <div className="rounded-lg hover:bg-gray-100 transition p-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#00b8db]"></span>
                      <h3 className="font-medium">Invoice sent to ABC Corp</h3>
                    </div>
                    <p className="text-sm text-gray-500 px-4">5 hours ago</p>
                  </div>

                  <div className="rounded-lg hover:bg-gray-100 transition p-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#00bc7d]"></span>
                      <h3 className="font-medium">Client message received</h3>
                    </div>
                    <p className="text-sm text-gray-500 px-4">1 day ago</p>
                  </div>

                </div>
              </div>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}
