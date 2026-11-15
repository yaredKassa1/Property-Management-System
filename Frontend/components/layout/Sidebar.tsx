'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { User } from '@/lib/types';
import { useLanguage } from '@/lib/contexts';
import { 
  ChartBarIcon,
  ArchiveBoxIcon,
  UserIcon,
  ArrowsRightLeftIcon,
  ArrowUturnLeftIcon,
  DocumentTextIcon,
  ShoppingCartIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  ChartPieIcon,
  UsersIcon,
  ClipboardDocumentListIcon,
} from '@heroicons/react/24/outline';

interface SidebarProps {
  user: User;
  isMobileOpen?: boolean;
  onNavigate?: () => void;
}

export function Sidebar({ user, isMobileOpen = false, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const baseNavigation = [
    { name: t('dashboard'), href: '/dashboard', icon: ChartBarIcon, roles: ['all'] },
    { name: t('assets'), href: '/assets', icon: ArchiveBoxIcon, roles: ['property_officer', 'approval_authority', 'purchase_department', 'quality_assurance', 'staff', 'vice_president'] },
    { name: t('assignments'), href: '/assignments', icon: UserIcon, roles: ['property_officer'] },
    { name: t('transfers'), href: '/transfers', icon: ArrowsRightLeftIcon, roles: ['property_officer', 'staff', 'vice_president', 'approval_authority', 'purchase_department', 'quality_assurance'] },
    { name: t('returns'), href: '/returns', icon: ArrowUturnLeftIcon, roles: ['property_officer', 'staff', 'quality_assurance'] },
    { name: t('requests'), href: '/requests', icon: DocumentTextIcon, roles: ['property_officer', 'staff', 'approval_authority', 'purchase_department', 'vice_president'] },
    { name: t('procurement'), href: '/procurement', icon: ShoppingCartIcon, roles: ['purchase_department', 'administrator'] },
    { name: t('vp_approvals'), href: '/vp-approvals', icon: CheckCircleIcon, roles: ['vice_president', 'administrator'] },
    { name: t('qa_inspections'), href: '/qa-inspections', icon: MagnifyingGlassIcon, roles: ['quality_assurance', 'property_officer', 'administrator'] },
    { name: t('reports'), href: '/reports', icon: ChartPieIcon, roles: ['property_officer', 'vice_president', 'approval_authority'] },
  ];

  const adminNavigation = [
    { name: t('dashboard'), href: '/dashboard', icon: ChartBarIcon, roles: ['administrator'] },
    { name: t('user_management'), href: '/users', icon: UsersIcon, roles: ['administrator'] },
    { name: t('audit_logs'), href: '/audit-logs', icon: ClipboardDocumentListIcon, roles: ['administrator'] },
  ];

  const navigation = user.role === 'administrator' ? adminNavigation : baseNavigation;

  const filteredNav = navigation.filter(
    (item) => item.roles.includes('all') || item.roles.includes(user.role)
  );

  return (
    <>
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={onNavigate}
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex h-dvh w-64 flex-col overflow-y-auto bg-gradient-to-b from-[#1578B8] via-[#1E9FE8] to-[#1578B8] shadow-xl transition-transform duration-200 md:z-0 md:translate-x-0',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header Section */}
        <div className="flex h-20 flex-shrink-0 items-center justify-center border-b border-white/20 bg-white/10 backdrop-blur-sm">
          <div className="text-center">
            <h3 className="text-lg font-bold text-white">WDUPMS</h3>
            <p className="text-xs text-white/70">Navigation</p>
          </div>
        </div>
      
        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
          {filteredNav.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const IconComponent = item.icon;
          
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  'group relative flex items-center rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-white" />
                )}
                <IconComponent className="mr-3 h-5 w-5 flex-shrink-0" />
                <span className="flex-1">{item.name}</span>
                {!isActive && (
                  <div className="absolute right-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/20 bg-white/5 px-4 py-4 backdrop-blur-sm">
          <p className="text-center text-xs text-white/60">Woldia University</p>
          <p className="mt-1 text-center text-xs text-white/40">Property Management System</p>
        </div>
      </aside>
    </>
  );
}
