import { AuthProvider } from '@/components/auth/AuthContext';
import ChatWidget from '@/components/chat/ChatWidget';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      {children}
      <ChatWidget />
    </AuthProvider>
  );
}
