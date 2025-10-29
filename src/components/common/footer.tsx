import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-6">
      <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Pay-Later DAO. Hackathon Demo Only.
        </p>
        <div className="flex items-center gap-6">
          {FOOTER_LINKS.map(link => (
            <Link key={link.label} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
              {link.icon && <link.icon className="h-4 w-4" />}
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
