// import { Link, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useState, useEffect, useRef } from "react";
// import { Menu, X } from "lucide-react";

// export default function Navbar() {
//   const { user, logout } = useAuth();

//   const [open, setOpen] = useState(false);
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [show, setShow] = useState(true);

//   const dropdownRef = useRef(null);
//   const location = useLocation();

//   const navLinks = [
//     { to: "/", label: "Home" },
//     { to: "/history", label: "History" },
//     { to: "/market", label: "Market" },
//     { to: "/season", label: "Season" },
//     { to: "/SchemesPage", label: "Schemes" },
//     { to: "/expert", label: "Expert" },
    

//   ];

//   /* ================================
//      NAVBAR HIDE ON SCROLL
//   ================================= */
//   useEffect(() => {
//     let lastScroll = window.scrollY;

//     const handleScroll = () => {
//       const current = window.scrollY;
//       setShow(current < lastScroll || current < 50);
//       lastScroll = current;
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   /* ================================
//      CLOSE DROPDOWN ON OUTSIDE CLICK
//   ================================= */
//   useEffect(() => {
//     const handler = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const isActive = (path) =>
//     location.pathname === path
//       ? "text-green-400 font-semibold"
//       : "hover:text-green-300";

//   return (
//     <nav
//       className={`fixed top-0 w-full z-50 transition-all duration-300 ${
//         show ? "translate-y-0" : "-translate-y-full"
//       } backdrop-blur-lg bg-white/10 border-b border-white/20`}
//     >
//       <div className="flex justify-between items-center px-6 py-3">

//         {/* LOGO */}
//         <Link to="/" className="text-xl font-bold text-white">
//           🌾 कृषि मित्र
//         </Link>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex gap-6 text-white">
//           {navLinks.map(({ to, label }) => (
//             <Link key={to} to={to} className={isActive(to)}>
//               {label}
//             </Link>
//           ))}
//         </div>

//         {/* Right Side */}
//         <div className="flex items-center gap-3">

//           {/* 🔕 Google Translate DISABLED */}
//           {/*
//           <div className="relative">
//             <button className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full text-white">
//               🌐 Language
//             </button>
//           </div>
//           */}

//           {/* User */}
//           {user ? (
//             <div className="flex items-center gap-2">
//               <img
//                 src={user.avatar || "https://i.pravatar.cc/40"}
//                 className="w-8 h-8 rounded-full border border-white/30"
//                 alt="user"
//               />
//               <button
//                 onClick={logout}
//                 className="bg-red-500/80 hover:bg-red-600 px-3 py-1 rounded-lg text-white"
//               >
//                 Logout
//               </button>
//             </div>
//           ) : (
//             <div ref={dropdownRef}>
//               <button
//                 onClick={() => setOpen(!open)}
//                 className="bg-white/20 px-3 py-1 rounded-full text-white"
//               >
//                 Profile
//               </button>

//               {open && (
//                 <div className="absolute right-6 mt-2 bg-white text-black rounded-lg shadow-lg">
//                   <Link to="/login" className="block px-4 py-2 hover:bg-gray-200">
//                     Login
//                   </Link>
//                   <Link to="/register" className="block px-4 py-2 hover:bg-gray-200">
//                     Register
//                   </Link>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden p-2 bg-white/20 rounded-lg"
//             onClick={() => setMobileMenu(!mobileMenu)}
//           >
//             {mobileMenu ? <X /> : <Menu />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {mobileMenu && (
//         <div className="md:hidden bg-black/60 backdrop-blur-lg p-4 space-y-3">
//           {navLinks.map(({ to, label }) => (
//             <Link
//               key={to}
//               to={to}
//               onClick={() => setMobileMenu(false)}
//               className="block text-white"
//             >
//               {label}
//             </Link>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// }


import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();

  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [show, setShow] = useState(true);

  const dropdownRef = useRef(null);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/history", label: "History" },
    { to: "/market", label: "Market" },
    { to: "/season", label: "Season" },
    { to: "/SchemesPage", label: "Schemes" },
    { to: "/expert", label: "Expert" },
    { to: "/ask", label: "Ask AI 🌾" }, // ✅ NEW
  ];

  /* Hide navbar on scroll */
  useEffect(() => {
    let lastScroll = window.scrollY;

    const handleScroll = () => {
      const current = window.scrollY;
      setShow(current < lastScroll || current < 50);
      lastScroll = current;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close dropdown */
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = (path) =>
    location.pathname === path
      ? "text-green-400 font-semibold border-b-2 border-green-400"
      : "text-white hover:text-green-300";

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      } backdrop-blur-lg bg-black/40 border-b border-white/20`}
    >
      <div className="flex justify-between items-center px-6 py-3">

        {/* LOGO */}
        <Link to="/" className="text-xl font-bold text-white">
          🌾 कृषि मित्र
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} className={isActive(to)}>
              {label}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">

          {user ? (
            <div className="flex items-center gap-2">
              <img
                src={user.avatar || "https://i.pravatar.cc/40"}
                className="w-8 h-8 rounded-full border"
                alt="user"
              />
              <button
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <div ref={dropdownRef}>
              <button
                onClick={() => setOpen(!open)}
                className="bg-white/20 px-3 py-1 rounded text-white"
              >
                Profile
              </button>

              {open && (
                <div className="absolute right-6 mt-2 bg-white text-black rounded shadow-lg">
                  <Link to="/login" className="block px-4 py-2 hover:bg-gray-200">
                    Login
                  </Link>
                  <Link to="/register" className="block px-4 py-2 hover:bg-gray-200">
                    Register
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 bg-white/20 rounded"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="md:hidden bg-black/80 p-4 space-y-3">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileMenu(false)}
              className="block text-white text-lg"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
