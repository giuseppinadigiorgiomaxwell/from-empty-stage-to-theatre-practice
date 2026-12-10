import React from 'react';

export type AppRoute = 'curriculum' | 'studio' | 'rehearsal' | 'journal';

interface TopNavProps {
  activeRoute: AppRoute;
  activeWeek: number;
  onNavigate: (route: AppRoute) => void;
  onResumeActiveWeek: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeRoute,
  activeWeek,
  onNavigate,
  onResumeActiveWeek,
}) => {
  const navItems: Array<{ route: AppRoute; label: string }> = [
    { route: 'curriculum', label: 'Curriculum' },
    { route: 'studio', label: 'Video Studio' },
    { route: 'rehearsal', label: 'Rehearsal Lab' },
    { route: 'journal', label: 'Journal' },
  ];

  const weekTag = String(activeWeek).padStart(2, '0');

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5">
        <button
          type="button"
          onClick={() => onNavigate('curriculum')}
          className="font-display text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
        >
          Stagecraft Conservatory
        </button>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700 ${
                  isActive
                    ? 'text-slate-900 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-red-700"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onResumeActiveWeek}
            className="rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-red-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            Resume Week {weekTag}
          </button>
        </div>
      </div>

      {/* Mobile secondary single-row nav */}
      <nav
        aria-label="Mobile Navigation"
        className="flex md:hidden items-center justify-between gap-2 border-t border-slate-100 px-4 py-2 overflow-x-auto"
      >
        {navItems.map((item) => {
          const isActive = activeRoute === item.route;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className={`px-2 py-1 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'font-semibold text-red-700 underline underline-offset-4'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
