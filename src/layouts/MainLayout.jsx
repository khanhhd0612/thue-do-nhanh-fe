import { Outlet } from 'react-router-dom';
import { ArrowUpRight, MessageCircleMore } from 'lucide-react';
import { Button } from '../components/common';
import { Footer, Navbar, PageWrapper } from '../components/layout';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen text-ink">
      <Navbar isAuthenticated={false} walletBalance="350.000đ" />
      <PageWrapper>
        <main className="min-h-[calc(100vh-18rem)]">{children ?? <Outlet />}</main>
      </PageWrapper>
      <Footer />

      <Button
        variant="primary"
        className="chatbot-float fixed bottom-6 right-6 z-40 gap-2 shadow-float"
        leftIcon={<MessageCircleMore className="h-4 w-4" />}
      >
        AI Chat
        <ArrowUpRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
