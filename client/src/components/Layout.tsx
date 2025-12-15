import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Forside", href: "/" },
    { label: "Services", href: "#services" },
    { label: "Priser", href: "#prices" },
    { label: "Find Vaskehal", href: "#locations" },
    { label: "Om Os", href: "#about" },
    { label: "Kontakt", href: "#contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Top Bar */}
      <div className="bg-black/50 backdrop-blur-sm border-b border-white/5 py-2 hidden md:block">
        <div className="container flex justify-between items-center text-xs text-muted-foreground font-mono">
          <div className="flex gap-6">
            <span className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
              <Phone className="w-3 h-3" /> (+45) 43 71 78 86
            </span>
            <span className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
              <Mail className="w-3 h-3" /> cph@truckwash.dk
            </span>
          </div>
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <Clock className="w-3 h-3" /> Man - Fre: 08:00 - 16:00
            </span>
            <span className="text-primary font-bold">94% VANDGENANVENDELSE</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-white/10 py-2"
            : "bg-transparent py-4"
        )}
      >
        <div className="container flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-300">
                <span className="text-primary-foreground font-display font-bold text-xl group-hover:-rotate-45 transition-transform duration-300">TW</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-wider leading-none">TRUCK WASH</span>
                <span className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase">Professionel Lastbilvask</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-wide relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <Button className="font-display font-bold tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm">
              BOOK VASK
            </Button>
          </nav>

          {/* Mobile Nav */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden text-foreground">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-l border-white/10 w-[300px]">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-8 mt-10">
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-2xl font-display font-bold text-foreground hover:text-primary transition-colors uppercase"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
                <div className="h-px w-full bg-white/10" />
                <div className="flex flex-col gap-4 text-muted-foreground font-mono text-sm">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary" />
                    (+45) 43 71 78 86
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary" />
                    cph@truckwash.dk
                  </div>
                </div>
                <Button className="w-full font-display font-bold tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm mt-4">
                  BOOK VASK
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 pt-20 pb-10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                  <span className="text-primary-foreground font-display font-bold text-lg">TW</span>
                </div>
                <span className="font-display font-bold text-xl tracking-wider">TRUCK WASH</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Danmarks hurtigste kvalitetsvask til store køretøjer. Vi har topmoderne vaskefaciliteter, der sikrer dig en yderst professionel lastbilvask.
              </p>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-6">Hurtige Links</h3>
              <ul className="space-y-4">
                {navItems.slice(0, 4).map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2 group">
                      <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-6">Kontakt</h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>Letland Allé 2,<br />2630 Taastrup</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <span>(+45) 43 71 78 86</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <span>cph@truckwash.dk</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-6">Åbningstider</h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Mandag - Fredag</span>
                  <span className="text-foreground">07:00 - 18:00</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Lørdag - Søndag</span>
                  <span className="text-foreground">Lukket</span>
                </li>
                <li className="mt-4 text-primary font-medium flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Selv Vask - Åbent 24/7
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Truck Wash ApS. CVR: 41004355</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">Privatlivspolitik</a>
              <a href="#" className="hover:text-foreground transition-colors">Handelsbetingelser</a>
              <a href="#" className="hover:text-foreground transition-colors">Cookie Indstillinger</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
