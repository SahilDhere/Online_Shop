// import React from 'react';
// import Navbar from '../componets/Navbar';
// import Sidebar from '../componets/Sidebar';
// import Footer from './Footer';
// import { Outlet } from 'react-router-dom';

// function Layout() {
//   return (
//     <>
//       <Navbar />
//       <div className="flex pt-16 min-h-screen">
//         <Sidebar />
//         <div className="flex-1 flex flex-col">
//           <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
//             <Outlet />
//           </main>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }

// export default Layout;

import React, { useState } from 'react';
import Navbar from '../componets/Navbar';
import Sidebar from '../componets/Sidebar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

function Layout() {
  // 1. Lift the state here so Navbar and Sidebar can talk to each other
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* 2. Pass the setter to Navbar for the Hamburger Button */}
      <Navbar setIsOpen={setIsSidebarOpen} />

      <div className="flex flex-1 pt-20"> {/* pt-20 matches Navbar height */}
        
        {/* 3. Pass the state and setter to Sidebar for Mobile Drawer logic */}
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

        {/* 4. Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
          <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
            {/* This is where your Product Inventory / Analytics pages render */}
            <div className="max-w-[1600px] mx-auto">
                <Outlet />
            </div>
          </main>
          
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Layout;