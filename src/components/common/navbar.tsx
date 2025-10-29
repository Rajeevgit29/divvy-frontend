'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { useRef } from 'react';

import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import WalletConnectButton from './wallet-connect-button';
import VariableProximity from './variable-proximity';

export function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  return (
    <header 
      ref={navRef}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="font-bold">Pay-Later DAO</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'transition-colors hover:text-primary',
                  pathname === link.href ? 'text-primary font-semibold' : 'text-muted-foreground'
                )}
                style={{fontFamily: "'Inter', sans-serif"}}
              >
                {navRef.current && (
                  <VariableProximity
                    label={link.label}
                    fromFontVariationSettings="'wght' 400"
                    toFontVariationSettings="'wght' 900"
                    containerRef={navRef}
                    radius={150}
                    falloff='ease-out'
                  />
                )}
                {!navRef.current && link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <WalletConnectButton />
        </div>
      </div>
    </header>
  );
}