'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Newspaper,
  Calendar,
  Trophy,
  Image,
  Users,
  UserCog,
  MessageSquare,
  BarChart3,
  Mail,
  HelpCircle,
  Settings,
  LogOut,
  Menu,
  X,
  GraduationCap,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { useAuth } from '@/components/auth-provider';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/dashboard/news', label: 'News', icon: Newspaper },
  { href: '/admin/dashboard/events', label: 'Events', icon: Calendar },
  { href: '/admin/dashboard/achievements', label: 'Achievements', icon: Trophy },
  { href: '/admin/dashboard/gallery', label: 'Gallery', icon: Image },
  { href: '/admin/dashboard/faculty', label: 'Faculty', icon: Users },
  { href: '/admin/dashboard/leadership', label: 'Leadership', icon: UserCog },
  { href: '/admin/dashboard/testimonials', label: 'Testimonials', icon: MessageSquare },
  { href: '/admin/dashboard/statistics', label: 'Statistics', icon: BarChart3 },
  { href: '/admin/dashboard/enquiries', label: 'Enquiries', icon: Mail },
  { href: '/admin/dashboard/faqs', label: 'FAQs', icon: HelpCircle },
  { href: '/admin/dashboard/settings', label: 'Site Settings', icon: Settings },
];

export function AdminShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out successfully');
    router.push('/admin');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <Link href="/admin/dashboard" className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-gradient-blue-gold flex items-center justify-center">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="font-serif text-base font-bold text-white">PACE NR</span>
          <span className="text-[9px] text-gold font-semibold tracking-widest uppercase">
            Admin Panel
          </span>
        </div>
      </Link>
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-1',
                active
                  ? 'bg-gradient-blue-gold text-white'
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-white/10">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ExternalLink className="w-5 h-5" />
          View Website
        </Link>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors w-full"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-navy flex-col fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden fixed top-4 left-4 z-50">
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0 bg-navy">
          <SheetHeader className="p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
          </SheetHeader>
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        <header className="h-16 bg-white dark:bg-card border-b flex items-center justify-between px-4 lg:px-8 sticky top-0 z-20">
          <div className="lg:ml-0 ml-12">
            <h1 className="font-serif text-lg font-bold">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user?.email}
            </span>
            <div className="w-9 h-9 rounded-full bg-gradient-blue-gold flex items-center justify-center text-white text-sm font-bold">
              {user?.email?.charAt(0).toUpperCase() || 'A'}
            </div>
          </div>
        </header>
        <div className="p-4 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
