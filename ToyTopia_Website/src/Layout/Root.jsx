// // import React from 'react';
// // import { Outlet, useLocation } from 'react-router-dom';
// // import Navbar from '../Components/Navbar';
// // import Footer from '../Components/Footer';
// // import Slider from '../Components/Slider';
// // import Carousel from '../Components/Carousel';
// // import BestSellingToys from '../Components/BestSellingToys';
// // import Testimonials from '../Components/Testimonials';
// // import HeroSection from '../Components/HeroSection';

// // const Root = () => {
// //   const location = useLocation();

// //   const hideLayoutComponents = ['/login', '/register', '/profile', '/forgot-password'];
// //   const isToyDetailsPage = location.pathname.includes('/toy/');

// //   return (
// //     <div>
// //       <Navbar />
// //       {location.pathname === '/' && <HeroSection />}
// //       {!hideLayoutComponents.includes(location.pathname) && !isToyDetailsPage && (
// //         <>
// //           <Slider />
// //           <Carousel />
// //         </>
// //       )}

// //       <Outlet />

// //       {!hideLayoutComponents.includes(location.pathname) && !isToyDetailsPage && (
// //         <>
// //           <BestSellingToys />
// //           <Testimonials />
// //         </>
// //       )}

// //       <Footer />
// //     </div>
// //   );
// // };

// // export default Root;


// import React from 'react';
// import { Outlet, useLocation } from 'react-router-dom';
// import Navbar from '../Components/Navbar';
// import Footer from '../Components/Footer';
// import Slider from '../Components/Slider';
// import Carousel from '../Components/Carousel';
// import BestSellingToys from '../Components/BestSellingToys';
// import Testimonials from '../Components/Testimonials';
// import HeroSection from '../Components/HeroSection';

// const Root = () => {
//   const location = useLocation();

//   // ✅ নতুন ইভেন্ট রুটগুলি hideLayoutComponents অ্যারেতে যোগ করা হলো
//   const hideLayoutComponents = [
//     '/login', 
//     '/register', 
//     '/profile', 
//     '/forgot-password',
//     '/upcoming-events',   // 👈 যোগ করা হলো
//     '/create-event',      // 👈 যোগ করা হলো
//     '/manage-events',     // 👈 যোগ করা হলো
//     '/joined-events'      // 👈 যোগ করা হলো
//   ];
  
//   // যদি রুটে /toy/ থাকে, তবে সেই পেজটি টয় ডিটেইলস পেজ
//   const isToyDetailsPage = location.pathname.includes('/toy/');

//   // যদি বর্তমান রুটটি hideLayoutComponents অ্যারেতে না থাকে এবং Toy Details পেজ না হয়
//   const shouldShowExtraContent = !hideLayoutComponents.includes(location.pathname) && !isToyDetailsPage;

//   return (
//     <div>
//       <Navbar />
//       {location.pathname === '/' && <HeroSection />}
//       
//       {/* এই কন্টেন্ট শুধুমাত্র Home পেজে (এবং লুকানো নয় এমন অন্যান্য পেজে) দেখাবে */}
//       {shouldShowExtraContent && (
//         <>
//           <Slider />
//           <Carousel />
//         </>
//       )}

//       {/* ✅ আউটলেট: এইখানে আপনার UpcomingEvents, CreateEvent ইত্যাদি কম্পোনেন্ট লোড হবে */}
//       <Outlet />

//       {/* এই কন্টেন্ট শুধুমাত্র Home পেজে (এবং লুকানো নয় এমন অন্যান্য পেজে) দেখাবে */}
//       {shouldShowExtraContent && (
//         <>
//           <BestSellingToys />
//           <Testimonials />
//         </>
//       )}

//       <Footer />
//     </div>
//   );
// };

// export default Root;

import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import HeroSection from '../Components/HeroSection';
import ImpactFeatures from '../Components/ImpactFeatures';
import MomentsSection from '../Components/MomentsSection';
import NewsletterSection from '../Components/NewsletterSection';

const Root = () => {
  const location = useLocation();

  // Hide these layout components for specific routes
  const hideLayoutComponents = [
    '/login', 
    '/register', 
    '/profile', 
    '/forgot-password',
    '/upcoming-events',   // Don't show on upcoming events page
    '/create-event',      // Don't show on create event page
    '/manage-events',     // Don't show on manage events page
    '/joined-events'      // Don't show on joined events page
  ];

  // If the current route is /toy/ or any path that matches /toy/, it is the toy details page
  const isToyDetailsPage = location.pathname.includes('/toy/');

  // Check if the extra content should be shown (not for hidden routes or toy details page)
  const shouldShowExtraContent = !hideLayoutComponents.includes(location.pathname) && !isToyDetailsPage;

  return (
    <div>
      <Navbar />
      {location.pathname === '/' && <HeroSection />}

      {/* This content will only show on the Home page and other non-hidden pages */}
      {shouldShowExtraContent && (
        <>
          {/* Additional content like BestSellingToys, Testimonials, etc. is removed */}
        </>
      )}

      {/* This Outlet renders the matching component (like UpcomingEvents, CreateEvent, etc.) */}
      <Outlet />
      <ImpactFeatures/>
      <MomentsSection/>
      <NewsletterSection/>

      {/* This content will only show on the Home page and other non-hidden pages */}
      {shouldShowExtraContent && (
        <>
          {/* Additional content like BestSellingToys, Testimonials, etc. is removed */}
        </>
      )}

      <Footer />
    </div>
  );
};

export default Root;
