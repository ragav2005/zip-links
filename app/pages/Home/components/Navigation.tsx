import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import Logo from "~/components/Logo";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { useAuth } from "~/stores/useAuth";
import Profile from "./Profile";

const pages = [
  { to: "/shorten", label: "Links" },
  { to: "/geo-redirect", label: "Geo links" },
  { to: "/dashboard", label: "Dashboard" },
];

export const Navigation = () => {
  const { user, isVerifying } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-4 sm:px-6">
        <Link to="/" onClick={closeMenu} aria-label="ZipLinks home">
          <Logo />
        </Link>

        {user && (
          <nav aria-label="Main" className="hidden h-full gap-6 md:flex">
            {pages.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center border-y-2 border-transparent font-semibold text-muted-foreground hover:text-foreground",
                    isActive && "border-b-primary text-foreground"
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <Profile />
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="size-6" />
                ) : (
                  <Menu className="size-6" />
                )}
              </Button>
            </>
          ) : isVerifying ? (
            <span className="size-10 rounded-full bg-accent" />
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link to="/auth/signin">Sign in</Link>
              </Button>
              <Button asChild size="sm" className="hidden sm:inline-flex">
                <Link to="/auth/signup">Create account</Link>
              </Button>
            </>
          )}
        </div>
      </div>

      {user && isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t px-4 py-2 md:hidden"
        >
          {pages.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeMenu}
              className={({ isActive }) =>
                cn(
                  "flex h-12 items-center rounded-md px-3 text-lg font-semibold text-muted-foreground",
                  isActive && "bg-secondary text-foreground"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};
