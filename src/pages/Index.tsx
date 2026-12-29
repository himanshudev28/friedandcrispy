import { useHomeScroll } from "@/hooks/use-home-scroll";
import { Cravings, OrderGuide } from "@/components/HomeSections";
import DishImage from "@/components/DishImage";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Bike, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { supabase } from "@/integrations/supabase/client";
import { MenuItem } from "@/types/menu";

const menuLink = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
const categoryPath = (category: string) => `/menu?${new URLSearchParams({ category })}`;
const formatCategory = (category: string) => category.replaceAll("_", " ");

const Index = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: featuredItems = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["featured-menu"],
    queryFn: async () => {
      const { data, error } = await supabase.from("menu").select("*").limit(6);
      if (error) throw error;
      return (data || []) as MenuItem[];
    },
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("name").order("name");
      if (error) throw error;
      return data?.map(category => category.name) || [];
    },
  });

  const main = useHomeScroll(featuredItems.length);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background shadow-sm">
        <nav aria-label="Main navigation">
          <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
            <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-base font-stamp tracking-tight sm:text-2xl">
              <img src="/flame.svg" alt="" className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden="true" />
              Fried &amp; Crispy
            </Link>
            <div className="flex items-center gap-1 sm:gap-3">
              <Link to="/menu" className={`${menuLink} hidden bg-primary text-primary-foreground hover:bg-primary/90 sm:inline-flex`}>Order now</Link>
              <Link to="/track" className={`${menuLink} hidden hover:bg-muted md:inline-flex`}>Track order</Link>
              <ThemeToggle />
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={mobileMenuOpen}
                aria-controls="storefront-navigation"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-muted md:hidden"
                onClick={() => setMobileMenuOpen(open => !open)}
                onKeyDown={event => {
                  if (event.key === "Escape") setMobileMenuOpen(false);
                }}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <div id="storefront-navigation" hidden={!mobileMenuOpen} className="border-t px-4 py-2 md:hidden">
            <Link to="/menu" onClick={() => setMobileMenuOpen(false)} className="flex min-h-11 items-center font-semibold">Browse menu</Link>
            <Link to="/track" onClick={() => setMobileMenuOpen(false)} className="flex min-h-11 items-center font-semibold">Track order</Link>
          </div>
        </nav>
      </header>

      <main ref={main} className="storefront">
        <section className="chicken-hero" data-scroll>
          <img src="/hero-bg.jpg" alt="Golden fried chicken with burgers and fries" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <h1 className="font-mega">
              Fried chicken <span className="block">worth the</span>
              <span className="block text-[#ffbc39]">crunch</span>
            </h1>
            <p className="mt-5 max-w-[36ch] leading-relaxed sm:text-lg">
              Hand-breaded fried chicken, burgers and more in Gorakhpur.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to="/menu" className={`${menuLink} hero-order`}>
                Order now <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <p className="flex items-center gap-2 text-sm font-medium">
                <Bike className="h-5 w-5 text-[#ffbc39]" aria-hidden="true" /> Free delivery above ₹299
              </p>
            </div>
          </div>
        </section>

        <Cravings />
        <div className="food-strip" data-scroll aria-hidden="true">
          <div className="font-stamp">{"Fried & Crispy   ✦   Gorakhpur   ✦   ".repeat(8)}</div>
        </div>
        <section data-scroll className="home-wrap" aria-labelledby="menu-heading">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h2 id="menu-heading" className="font-mega text-[clamp(2rem,7vw,3.5rem)]">Explore the menu</h2>
            <Link to="/menu" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">
              Full menu <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {categories.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Menu categories">
              {categories.slice(0, 8).map(category => (
                <li key={category}>
                  <Link to={categoryPath(category)} className="inline-flex min-h-11 items-center rounded-full border bg-card px-4 text-sm font-semibold hover:border-primary hover:text-primary">
                    {formatCategory(category)}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {!featuredItems.length && (
            <div className="mt-6 flex flex-wrap items-center gap-4" role="status">
              {isLoading ? "Loading dishes…" : isError ? (
                <>We couldn’t load the dishes. <button className="font-bold text-primary underline" onClick={() => refetch()}>Try again</button></>
              ) : <a href="tel:+918005040580" className="underline">Call for today’s menu</a>}
            </div>
          )}
          {featuredItems.length > 0 && (
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
              {featuredItems.map(item => (
                <li key={item.id} className="min-w-0" data-scroll>
                  <Link
                    to={`/menu?${new URLSearchParams({ category: item.category, search: item.name })}`}
                    className="dish-card group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <DishImage item={item} className="h-full w-full" />
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
                      <p className="break-words text-xs font-medium text-muted-foreground">{formatCategory(item.category)}</p>
                      <h3 className="break-words font-display text-base font-bold leading-snug sm:text-xl">{item.name}</h3>
                      <p className="mt-auto flex items-center justify-between gap-1 pt-1 text-sm text-primary font-bold tabular-nums sm:text-base">
                        ₹{Number(item.price).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                        <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <OrderGuide />
      </main>

      <footer className="bg-[#211912] text-[#fff4e2]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:px-8">
          <div>
            <p className="font-stamp text-lg">Fried &amp; Crispy</p>
            <p className="mt-3 flex items-start gap-2 text-sm"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> Koni Jagdishpur Bypass, Gorakhpur</p>
            <a href="tel:+918005040580" className="inline-flex min-h-11 items-center gap-2 text-sm hover:underline"><Phone className="h-4 w-4" aria-hidden="true" /> 8005040580</a>
            <a href="mailto:info@friedandcrispy.com" className="flex min-h-11 items-center gap-2 break-all text-sm hover:underline"><Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> info@friedandcrispy.com</a>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-start gap-x-5 sm:justify-end">
            <Link to="/menu" className="inline-flex min-h-11 items-center text-sm hover:underline">Menu</Link>
            <Link to="/track" className="inline-flex min-h-11 items-center text-sm hover:underline">Track order</Link>
            <Link to="/admin" className="inline-flex min-h-11 items-center text-sm hover:underline">Admin</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default Index;
