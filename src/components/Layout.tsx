import { Link, useLocation } from "wouter";
import { Store, Compass, ShoppingCart, Heart, User, MapPin, Bell } from "lucide-react";
import { useCartStore } from "../stores/cartStore";
import { useAuthStore } from "../stores/authStore";
import { useLocationStore } from "../stores/locationStore";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const cartItems = useCartStore((state) => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { zone, area } = useLocationStore();

  const navItems = [
    { icon: Store, label: "Shop", href: "/" },
    { icon: Compass, label: "Explore", href: "/explore" },
    { icon: ShoppingCart, label: "Cart", href: "/cart", badge: cartCount },
    { icon: Heart, label: "Favourite", href: "/favorites" },
    { icon: User, label: "Account", href: isAuthenticated ? "/profile" : "/login" },
  ];

  const hideNavRoutes = ["/splash", "/onboarding", "/login", "/signup", "/phone", "/verify", "/location", "/order-success", "/order-failed", "/checkout"];
  const showNav = !hideNavRoutes.some(route => location.startsWith(route));

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Mobile Top Bar - Only on Home */}
      {location === "/" && (
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-background sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <MapPin size={24} className="text-foreground" />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-foreground leading-none">{area}, {zone}</span>
            </div>
          </div>
          <button className="p-2 relative rounded-full hover:bg-muted" aria-label="Notifications">
            <Bell size={24} className="text-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
          </button>
        </div>
      )}

      {/* Desktop Sidebar */}
      {showNav && (
        <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 border-r border-border bg-card p-6">
          <Link href="/">
            <div className="flex items-center gap-2 mb-10 cursor-pointer">
              <img src="/favicon.svg" alt="Nectar Logo" className="w-8 h-8" />
              <span className="text-2xl font-bold text-primary">nectar</span>
            </div>
          </Link>

          <nav className="flex flex-col gap-2 flex-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.label} href={item.href}>
                  <div
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon size={24} className={isActive ? "text-primary" : "text-muted-foreground"} />
                    <span className={isActive ? "text-primary" : ""}>{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <div className="ml-auto bg-primary text-primary-foreground text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
                        {item.badge}
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>
        </aside>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col min-h-screen ${showNav ? "pb-20 lg:pb-0 lg:ml-64" : ""}`}>
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      {showNav && (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border flex justify-around items-center px-2 py-2 pb-safe z-50 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.label} href={item.href}>
                <div className="flex flex-col items-center justify-center p-2 min-w-[64px] cursor-pointer">
                  <div className="relative">
                    <Icon 
                      size={24} 
                      className={`mb-1 transition-colors ${isActive ? "text-primary" : "text-muted-foreground"}`} 
                    />
                    {item.badge !== undefined && item.badge > 0 && (
                      <div className="absolute -top-1 -right-2 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-background">
                        {item.badge}
                      </div>
                    )}
                  </div>
                  <span className={`text-[10px] font-medium transition-colors ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
