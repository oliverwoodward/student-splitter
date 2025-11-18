import Link from 'next/link';
import { DollarSign, ClipboardCheck, Home } from 'lucide-react';

export default function Dashboard() {
  const navItems = [
    {
      title: 'Bills & Expenses',
      description: 'Manage and split bills',
      icon: DollarSign,
      href: '/bills',
      gradient: 'from-purple-500 to-purple-700',
    },
    {
      title: 'Chore Checklist',
      description: 'Track household tasks',
      icon: ClipboardCheck,
      href: '/chores',
      gradient: 'from-pink-500 to-pink-700',
    },
    {
      title: 'House Management',
      description: 'Manage housemates',
      icon: Home,
      href: '/house',
      gradient: 'from-cyan-500 to-cyan-700',
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
        <h1 className="text-3xl font-bold text-center">Student Splitter</h1>
        <p className="text-center text-purple-100 mt-1">
          Your household companion
        </p>
      </div>

      {/* Navigation Cards */}
      <div className="flex-1 p-6 space-y-8">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="block">
            <div className={`bg-gradient-to-r ${item.gradient} p-6 rounded-2xl text-white hover:scale-105 transition-all cursor-pointer shadow-lg hover:shadow-xl active:scale-100`}>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                  <item.icon size={32} />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{item.title}</h2>
                  <p className="text-sm text-white/80 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
