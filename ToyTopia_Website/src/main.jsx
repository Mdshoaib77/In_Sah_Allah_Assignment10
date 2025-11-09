// // // import { StrictMode } from 'react';
// // // import { createRoot } from 'react-dom/client';
// // // import './index.css';
// // // import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// // // import Root from './Layout/Root.jsx';
// // // import Home from './Components/Home.jsx';
// // // import Login from './Components/Login.jsx';
// // // import Profile from './Components/Profile.jsx';
// // // import Register from './Components/Register.jsx';
// // // import ToyDetails from './Components/ToyDetails.jsx';
// // // import NotFound from './Components/NotFound.jsx';
// // // import ForgotPassword from './Components/ForgotPassword';

// // // const router = createBrowserRouter([
// // //   {
// // //     path: '/',
// // //     Component: Root,
// // //     children: [
// // //       { index: true, Component: Home },
// // //       { path: '/login', Component: Login },
// // //       { path: '/profile', Component: Profile },
// // //       { path: '/register', Component: Register },
// // //       { path: '/forgot-password', Component: ForgotPassword },
// // //       { path: '/toy/:toyId', Component: ToyDetails },
// // //     ],
// // //   },
// // //   { path: '*', Component: NotFound },
// // // ]);

// // // createRoot(document.getElementById('root')).render(
// // //   <StrictMode>
// // //     <RouterProvider router={router} />
// // //   </StrictMode>
// // // );


// // import { StrictMode } from 'react';
// // import { createRoot } from 'react-dom/client';
// // import './index.css';
// // import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// // import Root from './Layout/Root.jsx';
// // import Home from './Components/Home.jsx';
// // import Login from './Components/Login.jsx';
// // import Profile from './Components/Profile.jsx';
// // import Register from './Components/Register.jsx';
// // import ToyDetails from './Components/ToyDetails.jsx';
// // import NotFound from './Components/NotFound.jsx';
// // import ForgotPassword from './Components/ForgotPassword';

// // // --- ✅ নতুন ইভেন্ট কম্পোনেন্টগুলির ইমপোর্ট যোগ করা হলো ---
// // // নিশ্চিত করুন এই ফাইলগুলি Components ফোল্ডারে আছে
// // import UpcomingEvents from './Components/UpcomingEvents.jsx';
// // import CreateEvent from './Components/CreateEvent.jsx';
// // import ManageEvents from './Components/ManageEvents.jsx';
// // import JoinedEvents from './Components/JoinedEvents.jsx';
// // // --------------------------------------------------------

// // const router = createBrowserRouter([
// //   {
// //     path: '/',
// //     Component: Root,
// //     children: [
// //       { index: true, Component: Home },
      
// //       // --- ✅ আপনার অনুরোধ অনুযায়ী নতুন রুটগুলি যোগ করা হলো ---
      
// //       // Navbar Link: /upcoming-events
// //       { path: '/upcoming-events', Component: UpcomingEvents }, 
      
// //       // প্রোফাইল ড্রপডাউন মেনুর রুট
// //       { path: '/create-event', Component: CreateEvent },
// //       { path: '/manage-events', Component: ManageEvents },
// //       { path: '/joined-events', Component: JoinedEvents },
      
// //       // ----------------------------------------------------
      
// //       { path: '/login', Component: Login },
// //       { path: '/profile', Component: Profile },
// //       { path: '/register', Component: Register },
// //       { path: '/forgot-password', Component: ForgotPassword },
// //       { path: '/toy/:toyId', Component: ToyDetails },
// //     ],
// //   },
// //   { path: '*', Component: NotFound },
// // ]);

// // createRoot(document.getElementById('root')).render(
// //   <StrictMode>
// //     <RouterProvider router={router} />
// //   </StrictMode>
// // );

// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import './index.css';
// import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import Root from './Layout/Root.jsx';
// import Home from './Components/Home.jsx';
// import Login from './Components/Login.jsx';
// import Profile from './Components/Profile.jsx';
// import Register from './Components/Register.jsx';
// import ToyDetails from './Components/ToyDetails.jsx';
// import NotFound from './Components/NotFound.jsx';
// import ForgotPassword from './Components/ForgotPassword.jsx';
// import UpcomingEvents from './Components/UpcomingEvents.jsx'; // Import UpcomingEvents component
// import CreateEvent from './Components/CreateEvent.jsx'; // Import CreateEvent component
// import ManageEvents from './Components/ManageEvents.jsx'; // Import ManageEvents component
// import JoinedEvents from './Components/JoinedEvents.jsx'; // Import JoinedEvents component

// const router = createBrowserRouter([
//   {
//     path: '/',
//     Component: Root,
//     children: [
//       { index: true, Component: Home },
//       { path: '/login', Component: Login },
//       { path: '/profile', Component: Profile },
//       { path: '/register', Component: Register },
//       { path: '/forgot-password', Component: ForgotPassword },
//       { path: '/toy/:toyId', Component: ToyDetails },
//       { path: '/upcoming-events', Component: UpcomingEvents },  // Add route for UpcomingEvents
//       { path: '/create-event', Component: CreateEvent },        // Add route for CreateEvent
//       { path: '/manage-events', Component: ManageEvents },      // Add route for ManageEvents
//       { path: '/joined-events', Component: JoinedEvents },      // Add route for JoinedEvents
//     ],
//   },
//   { path: '*', Component: NotFound },
// ]);

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <RouterProvider router={router} />
//   </StrictMode>
// );


// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import './index.css';
// import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import Root from './Layout/Root.jsx';
// import Home from './Components/Home.jsx';
// import Login from './Components/Login.jsx';
// import Profile from './Components/Profile.jsx';
// import Register from './Components/Register.jsx';
// import ToyDetails from './Components/ToyDetails.jsx';
// import NotFound from './Components/NotFound.jsx';
// import ForgotPassword from './Components/ForgotPassword';
// import UpcomingEvents from './Components/UpcomingEvents'; // Import UpcomingEvents Component
// import CreateEvent from './Components/CreateEvent'; // Import CreateEvent Component
// import ManageEvents from './Components/ManageEvents'; // Import ManageEvents Component
// import JoinedEvents from './Components/JoinedEvents'; // Import JoinedEvents Component

// const router = createBrowserRouter([
//   {
//     path: '/',
//     Component: Root,
//     children: [
//       { index: true, Component: Home },
//       { path: '/login', Component: Login },
//       { path: '/profile', Component: Profile },
//       { path: '/register', Component: Register },
//       { path: '/forgot-password', Component: ForgotPassword },
//       { path: '/toy/:toyId', Component: ToyDetails },
//       { path: '/upcoming-events', Component: UpcomingEvents },  // Upcoming Events Route
//       { path: '/create-event', Component: CreateEvent },        // Create Event Route
//       { path: '/manage-events', Component: ManageEvents },      // Manage Event Route
//       { path: '/joined-events', Component: JoinedEvents },      // Joined Events Route
//     ],
//   },
//   { path: '*', Component: NotFound },
// ]);

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <RouterProvider router={router} />
//   </StrictMode>
// );


// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import './index.css';
// import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import Root from './Layout/Root.jsx';
// import Home from './Components/Home.jsx';
// import Login from './Components/Login.jsx';
// import Profile from './Components/Profile.jsx';
// import Register from './Components/Register.jsx';
// import ToyDetails from './Components/ToyDetails.jsx';
// import NotFound from './Components/NotFound.jsx';
// import ForgotPassword from './Components/ForgotPassword';

// import CreateEvent from './Components/CreateEvent'; // Import CreateEvent Component
// import ManageEvents from './Components/ManageEvents'; // Import ManageEvents Component
// import JoinedEvents from './Components/JoinedEvents'; // Import JoinedEvents Component
// import UpcomingEvents from './Components/UpcomingEvents.jsx';

// const router = createBrowserRouter([
//   {
//     path: '/',
//     Component: Root,
//     children: [
//       { index: true, Component: Home },
//       { path: '/login', Component: Login },
//       { path: '/profile', Component: Profile },
//       { path: '/register', Component: Register },
//       { path: '/forgot-password', Component: ForgotPassword },
//       { path: '/toy/:toyId', Component: ToyDetails },
//       { path: '/upcoming-events', Component: UpcomingEvents },  // Upcoming Events Route
//       { path: '/create-event', Component: CreateEvent },        // Create Event Route
//       { path: '/manage-events', Component: ManageEvents },      // Manage Event Route
//       { path: '/joined-events', Component: JoinedEvents },      // Joined Events Route
//     ],
//   },
//   { path: '*', Component: NotFound },
// ]);

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <RouterProvider router={router} />
//   </StrictMode>
// );



import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Root from './Layout/Root.jsx';
// import Home from './Components/Home.jsx';
import Login from './Components/Login.jsx';
import Profile from './Components/Profile.jsx';
import Register from './Components/Register.jsx';
import NotFound from './Components/NotFound.jsx';
import ForgotPassword from './Components/ForgotPassword';

import CreateEvent from './Components/CreateEvent'; // Import CreateEvent Component
import ManageEvents from './Components/ManageEvents'; // Import ManageEvents Component
import JoinedEvents from './Components/JoinedEvents'; // Import JoinedEvents Component
import UpcomingEvents from './Components/UpcomingEvents.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      // { index: true, Component: Home },
      { path: '/login', Component: Login },
      { path: '/profile', Component: Profile },
      { path: '/register', Component: Register },
      { path: '/forgot-password', Component: ForgotPassword },
      { path: '/upcoming-events', Component: UpcomingEvents },  // Upcoming Events Route
      { path: '/create-event', Component: CreateEvent },        // Create Event Route
      { path: '/manage-events', Component: ManageEvents },      // Manage Event Route
      { path: '/joined-events', Component: JoinedEvents },      // Joined Events Route
    ],
  },
  { path: '*', Component: NotFound },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
