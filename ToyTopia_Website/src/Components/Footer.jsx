// import React from "react";
// import { motion } from "framer-motion"; // Import motion from Framer Motion
// import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa"; // Import social media icons

// const Footer = () => {
//   return (
//     <footer className="bg-gray-900 text-white py-12 mt-10">
//       <div className="max-w-screen-xl mx-auto px-6">
//         {/* Footer Top */}
//         <motion.div
//           className="flex flex-col sm:flex-row justify-between items-center mb-10"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 2 }}
//         >
//           <div className="text-center sm:text-left">
//             <h2 className="text-4xl font-semibold tracking-wider text-teal-400">ToyTopia</h2>
//             <p className="text-lg mt-2 opacity-80">Creating Memories, One Toy at a Time</p>
//           </div>
//           <div className="flex justify-center sm:justify-start mt-6 sm:mt-0 space-x-8 text-sm">
//             <motion.a
//               href="/about"
//               className="hover:text-teal-300 transition-colors"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 2, delay: 0.3 }}
//             >
//               About Us
//             </motion.a>
//             <motion.a
//               href="/shop"
//               className="hover:text-teal-300 transition-colors"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 2, delay: 0.4 }}
//             >
//               Shop
//             </motion.a>
//             <motion.a
//               href="/contact"
//               className="hover:text-teal-300 transition-colors"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 2, delay: 0.5 }}
//             >
//               Contact
//             </motion.a>
//             <motion.a
//               href="/terms"
//               className="hover:text-teal-300 transition-colors"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 2, delay: 0.6 }}
//             >
//               Terms & Conditions
//             </motion.a>
//             <motion.a
//               href="/privacy"
//               className="hover:text-teal-300 transition-colors"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 2, delay: 0.7 }}
//             >
//               Privacy Policy
//             </motion.a>
//           </div>
//         </motion.div>

//         {/* Footer Bottom */}
//         <div className="border-t border-gray-700 pt-8 text-center">
//           <motion.p
//             className="text-sm opacity-70"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 2, delay: 0.8 }}
//           >
//             &copy; {new Date().getFullYear()} ToyTopia. All Rights Reserved.
//           </motion.p>
//           <div className="mt-4 text-sm">
//             <motion.p
//               className="text-teal-300"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 2, delay: 1 }}
//             >
//               Follow us:
//             </motion.p>
//             <div className="flex justify-center space-x-6 mt-3">
//               <motion.a
//                 href="https://facebook.com"
//                 className="hover:text-teal-300 transition-colors"
//                 aria-label="Facebook"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 2, delay: 1.2 }}
//               >
//                 <FaFacebookF className="text-2xl sm:text-3xl" />
//               </motion.a>
//               <motion.a
//                 href="https://twitter.com"
//                 className="hover:text-teal-300 transition-colors"
//                 aria-label="Twitter"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 2, delay: 1.4 }}
//               >
//                 <FaTwitter className="text-2xl sm:text-3xl" />
//               </motion.a>
//               <motion.a
//                 href="https://instagram.com"
//                 className="hover:text-teal-300 transition-colors"
//                 aria-label="Instagram"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 2, delay: 1.6 }}
//               >
//                 <FaInstagram className="text-2xl sm:text-3xl" />
//               </motion.a>
//               <motion.a
//                 href="https://youtube.com"
//                 className="hover:text-teal-300 transition-colors"
//                 aria-label="YouTube"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 2, delay: 1.8 }}
//               >
//                 <FaYoutube className="text-2xl sm:text-3xl" />
//               </motion.a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from 'react';

const Footer = () => {
  // ইমেজের কাছাকাছি রঙগুলির জন্য Tailwind ক্লাস:
  // ব্যাকগ্রাউন্ড: Dark Navy/Black (#0d0d1e এর কাছাকাছি) -> bg-gray-900 / bg-black
  // টেক্সট: Light Gray/White -> text-gray-300 / text-white
  // SocialSpark বেগুনি: (ইমেজের #6e45e2 এর কাছাকাছি) -> text-indigo-400 / text-violet-500

  return (
    // মূল ফুটার কন্টেইনার
    <footer className="bg-[#0d0d1e] text-gray-300 pt-10 pb-6 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid Section for Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* Column 1: SocialSpark - Description */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-violet-400">
              SocialSpark
            </h3>
            <p className="text-gray-400 pr-10">
              A community-driven platform for creating, joining, and tracking social service events.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-violet-400 transition-colors">Upcoming Events</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400 transition-colors">Login / Register</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400 transition-colors">Create Event</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-violet-400 transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-400 transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h4>
            <p className="space-y-3">
              <span className="block">Dhaka, Bangladesh</span>
              <a href="mailto:contact@socialspark.org" className="block hover:text-violet-400 transition-colors">
                contact@socialspark.org
              </a>
            </p>
          </div>
        </div>

        {/* Separator Line */}
        <hr className="border-gray-700 my-6" />

        {/* Copyright Section */}
        <div className="text-center text-gray-400 text-xs">
          © 2025 SocialSpark. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;