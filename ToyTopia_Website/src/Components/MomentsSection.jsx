// // import React, { useState, useEffect } from 'react';
// // import { motion } from 'framer-motion'; 

// // // ডেটা টাইপ ডিফাইন করা হয়েছে
// // const initialMomentsData = [
// //   {
// //     id: 1,
// //     title: 'Beach Cleanup',
// //     category: 'Environment',
// //     bgColor: 'bg-green-500', 
// //     textColor: 'text-white',
// //     imageUrl: 'https://images.unsplash.com/photo-1502485507746-8806297ce2d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBjbGVhbnVwfGVufDB8fDB8fHww', // ইমেজ URL ব্যবহার করা হয়েছে
// //   },
// //   {
// //     id: 2,
// //     title: 'Mentorship Session',
// //     category: 'Education',
// //     bgColor: 'bg-green-800', 
// //     textColor: 'text-white',
// //     imageUrl: 'https://images.unsplash.com/photo-1582213782172-684c794022a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1lbnRvcnNoaXAlMjBzZXNzaW9ufGVufDB8fDB8fHww', // ইমেজ URL ব্যবহার করা হয়েছে
// //   },
// //   {
// //     id: 3,
// //     title: 'Food Donation Drive',
// //     category: 'Community Aid',
// //     bgColor: 'bg-yellow-500', 
// //     textColor: 'text-white',
// //     imageUrl: 'https://images.unsplash.com/photo-1628108170845-f0d8ef49257e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Zm9vZCUyMGRvbmF0aW9uJTIwZHJpdmV8ZW58MHx8MHx8fDA%3D', // ইমেজ URL ব্যবহার করা হয়েছে
// //   },
// //   // আপনি এখানে আরো ডেটা যুক্ত করতে পারেন
// // ];


// // // Framer Motion Variants for Staggered Animation
// // const containerVariants = {
// //   hidden: { opacity: 0 },
// //   visible: {
// //     opacity: 1,
// //     transition: {
// //       staggerChildren: 0.15, // প্রতিটি কার্ডের মধ্যে দেরিতে আসা
// //     },
// //   },
// // };

// // const itemVariants = {
// //   hidden: { y: 50, opacity: 0 },
// //   visible: {
// //     y: 0,
// //     opacity: 1,
// //     transition: {
// //       type: 'spring',
// //       stiffness: 100,
// //       damping: 10,
// //     },
// //   },
// // };


// // // --- Single Card Component ---
// // const MomentCard = ({ title, category, bgColor, textColor, imageUrl }) => {
// //   return (
// //     <motion.div
// //       className="flex flex-col rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 cursor-pointer"
// //       variants={itemVariants}
// //     >
// //       {/* Top Section: Title Area with Background Image/Color */}
// //       <div 
// //         className={`relative h-64 flex items-center justify-center p-6 ${bgColor} bg-cover bg-center`} 
// //         style={{ 
// //           // Image URL ব্যবহার করা হচ্ছে
// //           backgroundImage: `url(${imageUrl})`,
// //         }}
// //       >
// //         {/* Transparent Overlay for better text readability */}
// //         <div className="absolute inset-0 bg-gray-900 bg-opacity-40"></div> 
        
// //         {/* Title Text */}
// //         <h3 className={`relative z-10 text-3xl font-bold ${textColor}`}>
// //           {title}
// //         </h3>
// //       </div>
      
// //       {/* Bottom Section: Category Tag */}
// //       <div className="bg-white p-4 text-left border-b-4 border-b-teal-500">
// //         <span className="text-sm font-semibold text-gray-500 tracking-wider">
// //           {category}
// //         </span>
// //       </div>
// //     </motion.div>
// //   );
// // };

// // // --- Main Moments Section Component ---
// // const MomentsSection = () => {
// //   // state hooks for data and loading
// //   const [moments, setMoments] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   // useEffect hook to simulate fetching data from a JSON endpoint
// //   useEffect(() => {
// //     // 1. Loading state শুরু
// //     setLoading(true);

// //     // 2. Simulate API Fetching (JSON data)
// //     // বাস্তব ক্ষেত্রে আপনি fetch() বা axios ব্যবহার করবেন
// //     const fakeApiCall = new Promise((resolve) => {
// //       setTimeout(() => {
// //         resolve(initialMomentsData);
// //       }, 1500); // 1.5 সেকেন্ডের জন্য লোডিং দেখাবে
// //     });

// //     fakeApiCall
// //       .then(data => {
// //         // 3. ডেটা লোড হওয়ার পর state আপডেট
// //         setMoments(data);
// //       })
// //       .finally(() => {
// //         // 4. Loading state শেষ
// //         setLoading(false);
// //       });
// //   }, []); // শুধু একবার রান হবে

// //   // Loading Indicator
// //   if (loading) {
// //     return (
// //       <section className="py-24 bg-gray-50 flex justify-center items-center h-screen">
// //         <div className="flex items-center space-x-3">
// //           {/* Simple Tailwind Spinner (Loading animation) */}
// //           <div className="w-8 h-8 border-4 border-t-4 border-t-teal-500 border-gray-200 rounded-full animate-spin"></div>
// //           <p className="text-xl text-gray-700 font-medium">Loading Moments...</p>
// //         </div>
// //       </section>
// //     );
// //   }

// //   return (
// //     <section className="py-16 md:py-24 bg-gray-50 font-sans">
// //       <motion.div
// //         className="container mx-auto px-4 max-w-6xl"
// //         initial="hidden"
// //         animate="visible"
// //         variants={containerVariants}
// //       >
// //         {/* Header Section */}
// //         <motion.div className="text-center mb-16" variants={itemVariants}>
// //           <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight mb-3">
// //             Moments of Collective Action
// //           </h2>
// //           {/* Subtle line under the title */}
// //           <div className="w-16 h-1 mx-auto bg-teal-500 mb-4"></div>
          
// //           <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
// //             A glimpse into the diverse, inspiring work our community members are accomplishing every day.
// //           </p>
// //         </motion.div>

// //         {/* Cards Grid */}
// //         <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" variants={containerVariants}>
// //           {moments.map((moment) => (
// //             <MomentCard key={moment.id} {...moment} />
// //           ))}
// //         </motion.div>
// //       </motion.div>
// //     </section>
// //   );
// // };

// // export default MomentsSection;

// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion'; 

// // ডেটা টাইপ ডিফাইন করা হয়েছে
// const initialMomentsData = [
//   {
//     id: 1,
//     title: 'Beach Cleanup',
//     category: 'Environment',
//     // কালার: ছবির সাথে মেলাতে Teal/Green শেড
//     bgColor: 'bg-teal-600', 
//     textColor: 'text-white',
//     imageUrl: 'https://images.unsplash.com/photo-1565803974275-dccd2f933cbb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171', 
//   },
//   {
//     id: 2,
//     title: 'Mentorship Session',
//     category: 'Education',
//     // কালার: ছবির সাথে মেলাতে Dark Green শেড
//     bgColor: 'bg-green-800', 
//     textColor: 'text-white',
//     imageUrl: 'https://images.unsplash.com/photo-1565803974275-dccd2f933cbb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171', 
//   },
//   {
//     id: 3,
//     title: 'Food Donation Drive',
//     category: 'Community Aid',
//     // কালার: ছবির সাথে মেলাতে Mustard Yellow শেড
//     bgColor: 'bg-amber-500', 
//     textColor: 'text-white',
//     imageUrl: 'https://images.unsplash.com/photo-1628108170845-f0d8ef49257e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Zm9vZCUyMGRvbmF0aW9uJTIwZHJpdmV8ZW58MHx8MHx8fDA%3D', 
//   },
//   // --- নতুন ৩টি ইভেন্ট যোগ করা হলো ---
//   {
//     id: 4,
//     title: 'Digital Literacy Workshop',
//     category: 'Skill Development',
//     bgColor: 'bg-blue-600', 
//     textColor: 'text-white',
//     imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9d13?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNvZGluZyUyMHdvcmtzaG9wfGVufDB8fDB8fHww', 
//   },
//   {
//     id: 5,
//     title: 'Elderly Care Visit',
//     category: 'Social Support',
//     bgColor: 'bg-pink-500', 
//     textColor: 'text-white',
//     imageUrl: 'https://images.unsplash.com/photo-1544498522-86ff5077221e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZWxkZXJseXxlbnwwfHwwfHx8MA%3D%3D', 
//   },
//   {
//     id: 6,
//     title: 'Affordable Housing Project',
//     category: 'Infrastructure',
//     bgColor: 'bg-indigo-700', 
//     textColor: 'text-white',
//     imageUrl: 'https://images.unsplash.com/photo-1497366395562-b91219b457e9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhvdXNpbmd8ZW58MHx8MHx8fDA%3D', 
//   },
// ];


// // Framer Motion Variants for Staggered Animation
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.1, // দ্রুত আগমন
//     },
//   },
// };

// const itemVariants = {
//   hidden: { y: 30, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       type: 'spring',
//       stiffness: 80,
//       damping: 10,
//     },
//   },
// };


// // --- Single Card Component ---
// const MomentCard = ({ title, category, bgColor, textColor, imageUrl }) => {
//   return (
//     <motion.div
//       className="flex flex-col rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 cursor-pointer group bg-white"
//       variants={itemVariants}
//       whileHover={{ scale: 1.02 }}
//     >
//       {/* Top Section: Title Area with Background Image/Color */}
//       <div 
//         className={`relative h-64 flex flex-col items-center justify-center p-6 ${bgColor} bg-cover bg-center rounded-t-xl`} 
//         style={{ 
//           backgroundImage: `url(${imageUrl})`,
//         }}
//       >
//         {/* Darker Overlay on Hover */}
//         <div className="absolute inset-0 bg-gray-900 bg-opacity-40 transition-opacity duration-300 group-hover:bg-opacity-50 rounded-t-xl"></div> 
        
//         {/* Title Text */}
//         <h3 className={`relative z-10 text-3xl font-extrabold text-center ${textColor} drop-shadow-md`}>
//           {title}
//         </h3>
//       </div>
      
//       {/* Bottom Section: Category Tag */}
//       <div className="bg-white p-4 text-center border-t-2 border-gray-100">
//         <span className="text-md font-bold tracking-wider uppercase text-teal-600">
//           {category}
//         </span>
//       </div>
//     </motion.div>
//   );
// };

// // --- Main Moments Section Component ---
// const MomentsSection = () => {
//   const [moments, setMoments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // useEffect hook to simulate fetching data from a JSON endpoint
//   useEffect(() => {
//     setLoading(true);

//     // Simulate API Fetching (JSON data)
//     const fakeApiCall = new Promise((resolve) => {
//       // বাস্তব ক্ষেত্রে আপনি fetch('YOUR_API_ENDPOINT') ব্যবহার করবেন
//       setTimeout(() => {
//         resolve(initialMomentsData);
//       }, 1000); // 1 সেকেন্ডের জন্য লোডিং দেখাবে
//     });

//     fakeApiCall
//       .then(data => {
//         setMoments(data);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []); 

//   // Loading Indicator
//   if (loading) {
//     return (
//       <section className="py-24 bg-gray-50 flex justify-center items-center h-96">
//         <div className="flex flex-col items-center space-y-3">
//           <div className="w-12 h-12 border-4 border-t-4 border-t-teal-500 border-gray-200 rounded-full animate-spin"></div>
//           <p className="text-xl text-gray-700 font-medium">Loading Community Moments...</p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="py-16 md:py-24 bg-gray-50 font-sans">
//       <motion.div
//         className="container mx-auto px-4 max-w-7xl"
//         initial="hidden"
//         animate="visible"
//         variants={containerVariants}
//       >
//         {/* Header Section (Matching the image style) */}
//         <motion.div className="text-center mb-16" variants={itemVariants}>
//           <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight mb-3">
//             Moments of Collective Action
//           </h2>
//           {/* Subtle line under the title */}
//           <div className="w-16 h-1 mx-auto bg-teal-500 mb-4"></div>
          
//           <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
//             A glimpse into the diverse, inspiring work our community members are accomplishing every day, advancing social development.
//           </p>
//         </motion.div>

//         {/* Cards Grid: Grid now supports 3 columns on medium screens and 3 on large screens for 6 cards */}
//         <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" variants={containerVariants}>
//           {moments.map((moment) => (
//             <MomentCard key={moment.id} {...moment} />
//           ))}
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// };

// export default MomentsSection;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- ডেটা সেট (Data Set) ---
const initialMomentsData = [
  {
    id: 1,
    title: 'Beach Cleanup',
    category: 'Environment',
    // bgColor এবং textColor এখন ছবির উপর নির্ভর করে না, তাই এগুলোকে নিরপেক্ষ রাখা হলো
    bgColor: 'bg-white', 
    textColor: 'text-gray-800', 
    // প্রথম কার্ডের জন্য আপনার দেওয়া ইমেজ
    imageUrl: 'https://images.unsplash.com/photo-1565803974275-dccd2f933cbb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171',
  },
  {
    id: 2,
    title: 'Mentorship Session',
    category: 'Education',
    bgColor: 'bg-white',
    textColor: 'text-gray-800',
    imageUrl: 'https://media.istockphoto.com/id/2206817620/photo/professional-speaker-conducting-corporate-training-session-for-engaged-employees-in-a-modern.webp?a=1&b=1&s=612x612&w=0&k=20&c=PZdJ3B93xrW4OUO5ByZwkhod_KwxuMXeQ6uncw3W9Rc=',
  },
  {
    id: 3,
    title: 'Food Donation Drive',
    category: 'Community Aid',
    bgColor: 'bg-white',
    textColor: 'text-gray-800',
    imageUrl: 'https://media.istockphoto.com/id/2199034015/photo/outdoor-food-drive-and-group-of-volunteers-with-help-goals-and-donations-at-charity-event-in.webp?a=1&b=1&s=612x612&w=0&k=20&c=jtdK7v_KdikGHrcTJa0qzBPyjtY0NDYeLfqR85JhP3c=',
  },
  // --- বাকি ইভেন্ট ---
  {
    id: 4,
    title: 'Digital Literacy Workshop',
    category: 'Skill Development',
    bgColor: 'bg-white',
    textColor: 'text-gray-800',
    imageUrl: 'https://images.unsplash.com/photo-1563394867331-e687a36112fd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1176',
  },
  {
    id: 5,
    title: 'Elderly Care Visit',
    category: 'Social Support',
    bgColor: 'bg-white',
    textColor: 'text-gray-800',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1681995460558-738a8856313c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fEVsZGVybHklMjBDYXJlJTIwVmlzaXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
  },
{
    id: 6,
    title: 'Free Medical Checkup Camp', 
    category: 'Public Health',
    bgColor: 'bg-white', 
    textColor: 'text-gray-800',
    imageUrl: 'https://images.unsplash.com/photo-1680759291357-9e1b771323d5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDMzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600',
  },
];


// Framer Motion Variants unchanged
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 10,
    },
  },
};


// --- Single Card Component (Updated to use <img> tag) ---
const MomentCard = ({ title, category, imageUrl }) => {
  return (
    <motion.div
      className="flex flex-col rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 cursor-pointer group bg-white overflow-hidden"
      variants={itemVariants}
      whileHover={{ scale: 1.02 }}
    >
      {/* Top Section: Image Area */}
      <div 
        className="relative h-64 overflow-hidden rounded-t-xl"
      >
        {/* সরাসরি <img> ট্যাগ ব্যবহার করা হচ্ছে */}
        <img
          src={imageUrl}
          alt={title}
          // object-cover ইমেজকে পুরো কন্টেইনার জুড়ে দেখাতে সাহায্য করে
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Title Text Over Image (যদি ছবির উপর টেক্সট দেখাতে চান) */}
        {/* যেহেতু আপনি ব্যাকগ্রাউন্ড রিমুভ করতে বলেছেন, আমি ধরে নিচ্ছি আপনি ছবির উপর টেক্সট দেখাবেন না। 
        তবুও, ছবির উপর একটি ব্ল্যাক-টু-ট্রান্সপারেন্ট গ্রাডিয়েন্ট সহ টাইটেল রাখার একটি অপশন নিচে দেওয়া হলো, যদি প্রয়োজন হয়। 
        যদি না চান, তবে নিচের <div className="absolute inset-0..."> ব্লকটি রিমুভ করে দিতে পারেন। */}
        <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-gray-900/70 to-transparent">
            <h3 className="relative z-10 text-2xl font-extrabold text-white drop-shadow-md">
              {title}
            </h3>
        </div>
      </div>
      
      {/* Bottom Section: Category Tag */}
      <div className="bg-white p-4 text-center border-t-2 border-gray-100">
        <span className="text-md font-bold tracking-wider uppercase text-teal-600 hover:text-teal-800 transition-colors duration-200">
          {category}
        </span>
      </div>
    </motion.div>
  );
};

// --- Main Moments Section Component ---
const MomentsSection = () => {
  const [moments, setMoments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const fakeApiCall = new Promise((resolve) => {
      setTimeout(() => {
        resolve(initialMomentsData);
      }, 1000); // 1 সেকেন্ডের জন্য লোডিং দেখাবে
    });

    fakeApiCall
      .then(data => {
        setMoments(data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="py-24 bg-gray-50 flex justify-center items-center h-96">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-12 h-12 border-4 border-t-4 border-t-teal-500 border-gray-200 rounded-full animate-spin"></div>
          <p className="text-xl text-gray-700 font-medium">Loading Community Moments...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 bg-gray-50 font-sans">
      <motion.div
        className="container mx-auto px-4 max-w-7xl"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header Section */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight mb-3">
            Moments of Collective Action
          </h2>
          <div className="w-16 h-1 mx-auto bg-teal-500 mb-4"></div>

          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            A glimpse into the diverse, inspiring work our community members are accomplishing every day, advancing social development.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" variants={containerVariants}>
          {moments.map((moment) => (
            // শুধু প্রয়োজনীয় prop গুলো পাঠানো হলো
            <MomentCard key={moment.id} title={moment.title} category={moment.category} imageUrl={moment.imageUrl} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default MomentsSection;