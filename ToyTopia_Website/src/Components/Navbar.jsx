// // // // // import React, { useState, useEffect } from 'react';
// // // // // import { FaBars } from 'react-icons/fa';
// // // // // import { Link } from 'react-router-dom';
// // // // // import { auth } from '../Firebase/firebase-config';
// // // // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // // // import { motion } from 'framer-motion'; // Import motion

// // // // // import logo from '../assets/ToyTopia_logo.png';

// // // // // const Navbar = () => {
// // // // //   const [user, setUser] = useState(null);
// // // // //   const [isOpen, setIsOpen] = useState(false);
// // // // //   const [loading, setLoading] = useState(true);

// // // // //   useEffect(() => {
// // // // //     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
// // // // //       setUser(currentUser);
// // // // //       setLoading(false);
// // // // //     });

// // // // //     return () => unsubscribe();
// // // // //   }, []);

// // // // //   const toggleDropdown = () => {
// // // // //     setIsOpen(!isOpen);
// // // // //   };

// // // // //   const handleLogout = () => {
// // // // //     signOut(auth).then(() => {
// // // // //       setUser(null);
// // // // //     });
// // // // //   };

// // // // //   return (
// // // // //     <motion.div
// // // // //       className="navbar shadow-sm"
// // // // //       style={{ backgroundColor: 'rgba(48, 48, 64, 1)' }}
// // // // //       initial={{ opacity: 0 }}
// // // // //       animate={{ opacity: 1 }}
// // // // //       transition={{ duration: 0.5 }}
// // // // //     >
// // // // //       {/* Left side (Start) */}
// // // // //       <div className="navbar-start">
// // // // //         <div className="dropdown">
// // // // //           <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
// // // // //             <FaBars className="h-5 w-5" />
// // // // //           </div>
// // // // //           <motion.ul
// // // // //             tabIndex="-1"
// // // // //             className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
// // // // //             initial={{ opacity: 0 }}
// // // // //             animate={{ opacity: 1 }}
// // // // //             transition={{ duration: 0.3 }}
// // // // //           >
// // // // //             <li>
// // // // //               <Link
// // // // //                 to="/"
// // // // //                 className="bg-amber-500 py-2 px-4 text-lg text-white hover:text-red-400 transition duration-300 ease-in-out"
// // // // //               >
// // // // //                 Home
// // // // //               </Link>
// // // // //             </li>
// // // // //             <li>
// // // // //               <Link
// // // // //                 to="/profile"
// // // // //                 className="bg-pink-700 py-2 px-4 text-lg text-white hover:text-teal-400 transition duration-300 ease-in-out"
// // // // //               >
// // // // //                 My Profile
// // // // //               </Link>
// // // // //             </li>
// // // // //           </motion.ul>
// // // // //         </div>
// // // // //         <a className="btn btn-ghost text-xl">
// // // // //           <img src={logo} alt="ToyTopia Logo" className="w-32" />
// // // // //         </a>
// // // // //       </div>

// // // // //       {/* Center menu (Desktop) */}
// // // // //       <div className="navbar-center hidden lg:flex">
// // // // //         <motion.ul
// // // // //           className="menu menu-horizontal px-1"
// // // // //           initial={{ opacity: 0 }}
// // // // //           animate={{ opacity: 1 }}
// // // // //           transition={{ duration: 0.5 }}
// // // // //         >
// // // // //           <li>
// // // // //             <Link to="/" className="text-xl py-2 px-4 text-white">
// // // // //               Home
// // // // //             </Link>
// // // // //           </li>
// // // // //           <li>
// // // // //             <Link to="/profile" className="text-xl py-2 px-4 text-white">
// // // // //               My Profile
// // // // //             </Link>
// // // // //           </li>
// // // // //         </motion.ul>
// // // // //       </div>

// // // // //       {/* Right side (End) */}
// // // // //       <div className="navbar-end flex items-center">
// // // // //         {!user ? (
// // // // //           <Link to="/login" className="lg:mr-10 mr-4">
// // // // //             <motion.button
// // // // //               className="btn bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg"
// // // // //               whileHover={{ scale: 1.05 }}
// // // // //               whileTap={{ scale: 0.95 }}
// // // // //             >
// // // // //               Login
// // // // //             </motion.button>
// // // // //           </Link>
// // // // //         ) : (
// // // // //           <>
// // // // //             {/* Profile Image and Name (Visible on Hover) */}
// // // // //             <div className="relative mr-4">
// // // // //               <motion.img
// // // // //                 src={user.photoURL || 'https://via.placeholder.com/150'}
// // // // //                 alt="User"
// // // // //                 className="w-12 h-12 rounded-full cursor-pointer"
// // // // //                 whileHover={{ scale: 1.1 }}
// // // // //                 transition={{ duration: 0.3 }}
// // // // //               />
// // // // //               <div className="absolute top-14 left-0 text-white bg-black bg-opacity-70 p-2 rounded-lg text-sm opacity-0 transition-opacity duration-300 hover:opacity-100">
// // // // //                 {user.displayName}
// // // // //               </div>
// // // // //             </div>
// // // // //             {/* Logout Button */}
// // // // //             <motion.button
// // // // //               onClick={handleLogout}
// // // // //               className="mr-10 btn bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg"
// // // // //               whileHover={{ scale: 1.05 }}
// // // // //               whileTap={{ scale: 0.95 }}
// // // // //             >
// // // // //               Logout
// // // // //             </motion.button>
// // // // //           </>
// // // // //         )}
// // // // //       </div>
// // // // //     </motion.div>
// // // // //   );
// // // // // };

// // // // // export default Navbar;

// // // // import React, { useState, useEffect } from 'react';
// // // // import { FaBars } from 'react-icons/fa';
// // // // import { Link } from 'react-router-dom';
// // // // import { auth } from '../Firebase/firebase-config';
// // // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // // import { motion } from 'framer-motion'; // Import motion

// // // // import logo from '../assets/ToyTopia_logo.png';

// // // // const Navbar = () => {
// // // //   const [user, setUser] = useState(null);
// // // //   const [isOpen, setIsOpen] = useState(false);
// // // //   const [loading, setLoading] = useState(true);

// // // //   useEffect(() => {
// // // //     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
// // // //       setUser(currentUser);
// // // //       setLoading(false);
// // // //     });

// // // //     return () => unsubscribe();
// // // //   }, []);

// // // //   const toggleDropdown = () => {
// // // //     setIsOpen(!isOpen);
// // // //   };

// // // //   const handleLogout = () => {
// // // //     signOut(auth).then(() => {
// // // //       setUser(null);
// // // //     });
// // // //   };

// // // //   return (
// // // //     <motion.div
// // // //       className="navbar shadow-sm"
// // // //       style={{ backgroundColor: 'rgba(48, 48, 64, 1)' }}
// // // //       initial={{ opacity: 0 }}
// // // //       animate={{ opacity: 1 }}
// // // //       transition={{ duration: 0.5 }}
// // // //     >
// // // //       {/* Left side (Start) */}
// // // //       <div className="navbar-start">
// // // //         <div className="dropdown">
// // // //           <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
// // // //             <FaBars className="h-5 w-5" />
// // // //           </div>
// // // //           <motion.ul
// // // //             tabIndex="-1"
// // // //             className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
// // // //             initial={{ opacity: 0 }}
// // // //             animate={{ opacity: 1 }}
// // // //             transition={{ duration: 0.3 }}
// // // //           >
// // // //             <li>
// // // //               <Link
// // // //                 to="/"
// // // //                 className="bg-amber-500 py-2 px-4 text-lg text-white hover:text-red-400 transition duration-300 ease-in-out"
// // // //               >
// // // //                 Home
// // // //               </Link>
// // // //             </li>
// // // //             <li>
// // // //               <Link
// // // //                 to="/upcoming-events"
// // // //                 className="bg-teal-500 py-2 px-4 text-lg text-white hover:text-red-400 transition duration-300 ease-in-out"
// // // //               >
// // // //                 Upcoming Events
// // // //               </Link>
// // // //             </li>
// // // //             {user && (
// // // //               <>
// // // //                 <li>
// // // //                   <Link
// // // //                     to="/profile"
// // // //                     className="bg-pink-700 py-2 px-4 text-lg text-white hover:text-teal-400 transition duration-300 ease-in-out"
// // // //                   >
// // // //                     My Profile
// // // //                   </Link>
// // // //                 </li>
// // // //                 <li>
// // // //                   <Link
// // // //                     to="/create-event"
// // // //                     className="bg-blue-700 py-2 px-4 text-lg text-white hover:text-teal-400 transition duration-300 ease-in-out"
// // // //                   >
// // // //                     Create Event
// // // //                   </Link>
// // // //                 </li>
// // // //               </>
// // // //             )}
// // // //           </motion.ul>
// // // //         </div>
// // // //         <a className="btn btn-ghost text-xl">
// // // //           <img src={logo} alt="ToyTopia Logo" className="w-32" />
// // // //         </a>
// // // //       </div>

// // // //       {/* Center menu (Desktop) */}
// // // //       <div className="navbar-center hidden lg:flex">
// // // //         <motion.ul
// // // //           className="menu menu-horizontal px-1"
// // // //           initial={{ opacity: 0 }}
// // // //           animate={{ opacity: 1 }}
// // // //           transition={{ duration: 0.5 }}
// // // //         >
// // // //           <li>
// // // //             <Link to="/" className="text-xl py-2 px-4 text-white">
// // // //               Home
// // // //             </Link>
// // // //           </li>
// // // //           <li>
// // // //             <Link to="/upcoming-events" className="text-xl py-2 px-4 text-white">
// // // //               Upcoming Events
// // // //             </Link>
// // // //           </li>
// // // //           {user && (
// // // //             <>
// // // //               <li>
// // // //                 <Link to="/profile" className="text-xl py-2 px-4 text-white">
// // // //                   My Profile
// // // //                 </Link>
// // // //               </li>
// // // //               <li>
// // // //                 <Link to="/create-event" className="text-xl py-2 px-4 text-white">
// // // //                   Create Event
// // // //                 </Link>
// // // //               </li>
// // // //             </>
// // // //           )}
// // // //         </motion.ul>
// // // //       </div>

// // // //       {/* Right side (End) */}
// // // //       <div className="navbar-end flex items-center">
// // // //         {!user ? (
// // // //           <Link to="/login" className="lg:mr-10 mr-4">
// // // //             <motion.button
// // // //               className="btn bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg"
// // // //               whileHover={{ scale: 1.05 }}
// // // //               whileTap={{ scale: 0.95 }}
// // // //             >
// // // //               Login
// // // //             </motion.button>
// // // //           </Link>
// // // //         ) : (
// // // //           <>
// // // //             {/* Profile Image and Name (Visible on Hover) */}
// // // //             <div className="relative mr-4">
// // // //               <motion.img
// // // //                 src={user.photoURL || 'https://via.placeholder.com/150'}
// // // //                 alt="User"
// // // //                 className="w-12 h-12 rounded-full cursor-pointer"
// // // //                 whileHover={{ scale: 1.1 }}
// // // //                 transition={{ duration: 0.3 }}
// // // //               />
// // // //               <div className="absolute top-14 left-0 text-white bg-black bg-opacity-70 p-2 rounded-lg text-sm opacity-0 transition-opacity duration-300 hover:opacity-100">
// // // //                 {user.displayName}
// // // //               </div>
// // // //             </div>
// // // //             {/* Logout Button */}
// // // //             <motion.button
// // // //               onClick={handleLogout}
// // // //               className="mr-10 btn bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg"
// // // //               whileHover={{ scale: 1.05 }}
// // // //               whileTap={{ scale: 0.95 }}
// // // //             >
// // // //               Logout
// // // //             </motion.button>
// // // //           </>
// // // //         )}
// // // //       </div>
// // // //     </motion.div>
// // // //   );
// // // // };

// // // // export default Navbar;

// // // import React, { useState, useEffect } from 'react';
// // // import { FaBars, FaHome, FaCalendarAlt, FaUser, FaPlusSquare, FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';
// // // import { Link, useLocation } from 'react-router-dom'; // Import useLocation for active link
// // // import { auth } from '../Firebase/firebase-config';
// // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // import { motion } from 'framer-motion';

// // // import logo from '../assets/ToyTopia_logo.png';

// // // const Navbar = () => {
// // //   const [user, setUser] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const location = useLocation(); // Get the current path

// // //   useEffect(() => {
// // //     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
// // //       setUser(currentUser);
// // //       setLoading(false);
// // //     });
// // //     return () => unsubscribe();
// // //   }, []);

// // //   const handleLogout = () => {
// // //     signOut(auth).then(() => {
// // //       setUser(null);
// // //     });
// // //   };

// // //   // --- Framer Motion Variants ---
// // //   const menuVariants = {
// // //     hidden: { opacity: 0, y: -20 },
// // //     visible: {
// // //       opacity: 1,
// // //       y: 0,
// // //       transition: {
// // //         staggerChildren: 0.05,
// // //       },
// // //     },
// // //   };

// // //   const itemVariants = {
// // //     hidden: { opacity: 0, y: 10 },
// // //     visible: { opacity: 1, y: 0 },
// // //   };

// // //   const navItems = [
// // //     { to: '/', label: 'Home', icon: FaHome, requireAuth: false },
// // //     { to: '/upcoming-events', label: 'Events', icon: FaCalendarAlt, requireAuth: false },
// // //     { to: '/profile', label: 'My Profile', icon: FaUser, requireAuth: true },
// // //     { to: '/create-event', label: 'Create Event', icon: FaPlusSquare, requireAuth: true },
// // //   ];

// // //   // Function to determine link classes
// // //   const getLinkClasses = (path) => {
// // //     const base = "flex items-center gap-2 text-xl py-2 px-4 transition-all duration-300 rounded-lg";
// // //     const isActive = location.pathname === path;
// // //     const activeClass = "text-amber-400 font-semibold bg-gray-800 shadow-md";
// // //     const inactiveClass = "text-gray-300 hover:text-amber-400 hover:bg-gray-800";
// // //     return `${base} ${isActive ? activeClass : inactiveClass}`;
// // //   };

// // //   return (
// // //     <motion.div
// // //       className="navbar fixed z-50 top-0 w-full"
// // //       style={{ backgroundColor: 'rgba(20, 20, 30, 0.95)', backdropFilter: 'blur(5px)' }} // Darker background with blur
// // //       initial={{ y: -100, opacity: 0 }}
// // //       animate={{ y: 0, opacity: 1 }}
// // //       transition={{ type: 'spring', stiffness: 100, damping: 20, duration: 0.5 }}
// // //     >
// // //       {/* Left side (Start) */}
// // //       <div className="navbar-start">
// // //         {/* Mobile Dropdown */}
// // //         <div className="dropdown">
// // //           <div tabIndex={0} role="button" className="btn btn-ghost text-gray-200 lg:hidden">
// // //             <FaBars className="h-6 w-6" />
// // //           </div>
// // //           <motion.ul
// // //             tabIndex={0}
// // //             className="menu menu-sm dropdown-content bg-gray-900 rounded-box z-10 mt-3 w-60 p-4 shadow-xl border border-gray-700"
// // //             variants={menuVariants}
// // //             initial="hidden"
// // //             whileInView="visible"
// // //             viewport={{ once: true }}
// // //           >
// // //             {navItems.filter(item => !item.requireAuth || (item.requireAuth && user)).map((item) => (
// // //               <motion.li key={item.to} variants={itemVariants} className="mb-2">
// // //                 <Link to={item.to} className={getLinkClasses(item.to)}>
// // //                   <item.icon />
// // //                   {item.label}
// // //                 </Link>
// // //               </motion.li>
// // //             ))}
// // //             {!user ? (
// // //                 <motion.li variants={itemVariants} className="mt-4">
// // //                   <Link to="/login" className="flex items-center gap-2 text-xl py-2 px-4 text-white bg-gradient-to-r from-teal-500 to-blue-600 rounded-lg hover:from-teal-600 hover:to-blue-700">
// // //                     <FaSignInAlt />
// // //                     Login
// // //                   </Link>
// // //                 </motion.li>
// // //               ) : (
// // //                 <motion.li variants={itemVariants} className="mt-4">
// // //                   <button onClick={handleLogout} className="flex items-center gap-2 text-xl py-2 px-4 text-white bg-gradient-to-r from-red-500 to-pink-600 rounded-lg hover:from-red-600 hover:to-pink-700 w-full">
// // //                     <FaSignOutAlt />
// // //                     Logout
// // //                   </button>
// // //                 </motion.li>
// // //               )}
// // //           </motion.ul>
// // //         </div>
        
// // //         {/* Logo */}
// // //         <Link to="/" className="btn btn-ghost text-xl p-0">
// // //           <img src={logo} alt="ToyTopia Logo" className="w-36 h-auto transition-transform duration-300 hover:scale-[1.02]" />
// // //         </Link>
// // //       </div>

// // //       {/* Center menu (Desktop) */}
// // //       <div className="navbar-center hidden lg:flex">
// // //         <motion.ul
// // //           className="menu menu-horizontal px-1 gap-1"
// // //           variants={menuVariants}
// // //           initial="hidden"
// // //           animate="visible"
// // //         >
// // //           {navItems.filter(item => !item.requireAuth || (item.requireAuth && user)).map((item) => (
// // //             <motion.li key={item.to} variants={itemVariants}>
// // //               <Link to={item.to} className={getLinkClasses(item.to)}>
// // //                 {item.label}
// // //               </Link>
// // //             </motion.li>
// // //           ))}
// // //         </motion.ul>
// // //       </div>

// // //       {/* Right side (End) */}
// // //       <div className="navbar-end flex items-center pr-4 lg:pr-10">
// // //         {!user ? (
// // //           <Link to="/login">
// // //             <motion.button
// // //               className="btn bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg border-0"
// // //               whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(79, 209, 197, 0.4)" }}
// // //               whileTap={{ scale: 0.95 }}
// // //             >
// // //               Login
// // //             </motion.button>
// // //           </Link>
// // //         ) : (
// // //           <div className='flex items-center gap-4'>
// // //             {/* User Profile Info with Dropdown */}
// // //             <div className="dropdown dropdown-end">
// // //               <div tabIndex={0} role="button" className="avatar transition-transform duration-300 hover:scale-110">
// // //                 <div className="w-12 h-12 rounded-full ring ring-amber-400 ring-offset-base-100 ring-offset-2 cursor-pointer">
// // //                   <img src={user.photoURL || 'https://via.placeholder.com/150'} alt="User Profile" />
// // //                 </div>
// // //               </div>
// // //               <ul tabIndex={0} className="menu menu-sm dropdown-content bg-gray-800 rounded-box z-10 mt-3 w-52 p-2 shadow-lg border border-gray-700 text-white">
// // //                   <li className="p-3 text-sm text-gray-400 border-b border-gray-700 truncate">Signed in as: <span className='font-semibold text-amber-400'>{user.displayName || user.email}</span></li>
// // //                   <li>
// // //                     <Link to="/profile" className="justify-between text-lg hover:bg-gray-700">
// // //                       Profile
// // //                     </Link>
// // //                   </li>
// // //                   <li>
// // //                     <Link to="/settings" className="justify-between text-lg hover:bg-gray-700">
// // //                       Settings
// // //                     </Link>
// // //                   </li>
// // //                   <li>
// // //                     <button 
// // //                       onClick={handleLogout} 
// // //                       className="bg-red-600 text-white font-bold mt-2 hover:bg-red-700 transition duration-300"
// // //                     >
// // //                       Logout
// // //                     </button>
// // //                   </li>
// // //               </ul>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </motion.div>
// // //   );
// // // };

// // // export default Navbar;


// // // import React, { useState, useEffect } from 'react';
// // // import { FaBars } from 'react-icons/fa';
// // // import { Link } from 'react-router-dom';
// // // import { auth } from '../Firebase/firebase-config';
// // // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // // import { motion } from 'framer-motion'; // Import motion

// // // import logo from '../assets/ToyTopia_logo.png';

// // // const Navbar = () => {
// // //   const [user, setUser] = useState(null);
// // //   const [isOpen, setIsOpen] = useState(false);
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
// // //       setUser(currentUser);
// // //       setLoading(false);
// // //     });

// // //     return () => unsubscribe();
// // //   }, []);

// // //   const toggleDropdown = () => {
// // //     setIsOpen(!isOpen);
// // //   };

// // //   const handleLogout = () => {
// // //     signOut(auth).then(() => {
// // //       setUser(null);
// // //     });
// // //   };

// // //   return (
// // //     <motion.div
// // //       className="navbar shadow-sm"
// // //       style={{ backgroundColor: 'rgba(48, 48, 64, 1)' }}
// // //       initial={{ opacity: 0 }}
// // //       animate={{ opacity: 1 }}
// // //       transition={{ duration: 0.5 }}
// // //     >
// // //       {/* Left side (Start) */}
// // //       <div className="navbar-start">
// // //         <div className="dropdown">
// // //           <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
// // //             <FaBars className="h-5 w-5" />
// // //           </div>
// // //           <motion.ul
// // //             tabIndex="-1"
// // //             className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             transition={{ duration: 0.3 }}
// // //           >
// // //             <li>
// // //               <Link
// // //                 to="/"
// // //                 className="bg-amber-500 py-2 px-4 text-lg text-white hover:text-red-400 transition duration-300 ease-in-out"
// // //               >
// // //                 Home
// // //               </Link>
// // //             </li>
// // //             <li>
// // //               <Link
// // //                 to="/upcoming-events"
// // //                 className="bg-teal-500 py-2 px-4 text-lg text-white hover:text-red-400 transition duration-300 ease-in-out"
// // //               >
// // //                 Upcoming Events
// // //               </Link>
// // //             </li>
// // //             {user && (
// // //               <>
// // //                 <li>
// // //                   <Link
// // //                     to="/profile"
// // //                     className="bg-pink-700 py-2 px-4 text-lg text-white hover:text-teal-400 transition duration-300 ease-in-out"
// // //                   >
// // //                     My Profile
// // //                   </Link>
// // //                 </li>
// // //                 <li>
// // //                   <Link
// // //                     to="/create-event"
// // //                     className="bg-blue-700 py-2 px-4 text-lg text-white hover:text-teal-400 transition duration-300 ease-in-out"
// // //                   >
// // //                     Create Event
// // //                   </Link>
// // //                 </li>
// // //               </>
// // //             )}
// // //           </motion.ul>
// // //         </div>
// // //         <a className="btn btn-ghost text-xl">
// // //           <img src={logo} alt="ToyTopia Logo" className="w-32" />
// // //         </a>
// // //       </div>

// // //       {/* Center menu (Desktop) */}
// // //       <div className="navbar-center hidden lg:flex">
// // //         <motion.ul
// // //           className="menu menu-horizontal px-1"
// // //           initial={{ opacity: 0 }}
// // //           animate={{ opacity: 1 }}
// // //           transition={{ duration: 0.5 }}
// // //         >
// // //           <li>
// // //             <Link to="/" className="text-xl py-2 px-4 text-white">
// // //               Home
// // //             </Link>
// // //           </li>
// // //           <li>
// // //             <Link to="/upcoming-events" className="text-xl py-2 px-4 text-white">
// // //               Upcoming Events
// // //             </Link>
// // //           </li>
// // //           {user && (
// // //             <>
// // //               <li>
// // //                 <Link to="/profile" className="text-xl py-2 px-4 text-white">
// // //                   My Profile
// // //                 </Link>
// // //               </li>
// // //               <li>
// // //                 <Link to="/create-event" className="text-xl py-2 px-4 text-white">
// // //                   Create Event
// // //                 </Link>
// // //               </li>
// // //             </>
// // //           )}
// // //         </motion.ul>
// // //       </div>

// // //       {/* Right side (End) */}
// // //       <div className="navbar-end flex items-center">
// // //         {!user ? (
// // //           <Link to="/login" className="lg:mr-10 mr-4">
// // //             <motion.button
// // //               className="btn bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg"
// // //               whileHover={{ scale: 1.05 }}
// // //               whileTap={{ scale: 0.95 }}
// // //             >
// // //               Login
// // //             </motion.button>
// // //           </Link>
// // //         ) : (
// // //           <>
// // //             {/* Profile Image and Name (Visible on Hover) */}
// // //             <div className="relative mr-4">
// // //               <motion.img
// // //                 src={user.photoURL || 'https://via.placeholder.com/150'}
// // //                 alt="User"
// // //                 className="w-12 h-12 rounded-full cursor-pointer"
// // //                 whileHover={{ scale: 1.1 }}
// // //                 transition={{ duration: 0.3 }}
// // //               />
// // //               <div className="absolute top-14 left-0 text-white bg-black bg-opacity-70 p-2 rounded-lg text-sm opacity-0 transition-opacity duration-300 hover:opacity-100">
// // //                 {user.displayName}
// // //               </div>
// // //             </div>
// // //             {/* Logout Button */}
// // //             <motion.button
// // //               onClick={handleLogout}
// // //               className="mr-10 btn bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg"
// // //               whileHover={{ scale: 1.05 }}
// // //               whileTap={{ scale: 0.95 }}
// // //             >
// // //               Logout
// // //             </motion.button>
// // //           </>
// // //         )}
// // //       </div>
// // //     </motion.div>
// // //   );
// // // };

// // // export default Navbar;


// // import React, { useState, useEffect } from 'react';
// // import { FaBars, FaHome, FaCalendarAlt, FaMoon, FaSun } from 'react-icons/fa'; // Added FaHome, FaCalendarAlt, FaMoon, FaSun
// // import { Link, useLocation } from 'react-router-dom'; // Import useLocation
// // import { auth } from '../Firebase/firebase-config';
// // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // import { motion } from 'framer-motion';

// // // NOTE: Since you provided a custom logo, I'll keep the logo import for consistency.
// // // import logo from '../assets/ToyTopia_logo.png'; 

// // // Function to generate user initials for the profile circle
// // const getUserInitials = (user) => {
// //   const displayName = user?.displayName || user?.email;
// //   if (!displayName) return 'U';
  
// //   const parts = displayName.trim().split(/\s+/);
// //   if (parts.length === 1) {
// //     return parts[0].charAt(0).toUpperCase();
// //   }
// //   return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
// // };

// // const Navbar = () => {
// //   const [user, setUser] = useState(null);
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [loading, setLoading] = useState(true);
// //   const [isDarkMode, setIsDarkMode] = useState(false); // New state for theme
// //   const location = useLocation(); // To track active link

// //   useEffect(() => {
// //     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
// //       setUser(currentUser);
// //       setLoading(false);
// //     });

// //     // Simple theme persistence (optional, can be expanded with context)
// //     const storedTheme = localStorage.getItem('theme');
// //     if (storedTheme === 'dark') {
// //       setIsDarkMode(true);
// //       document.documentElement.classList.add('dark');
// //     } else {
// //       document.documentElement.classList.remove('dark');
// //     }

// //     return () => unsubscribe();
// //   }, []);

// //   const toggleDropdown = () => {
// //     setIsOpen(!isOpen);
// //   };

// //   const handleLogout = () => {
// //     signOut(auth).then(() => {
// //       setUser(null);
// //     });
// //   };

// //   const toggleTheme = () => {
// //     setIsDarkMode(prev => {
// //       const newMode = !prev;
// //       if (newMode) {
// //         document.documentElement.classList.add('dark');
// //         localStorage.setItem('theme', 'dark');
// //       } else {
// //         document.documentElement.classList.remove('dark');
// //         localStorage.setItem('theme', 'light');
// //       }
// //       return newMode;
// //     });
// //   };

// //   // Function to apply active link style
// //   const getLinkClasses = (path) => {
// //     const base = "flex items-center space-x-1 text-base py-2 px-3 transition-colors duration-200";
// //     const isActive = location.pathname === path;
// //     const activeClass = "text-indigo-600 font-semibold"; // Active link color
// //     const inactiveClass = "text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400";
// //     return `${base} ${isActive ? activeClass : inactiveClass}`;
// //   };


// //   return (
// //     <motion.div
// //       className="sticky top-0 z-50 shadow-md border-b"
// //       // Changed background to white/light grey, matching the image
// //       style={{ backgroundColor: isDarkMode ? 'rgb(31 41 55)' : 'white' }} 
// //       initial={{ y: -50, opacity: 0 }}
// //       animate={{ y: 0, opacity: 1 }}
// //       transition={{ duration: 0.3 }}
// //     >
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
// //         {/* Left side (SocialSpark Logo/Name) */}
// //         <div className="flex items-center">
// //           {/* Mobile Menu Button (Hamburger) */}
// //           <div className="lg:hidden mr-4">
// //             <button onClick={toggleDropdown} className="p-2 text-gray-600 dark:text-gray-300">
// //               <FaBars className="h-6 w-6" />
// //             </button>
// //           </div>
          
// //           {/* Logo - Matching the bold, purple text from the image */}
// //           <Link to="/" className="text-3xl font-extrabold text-indigo-700 dark:text-indigo-400">
// //             Social<span className='text-gray-900 dark:text-gray-100'>Spark</span> 
// //           </Link>
// //         </div>

// //         {/* Desktop Navigation & Actions (Right Side - Matching Image Layout) */}
// //         <div className="hidden lg:flex items-center space-x-6">
          
// //           {/* Main Links */}
// //           <Link to="/" className={getLinkClasses("/")}>
// //             Home
// //           </Link>
// //           <Link to="/upcoming-events" className={getLinkClasses("/upcoming-events")}>
// //             <FaCalendarAlt className="w-4 h-4" />
// //             <span>Upcoming Events</span>
// //           </Link>
          
// //           {/* Conditional Links (My Profile, Create Event) - Hidden in the sample image, but kept for functionality */}
// //           {user && (
// //             <>
// //               <Link to="/profile" className={getLinkClasses("/profile")}>My Profile</Link>
// //               <Link to="/create-event" className={getLinkClasses("/create-event")}>Create Event</Link>
// //             </>
// //           )}

// //           {/* Theme Toggle Button (Moon Icon) */}
// //           <button onClick={toggleTheme} className="p-2 rounded-full text-gray-600 hover:text-yellow-600 transition-colors dark:text-yellow-400 dark:hover:text-yellow-300">
// //             {isDarkMode ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5" />}
// //           </button>
          
// //           {/* User/Login Area */}
// //           {!user ? (
// //             <Link to="/login">
// //               <button
// //                 className="ml-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-indigo-700 transition"
// //                 // Framer motion can still be applied here if needed
// //               >
// //                 Login
// //               </button>
// //             </Link>
// //           ) : (
// //             // Logged-in User Circle (Matching the image)
// //             <div 
// //                 className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center cursor-pointer ml-2 ring-2 ring-indigo-300 dark:ring-indigo-700"
// //                 onClick={toggleDropdown} // Toggle the dropdown menu on click
// //             >
// //               {getUserInitials(user)}
// //             </div>
// //           )}
// //         </div>
        
// //         {/* User Dropdown (for both Mobile and Desktop, when logged in) */}
// //         {user && isOpen && (
// //             <div className={`absolute top-16 right-4 lg:right-10 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-40 ${!isOpen && 'hidden'}`}>
// //                 {/* User Info */}
// //                 <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 border-b dark:border-gray-700 mb-1 truncate">
// //                     Signed in as: <span className='font-semibold text-indigo-600 dark:text-indigo-400'>{user.displayName || user.email}</span>
// //                 </div>
// //                 {/* Profile Links */}
// //                 <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
// //                     My Profile
// //                 </Link>
// //                 <Link to="/create-event" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
// //                     Create Event
// //                 </Link>
// //                 <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
// //                 {/* Logout Button */}
// //                 <button
// //                     onClick={() => { handleLogout(); setIsOpen(false); }}
// //                     className="w-full text-left block px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 transition"
// //                 >
// //                     Logout
// //                 </button>
// //             </div>
// //         )}

// //       </div>
      
// //       {/* Mobile Menu Dropdown (When Hamburger is clicked) */}
// //       {isOpen && (
// //         <motion.div
// //             className="lg:hidden absolute w-full bg-white dark:bg-gray-900 shadow-xl pb-4"
// //             initial={{ opacity: 0, height: 0 }}
// //             animate={{ opacity: 1, height: 'auto' }}
// //             transition={{ duration: 0.3 }}
// //         >
// //             <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
// //                 <Link onClick={() => setIsOpen(false)} to="/" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">Home</Link>
// //                 <Link onClick={() => setIsOpen(false)} to="/upcoming-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">Upcoming Events</Link>
// //                 {user && (
// //                     <>
// //                         <Link onClick={() => setIsOpen(false)} to="/profile" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">My Profile</Link>
// //                         <Link onClick={() => setIsOpen(false)} to="/create-event" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">Create Event</Link>
// //                         <button
// //                             onClick={() => { handleLogout(); setIsOpen(false); }}
// //                             className="w-full text-left py-2 px-3 text-base font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-md mt-2"
// //                         >
// //                             Logout
// //                         </button>
// //                     </>
// //                 )}
// //                 {!user && (
// //                     <Link onClick={() => setIsOpen(false)} to="/login">
// //                         <button className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition mt-2">Login</button>
// //                     </Link>
// //                 )}
// //             </div>
// //         </motion.div>
// //       )}
// //     </motion.div>
// //   );
// // };

// // export default Navbar;

// // import React, { useState, useEffect } from 'react';
// // import { FaBars, FaCalendarAlt, FaMoon, FaSun, FaPlusCircle, FaBriefcase, FaUsers, FaSignOutAlt, FaHome } from 'react-icons/fa'; // Added necessary icons
// // import { Link, useLocation } from 'react-router-dom';
// // import { auth } from '../Firebase/firebase-config';
// // import { onAuthStateChanged, signOut } from 'firebase/auth';
// // import { motion } from 'framer-motion';

// // // Function to generate user initials for the profile circle
// // const getUserInitials = (user) => {
// //   const displayName = user?.displayName || user?.email;
// //   if (!displayName) return 'U';
  
// //   const parts = displayName.trim().split(/\s+/);
// //   if (parts.length === 1) {
// //     return parts[0].charAt(0).toUpperCase();
// //   }
// //   return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
// // };

// // const Navbar = () => {
// //   const [user, setUser] = useState(null);
// //   const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile Menu
// //   const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false); // Profile Dropdown
// //   const [loading, setLoading] = useState(true);
// //   const [isDarkMode, setIsDarkMode] = useState(false);
// //   const location = useLocation();

// //   useEffect(() => {
// //     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
// //       setUser(currentUser);
// //       setLoading(false);
// //     });

// //     const storedTheme = localStorage.getItem('theme');
// //     if (storedTheme === 'dark') {
// //       setIsDarkMode(true);
// //       document.documentElement.classList.add('dark');
// //     } else {
// //       document.documentElement.classList.remove('dark');
// //     }

// //     return () => unsubscribe();
// //   }, []);

// //   // Handler to close profile dropdown when clicking outside
// //   useEffect(() => {
// //     const handler = (event) => {
// //         // Check if click is outside the profile button and the dropdown area
// //         if (isProfileDropdownOpen && !event.target.closest('.profile-area')) {
// //             setIsProfileDropdownOpen(false);
// //         }
// //     };
// //     document.addEventListener('mousedown', handler);
// //     return () => document.removeEventListener('mousedown', handler);
// //   }, [isProfileDropdownOpen]);


// //   const handleLogout = () => {
// //     signOut(auth).then(() => {
// //       setUser(null);
// //       setIsProfileDropdownOpen(false); // Close dropdown after logout
// //     });
// //   };

// //   const toggleTheme = () => {
// //     setIsDarkMode(prev => {
// //       const newMode = !prev;
// //       if (newMode) {
// //         document.documentElement.classList.add('dark');
// //         localStorage.setItem('theme', 'dark');
// //       } else {
// //         document.documentElement.classList.remove('dark');
// //         localStorage.setItem('theme', 'light');
// //       }
// //       return newMode;
// //     });
// //   };

// //   // Function to apply active link style
// //   const getLinkClasses = (path) => {
// //     const base = "flex items-center space-x-1 text-base py-2 px-3 transition-colors duration-200";
// //     const isActive = location.pathname === path;
// //     const activeClass = "text-indigo-600 font-semibold";
// //     const inactiveClass = "text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400";
// //     return `${base} ${isActive ? activeClass : inactiveClass}`;
// //   };


// //   return (
// //     <motion.div
// //       className="sticky top-0 z-50 shadow-md border-b"
// //       style={{ backgroundColor: isDarkMode ? 'rgb(31 41 55)' : 'white' }}
// //       initial={{ y: -50, opacity: 0 }}
// //       animate={{ y: 0, opacity: 1 }}
// //       transition={{ duration: 0.3 }}
// //     >
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
// //         {/* Left side (Logo) */}
// //         <div className="flex items-center">
// //           {/* Mobile Menu Button */}
// //           <div className="lg:hidden mr-4">
// //             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600 dark:text-gray-300">
// //               <FaBars className="h-6 w-6" />
// //             </button>
// //           </div>
          
// //           {/* Logo */}
// //           <Link to="/" className="text-3xl font-extrabold text-indigo-700 dark:text-indigo-400">
// //             Social<span className='text-gray-900 dark:text-gray-100'>Spark</span> 
// //           </Link>
// //         </div>

// //         {/* Desktop Navigation & Actions (Right Side) */}
// //         <div className="hidden lg:flex items-center space-x-6">
          
// //           {/* Main Links - ONLY Home and Upcoming Events */}
// //           <Link to="/" className={getLinkClasses("/")}>
// //             Home
// //           </Link>
// //           <Link to="/upcoming-events" className={getLinkClasses("/upcoming-events")}>
// //             <FaCalendarAlt className="w-4 h-4 mr-1" />
// //             <span>Upcoming Events</span>
// //           </Link>
          
// //           {/* Theme Toggle Button */}
// //           <button onClick={toggleTheme} className="p-2 rounded-full text-gray-600 hover:text-yellow-600 transition-colors dark:text-yellow-400 dark:hover:text-yellow-300">
// //             {isDarkMode ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5" />}
// //           </button>
          
// //           {/* User/Login Area */}
// //           <div className="relative profile-area">
// //             {!user ? (
// //               <Link to="/login">
// //                 <motion.button
// //                   className="ml-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-indigo-700 transition"
// //                   whileHover={{ scale: 1.05 }}
// //                   whileTap={{ scale: 0.95 }}
// //                 >
// //                   Login
// //                 </motion.button>
// //               </Link>
// //             ) : (
// //               // Logged-in User Circle (Profile Dropdown Trigger)
// //               <div 
// //                   className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center cursor-pointer ml-2 ring-2 ring-indigo-300 dark:ring-indigo-700"
// //                   onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
// //               >
// //                 {getUserInitials(user)}
// //               </div>
// //             )}

// //             {/* Profile Dropdown Content - Only visible if user is logged in */}
// //             {user && isProfileDropdownOpen && (
// //                 <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-40 border border-gray-200 dark:border-gray-700 transform origin-top-right animate-fade-in-down">
                    
// //                     {/* User Info Header */}
// //                     <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 border-b dark:border-gray-700 mb-1 truncate">
// //                         {user.displayName || user.email || 'Profile'}
// //                     </div>

// //                     {/* Dropdown Links */}
// //                     <Link to="/create-event" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
// //                         <FaPlusCircle className="w-4 h-4 mr-2 text-indigo-500" /> Create Event
// //                     </Link>
// //                     <Link to="/manage-events" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
// //                         <FaBriefcase className="w-4 h-4 mr-2 text-indigo-500" /> Manage Events
// //                     </Link>
// //                     <Link to="/joined-events" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
// //                         <FaUsers className="w-4 h-4 mr-2 text-indigo-500" /> Joined Events
// //                     </Link>
                    
// //                     <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
                    
// //                     {/* Logout Button */}
// //                     <button
// //                         onClick={handleLogout}
// //                         className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 transition"
// //                     >
// //                         <FaSignOutAlt className="w-4 h-4 mr-2" /> Logout
// //                     </button>
// //                 </div>
// //             )}
// //           </div>
// //         </div>

// //       </div>
      
// //       {/* Mobile Menu Dropdown (All links for mobile) */}
// //       {isMenuOpen && (
// //         <motion.div
// //             className="lg:hidden absolute w-full bg-white dark:bg-gray-900 shadow-xl pb-4"
// //             initial={{ opacity: 0, height: 0 }}
// //             animate={{ opacity: 1, height: 'auto' }}
// //             transition={{ duration: 0.3 }}
// //         >
// //             <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
// //                 <Link onClick={() => setIsMenuOpen(false)} to="/" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
// //                     <FaHome className="w-5 h-5 mr-2 inline-block" /> Home
// //                 </Link>
// //                 <Link onClick={() => setIsMenuOpen(false)} to="/upcoming-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
// //                     <FaCalendarAlt className="w-5 h-5 mr-2 inline-block" /> Upcoming Events
// //                 </Link>
                
// //                 {user && (
// //                     <>
// //                         <Link onClick={() => setIsMenuOpen(false)} to="/create-event" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
// //                             <FaPlusCircle className="w-5 h-5 mr-2 inline-block" /> Create Event
// //                         </Link>
// //                         <Link onClick={() => setIsMenuOpen(false)} to="/manage-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
// //                             <FaBriefcase className="w-5 h-5 mr-2 inline-block" /> Manage Events
// //                         </Link>
// //                         <Link onClick={() => setIsMenuOpen(false)} to="/joined-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
// //                             <FaUsers className="w-5 h-5 mr-2 inline-block" /> Joined Events
// //                         </Link>
// //                         <button
// //                             onClick={() => { handleLogout(); setIsMenuOpen(false); }}
// //                             className="w-full text-left py-2 px-3 text-base font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-md mt-2"
// //                         >
// //                             <FaSignOutAlt className="w-5 h-5 mr-2 inline-block" /> Logout
// //                         </button>
// //                     </>
// //                 )}
// //                 {!user && (
// //                     <Link onClick={() => setIsMenuOpen(false)} to="/login">
// //                         <button className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition mt-2">Login</button>
// //                     </Link>
// //                 )}
// //             </div>
// //         </motion.div>
// //       )}
// //     </motion.div>
// //   );
// // };

// // export default Navbar;


// import React, { useState, useEffect } from 'react';
// import { FaBars, FaCalendarAlt, FaMoon, FaSun, FaPlusCircle, FaBriefcase, FaUsers, FaSignOutAlt, FaHome } from 'react-icons/fa'; 
// import { Link, useLocation } from 'react-router-dom';
// import { auth } from '../Firebase/firebase-config';
// import { onAuthStateChanged, signOut } from 'firebase/auth';
// import { motion } from 'framer-motion';

// const getUserInitials = (user) => {
//   const displayName = user?.displayName || user?.email;
//   if (!displayName) return 'U';
//   const parts = displayName.trim().split(/\s+/);
//   if (parts.length === 1) {
//     return parts[0].charAt(0).toUpperCase();
//   }
//   return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
// };

// const Navbar = () => {
//   const [user, setUser] = useState(null);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
//   const [isDarkMode, setIsDarkMode] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });

//     const storedTheme = localStorage.getItem('theme');
//     if (storedTheme === 'dark') {
//       setIsDarkMode(true);
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }

//     return () => unsubscribe();
//   }, []);

//   const handleLogout = () => {
//     signOut(auth).then(() => {
//       setUser(null);
//       setIsProfileDropdownOpen(false); 
//     });
//   };

//   const toggleTheme = () => {
//     setIsDarkMode(prev => {
//       const newMode = !prev;
//       if (newMode) {
//         document.documentElement.classList.add('dark');
//         localStorage.setItem('theme', 'dark');
//       } else {
//         document.documentElement.classList.remove('dark');
//         localStorage.setItem('theme', 'light');
//       }
//       return newMode;
//     });
//   };

//   const getLinkClasses = (path) => {
//     const base = "flex items-center space-x-1 text-base py-2 px-3 transition-colors duration-200";
//     const isActive = location.pathname === path;
//     const activeClass = "text-indigo-600 font-semibold";
//     const inactiveClass = "text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400";
//     return `${base} ${isActive ? activeClass : inactiveClass}`;
//   };

//   return (
//     <motion.div className="sticky top-0 z-50 shadow-md border-b" style={{ backgroundColor: isDarkMode ? 'rgb(31 41 55)' : 'white' }} initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
//         {/* Left side (Logo) */}
//         <div className="flex items-center">
//           <div className="lg:hidden mr-4">
//             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600 dark:text-gray-300">
//               <FaBars className="h-6 w-6" />
//             </button>
//           </div>
//           <Link to="/" className="text-3xl font-extrabold text-indigo-700 dark:text-indigo-400">
//             Social<span className='text-gray-900 dark:text-gray-100'>Spark</span>
//           </Link>
//         </div>

//         {/* Desktop Navigation & Actions (Right Side) */}
//         <div className="hidden lg:flex items-center space-x-6">
//           <Link to="/" className={getLinkClasses("/")}>Home</Link>
//           <Link to="/upcoming-events" className={getLinkClasses("/upcoming-events")}>
//             <FaCalendarAlt className="w-4 h-4 mr-1" />
//             <span>Upcoming Events</span>
//           </Link>

//           <button onClick={toggleTheme} className="p-2 rounded-full text-gray-600 hover:text-yellow-600 transition-colors dark:text-yellow-400 dark:hover:text-yellow-300">
//             {isDarkMode ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5" />}
//           </button>

//           <div className="relative profile-area">
//             {!user ? (
//               <Link to="/login">
//                 <motion.button className="ml-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-indigo-700 transition" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//                   Login
//                 </motion.button>
//               </Link>
//             ) : (
//               <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center cursor-pointer ml-2 ring-2 ring-indigo-300 dark:ring-indigo-700" onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}>
//                 {getUserInitials(user)}
//               </div>
//             )}

//             {user && isProfileDropdownOpen && (
//               <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-40 border border-gray-200 dark:border-gray-700 transform origin-top-right animate-fade-in-down">
//                 <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 border-b dark:border-gray-700 mb-1 truncate">
//                   {user.displayName || user.email || 'Profile'}
//                 </div>
//                 <Link to="/create-event" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
//                   <FaPlusCircle className="w-4 h-4 mr-2 text-indigo-500" /> Create Event
//                 </Link>
//                 <Link to="/manage-events" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
//                   <FaBriefcase className="w-4 h-4 mr-2 text-indigo-500" /> Manage Events
//                 </Link>
//                 <Link to="/joined-events" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
//                   <FaUsers className="w-4 h-4 mr-2 text-indigo-500" /> Joined Events
//                 </Link>
//                 <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
//                 <button onClick={handleLogout} className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 transition">
//                   <FaSignOutAlt className="w-4 h-4 mr-2" /> Logout
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu Dropdown */}
//       {isMenuOpen && (
//         <motion.div className="lg:hidden absolute w-full bg-white dark:bg-gray-900 shadow-xl pb-4" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }}>
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
//             <Link onClick={() => setIsMenuOpen(false)} to="/" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
//               <FaHome className="w-5 h-5 mr-2 inline-block" /> Home
//             </Link>
//             <Link onClick={() => setIsMenuOpen(false)} to="/upcoming-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
//               <FaCalendarAlt className="w-5 h-5 mr-2 inline-block" /> Upcoming Events
//             </Link>
//             {user && (
//               <>
//                 <Link onClick={() => setIsMenuOpen(false)} to="/create-event" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
//                   <FaPlusCircle className="w-5 h-5 mr-2 inline-block" /> Create Event
//                 </Link>
//                 <Link onClick={() => setIsMenuOpen(false)} to="/manage-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
//                   <FaBriefcase className="w-5 h-5 mr-2 inline-block" /> Manage Events
//                 </Link>
//                 <Link onClick={() => setIsMenuOpen(false)} to="/joined-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
//                   <FaUsers className="w-5 h-5 mr-2 inline-block" /> Joined Events
//                 </Link>
//                 <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="w-full text-left py-2 px-3 text-base font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-md mt-2">
//                   <FaSignOutAlt className="w-5 h-5 mr-2 inline-block" /> Logout
//                 </button>
//               </>
//             )}
//             {!user && (
//               <Link onClick={() => setIsMenuOpen(false)} to="/login">
//                 <button className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition mt-2">Login</button>
//               </Link>
//             )}
//           </div>
//         </motion.div>
//       )}
//     </motion.div>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from 'react';
import { FaBars, FaCalendarAlt, FaMoon, FaSun, FaPlusCircle, FaBriefcase, FaUsers, FaSignOutAlt, FaHome } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { auth } from '../Firebase/firebase-config';
import UpcomingEvents from './UpcomingEvents';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { motion } from 'framer-motion';

const getUserInitials = (user) => {
  const displayName = user?.displayName || user?.email;
  if (!displayName) return 'U';
  const parts = displayName.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth).then(() => {
      setUser(null);
      setIsProfileDropdownOpen(false);
    });
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return newMode;
    });
  };

  const getLinkClasses = (path) => {
    const base = 'flex items-center space-x-1 text-base py-2 px-3 transition-colors duration-200';
    const isActive = location.pathname === path;
    const activeClass = 'text-indigo-600 font-semibold';
    const inactiveClass = 'text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400';
    return `${base} ${isActive ? activeClass : inactiveClass}`;
  };

  return (
    <motion.div className="sticky top-0 z-50 shadow-md border-b" style={{ backgroundColor: isDarkMode ? 'rgb(31 41 55)' : 'white' }} initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="flex items-center">
          <div className="lg:hidden mr-4">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600 dark:text-gray-300">
              <FaBars className="h-6 w-6" />
            </button>
          </div>
          <Link to="/" className="text-3xl font-extrabold text-indigo-700 dark:text-indigo-400">
            Social<span className="text-gray-900 dark:text-gray-100">Spark</span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center space-x-6">
          <Link to="/" className={getLinkClasses('/')}>Home</Link>
          {/* <Link to="/upcoming-events" className={getLinkClasses('/upcoming-events')}>
            <FaCalendarAlt className="w-4 h-4 mr-1" />
            <span>Upcoming Events</span>
          </Link> */}
          {/* Link to Upcoming Events */}
      <Link to="/upcoming-events" className={getLinkClasses('/upcoming-events')}>
        <FaCalendarAlt className="w-4 h-4 mr-1" />
        <span>Upcoming Events</span>
      </Link>

          <button onClick={toggleTheme} className="p-2 rounded-full text-gray-600 hover:text-yellow-600 transition-colors dark:text-yellow-400 dark:hover:text-yellow-300">
            {isDarkMode ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5" />}
          </button>

          <div className="relative profile-area">
            {!user ? (
              <Link to="/login">
                <motion.button className="ml-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-full shadow-md hover:bg-indigo-700 transition" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  Login
                </motion.button>
              </Link>
            ) : (
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center cursor-pointer ml-2 ring-2 ring-indigo-300 dark:ring-indigo-700" onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}>
                {getUserInitials(user)}
              </div>
            )}

            {user && isProfileDropdownOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-40 border border-gray-200 dark:border-gray-700 transform origin-top-right animate-fade-in-down">
                <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 border-b dark:border-gray-700 mb-1 truncate">{user.displayName || user.email || 'Profile'}</div>
                <Link to="/create-event" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
                  <FaPlusCircle className="w-4 h-4 mr-2 text-indigo-500" /> Create Event
                </Link>
                <Link to="/manage-events" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
                  <FaBriefcase className="w-4 h-4 mr-2 text-indigo-500" /> Manage Events
                </Link>
                <Link to="/joined-events" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700">
                  <FaUsers className="w-4 h-4 mr-2 text-indigo-500" /> Joined Events
                </Link>
                <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
                <button onClick={handleLogout} className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 transition">
                  <FaSignOutAlt className="w-4 h-4 mr-2" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div className="lg:hidden absolute w-full bg-white dark:bg-gray-900 shadow-xl pb-4" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
            <Link onClick={() => setIsMenuOpen(false)} to="/" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
              <FaHome className="w-5 h-5 mr-2 inline-block" /> Home
            </Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/upcoming-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
              <FaCalendarAlt className="w-5 h-5 mr-2 inline-block" /> Upcoming Events
            </Link>
            {user && (
              <>
                <Link onClick={() => setIsMenuOpen(false)} to="/create-event" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
                  <FaPlusCircle className="w-5 h-5 mr-2 inline-block" /> Create Event
                </Link>
                <Link onClick={() => setIsMenuOpen(false)} to="/manage-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
                  <FaBriefcase className="w-5 h-5 mr-2 inline-block" /> Manage Events
                </Link>
                <Link onClick={() => setIsMenuOpen(false)} to="/joined-events" className="block py-2 px-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md">
                  <FaUsers className="w-5 h-5 mr-2 inline-block" /> Joined Events
                </Link>
                <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="w-full text-left py-2 px-3 text-base font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-md mt-2">
                  <FaSignOutAlt className="w-5 h-5 mr-2 inline-block" /> Logout
                </button>
              </>
            )}
            {!user && (
              <Link onClick={() => setIsMenuOpen(false)} to="/login">
                <button className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition mt-2">Login</button>
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Navbar;
