// // import React from 'react';
// // import { motion } from 'framer-motion'; // Import Framer Motion
// // import image from '../assets/hero1.jpg';

// // const HeroSection = () => {
// //   return (
// //     <section
// //       className="relative w-full h-screen bg-cover bg-center mt-0"
// //       style={{ backgroundImage: `url(${image})` }}
// //     >
// //       <div className="absolute inset-0 bg-black opacity-50"></div>
// //       <div className="absolute inset-0 flex items-center justify-center text-center text-white px-4">
// //         <div className="space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-10 max-w-3xl w-full">
// //           {/* Hero Title with motion */}
// //           <motion.h1
// //             className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             transition={{ duration: 1, delay: 0.5 }}
// //           >
// //             Toytopia - Your Ultimate Toy Destination
// //           </motion.h1>

// //           {/* Hero Description with motion */}
// //           <motion.p
// //             className="text-lg sm:text-xl md:text-2xl font-light"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             transition={{ duration: 1, delay: 1 }}
// //           >
// //             Discover a world of fun and learning with our wide range of toys for all ages.
// //           </motion.p>

// //           {/* Shop Now Button with motion */}
// //           <motion.a
// //             href="#shop-now"
// //             className="inline-block bg-gradient-to-r from-teal-500 to-blue-600 text-white py-2 px-6 rounded-full text-lg font-semibold hover:bg-gradient-to-l transition duration-300"
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 1, delay: 1.5 }}
// //           >
// //             Shop Now
// //           </motion.a>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default HeroSection;

// import React from 'react';
// import { motion } from 'framer-motion'; 

// const HeroSection = () => {
//   // --- Styling Note ---
//   // আপনার দেওয়া ছবির Green-Teal গ্রেডিয়েন্ট ব্যবহার করা হয়েছে।
//   const gradientStyle = "bg-gradient-to-r from-teal-600 to-green-700";
  
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.25, // বিভিন্ন উপাদানের মধ্যে দেরীতে আসা
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 30, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.7,
//         ease: [0.4, 0.0, 0.2, 1], 
//       },
//     },
//   };

//   return (
//     <section
//       // Full screen height, centered, and using the vibrant green/teal gradient
//       className={`relative w-full h-screen flex items-center justify-center p-4 md:p-8 ${gradientStyle} font-sans`}
//     >
//       {/* Subtle dark overlay for contrast - adjusted opacity from 30 to 10 for a brighter look */}
//       <div className="absolute inset-0 bg-black opacity-10"></div>
      
//       {/* Content Container - Animated */}
//       <motion.div
//         className="relative z-10 text-center text-white max-w-4xl w-full px-4"
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//       >
//         {/* Hero Title matching the image text and style */}
//         <motion.h1
//           className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight text-white"
//           variants={itemVariants}
//         >
//           Connecting Communities, <br className="sm:hidden"/>Creating Change.
//         </motion.h1>

//         {/* Hero Description matching the image text */}
//         <motion.p
//           className="text-lg sm:text-xl md:text-2xl font-normal mb-12 tracking-wide max-w-2xl mx-auto text-white/90"
//           variants={itemVariants}
//         >
//           Discover, organize, and join local social service events that make a tangible difference in your neighborhood and beyond.
//         </motion.p>

//         {/* Action Buttons Container */}
//         <motion.div 
//             className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4"
//             variants={itemVariants}
//         >
//           {/* Button 1: Find Events Today (White Background - Matches image style) */}
//           <a
//             href="#find-events"
//             className="inline-block bg-white text-teal-700 py-3 px-8 rounded-full text-lg font-semibold shadow-xl 
//                        hover:bg-gray-100 transition duration-300 transform hover:scale-[1.02] active:scale-95"
//           >
//             Find Events Today
//           </a>
          
//           {/* Button 2: Host an Event (Dark Green Background - Matches image style) */}
//           <a
//             href="#host-event"
//             className="inline-block bg-green-900 text-white py-3 px-8 rounded-full text-lg font-semibold shadow-xl 
//                        hover:bg-green-800 transition duration-300 transform hover:scale-[1.02] active:scale-95"
//           >
//             Host an Event
//           </a>
//         </motion.div>
        
//       </motion.div>
//     </section>
//   );
// };

// export default HeroSection;


// import React from 'react'

// const HeroSection = () => {
//   return (
//       <div>
//       {/* Banner Section */}
//       <div className="banner bg-cover bg-center relative text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1745573673583-a51f665ae48e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1334')" }}>
//         <div className="overlay absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>
//         <div className="content relative z-10 flex flex-col items-center justify-center min-h-screen text-center">
//           <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4">
//             Empowering Communities Through Social Service Events
//           </h1>
//           <p className="text-lg sm:text-xl mb-6 max-w-xl">
//             Join hands with like-minded individuals to create, participate, and track local social service events in your area. Together, we can make a difference!
//           </p>
//           <a
//             href="#events"
//             className="bg-primary text-white py-3 px-8 rounded-full text-xl hover:bg-primary-dark transition duration-300"
//           >
//             Explore Events
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HeroSection

import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <div>
      {/* Banner Section */}
      <div
        className="banner bg-cover bg-center relative text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1745573673583-a51f665ae48e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1334')",
        }}
      >
        <div className="overlay absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>
        <div className="content relative z-10 flex flex-col items-center justify-center min-h-screen text-center">
          {/* Animated Title */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Empowering Communities Through Social Service Events
          </motion.h1>

          {/* Animated Description */}
          <motion.p
            className="text-lg sm:text-xl mb-6 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Join hands with like-minded individuals to create, participate, and track
            local social service events in your area. Together, we can make a difference!
          </motion.p>

          {/* Animated Button */}
          <motion.a
            href="#events"
            className="bg-primary text-white py-3 px-8 rounded-full text-xl hover:bg-primary-dark transition duration-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            Explore Events
          </motion.a>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

