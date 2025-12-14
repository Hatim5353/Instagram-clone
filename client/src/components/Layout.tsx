import { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-pink-600">
            MiniGram
          </Link>
          
          {user ? (
            <nav className="flex items-center space-x-6">
              <Link href="/" className="text-gray-700 hover:text-pink-600 font-medium">
                Feed
              </Link>
              <Link href="/create" className="text-gray-700 hover:text-pink-600 font-medium">
                Create
              </Link>
              <Link 
                href={`/profile/${user._id}`} 
                className="text-gray-700 hover:text-pink-600 font-medium"
              >
                Profile
              </Link>
              <button 
                onClick={handleLogout}
                className="text-gray-700 hover:text-pink-600 font-medium"
              >
                Logout
              </button>
            </nav>
          ) : (
            <nav className="space-x-4">
              <Link 
                href="/login" 
                className="text-gray-700 hover:text-pink-600 font-medium"
              >
                Login
              </Link>
              <Link 
                href="/register" 
                className="text-gray-700 hover:text-pink-600 font-medium"
              >
                Register
              </Link>
            </nav>
          )}
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
