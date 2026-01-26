'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { LayoutDashboard, Target, Flag } from 'lucide-react';

const links = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Campaigns', href: '/admin/campaigns', icon: Flag },
  { name: 'Quests', href: '/admin/quests', icon: Target },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden bg-gray-50">
      <div className="w-full flex-none md:w-64 bg-white border-r border-gray-200">
        <div className="flex h-full flex-col px-3 py-4 md:px-2">
          <Link
            className="mb-2 flex h-20 items-end justify-start rounded-md bg-blue-600 p-4 md:h-20"
            href="/"
          >
            <div className="w-32 text-white md:w-40 font-bold text-xl">
              TAPLUT Admin
            </div>
          </Link>
          <div className="flex flex-col space-y-1 mt-4">
            {links.map((link) => {
              const LinkIcon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={clsx(
                    'flex h-12 grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3 text-black',
                    {
                      'bg-sky-100 text-blue-600': pathname === link.href,
                    },
                  )}
                >
                  <LinkIcon className="w-6" />
                  <p className="hidden md:block">{link.name}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <div className="grow p-6 md:overflow-y-auto md:p-12 text-black">{children}</div>
    </div>
  );
}
