// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { motion } from "framer-motion";
// import { 
//   Home, Trophy, Lightbulb, FileText, Users, BarChart3,
//   Settings, Target, LogIn, UserPlus, User
// } from "lucide-react";
// import { useAuth } from "../../context/AuthContext"; // ✅ import auth
// import Savings from "../../pages/Savings";

// interface NavItem {
//   path: string;
//   icon: React.ComponentType<any>;
//   label: string;
// }

// export function Navbar() {
//   const location = useLocation();
//   const { user, logout } = useAuth();
//   const [menuOpen, setMenuOpen] = useState(false);

//   const navItems: NavItem[] = [
//     { path: "/", icon: Home, label: "Dashboard" },
//     { path: "/challenges", icon: Target, label: "Challenges" },
//     { path: "/tips", icon: Lightbulb, label: "Tips" },
//     { path: "/report", icon: FileText, label: "Report" },
//     { path: "/leaderboard", icon: Trophy, label: "Leaderboard" },
//     { path: "/community", icon: Users, label: "Community" },
//     { path: "/reports", icon: BarChart3, label: "Reports" },
//     ...(user ? [{ path: "/settings", icon: Settings, label: "Settings" }] : []), // ✅ only if logged in
//   ];

//   return (
//     <>
//       {/* Desktop Navbar */}
//       <nav className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex-col z-40">
//         <div className="p-6 flex justify-between items-center">
//           <Link to="/" className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
//               <span className="text-white font-bold text-xl">🌱</span>
//             </div>
//             <span className="text-xl font-bold text-gray-800">SustainTracker</span>
//           </Link>
//         </div>

//         <div className="flex-1 px-4">
//           {navItems.map((item) => {
//             const Icon = item.icon;
//             const isActive = location.pathname === item.path;
//             return (
//               <Link key={item.path} to={item.path} className="block mb-2">
//                 <motion.div
//                   className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
//                     isActive
//                       ? "bg-primary-50 text-primary-600 border border-primary-200"
//                       : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
//                   }`}
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   <Icon size={20} />
//                   <span className="font-medium">{item.label}</span>
//                 </motion.div>
//               </Link>
//             );
//           })}
//         </div>

//         {/* ✅ Auth section */}
//         <div className="p-6 border-t border-gray-200">
//           {!user ? (
//             <div className="flex flex-col gap-3">
//               {/* {/ <Link to="/login">
//                 <motion.div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-primary-500 text-white font-medium"
//                   whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//                   <LogIn size={18} />
//                   <span>Login</span>
//                 </motion.div>
//               </Link> */}
//               <Link to="/savings">
//                 <motion.div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-100 text-gray-800 font-medium hover:bg-gray-200"
//                   whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//                   <UserPlus size={18} />
//                   <span>Predict</span>
//                 </motion.div>
//               </Link> 
//             </div>
//           ) : (
//             <div className="relative">
//               <button
//                 onClick={() => setMenuOpen(!menuOpen)}
//                 className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 w-full"
//               >
//                 <User size={20} />
//                 <span className="font-medium">{user.name}</span>
//               </button>

//               {menuOpen && (
//                 <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
//                   <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profile</Link>
//                   <button
//                     onClick={logout}
//                     className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </nav>
//     </>
//   );
// }

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Home, Trophy, Lightbulb, FileText, Users, BarChart3,
  Settings, Target, LogIn, User, PiggyBank // <-- Add PiggyBank icon
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
// import Savings from "../../pages/Savings";

interface NavItem {
  path: string;
  icon: React.ComponentType<any>;
  label: string;
}

export function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { path: "/", icon: Home, label: "Dashboard" },
    { path: "/challenges", icon: Target, label: "Challenges" },
    { path: "/tips", icon: Lightbulb, label: "Tips" },
    { path: "/report", icon: FileText, label: "Report" },
    { path: "/leaderboard", icon: Trophy, label: "Leaderboard" },
    { path: "/community", icon: Users, label: "Community" },
    { path: "/reports", icon: BarChart3, label: "Reports" },
    ...(user ? [{ path: "/settings", icon: Settings, label: "Settings" }] : []),
    { path: "/savings", icon: PiggyBank, label: "Savings" }, // <-- Add Savings button
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex-col z-40">
        <div className="p-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">🌱</span>
            </div>
            <span className="text-xl font-bold text-gray-800">SustainTracker</span>
          </Link>
        </div>

        <div className="flex-1 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className="block mb-2">
                <motion.div
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-primary-50 text-primary-600 border border-primary-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* ✅ Auth section */}
        <div className="p-6 border-t border-gray-200">
          {!user ? (
            <div className="flex flex-col gap-3">
              {/* Removed signup, replaced with Savings button */}
              <Link to="/savings">
                <motion.div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-green-100 text-green-800 font-medium hover:bg-green-200"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  {/* <PiggyBank size={18} /> */}
                  <span>Predict</span>
                </motion.div>
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 w-full"
              >
                <User size={20} />
                <span className="font-medium">{user.name}</span>
              </button>

              {menuOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
                  <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profile</Link>
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}