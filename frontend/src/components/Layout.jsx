import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 body light:bg-slate-100 light:text-slate-950">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 p-4 md:p-6">
          <Navbar />
          <div className="mt-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
