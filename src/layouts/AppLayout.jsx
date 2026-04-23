import { Outlet } from 'react-router-dom';
import FloatingAssistant from '../components/assistant/FloatingAssistant';
import Navbar from '../components/ui/Navbar';

export default function AppLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pb-20 pt-6 lg:pt-8">
        <Outlet />
      </main>
      <FloatingAssistant />
    </div>
  );
}
