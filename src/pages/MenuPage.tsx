import DishImage from "@/components/DishImage";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { MenuItem, CartItem } from "@/types/menu";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ArrowLeft, Plus } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { toast } from "sonner";
import CartDrawer from "@/components/menu/CartDrawer";
import ReviewSection from "@/components/menu/ReviewSection";

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category");
  const search = searchParams.get("search") ?? "";
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data: items = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["menu"],
    queryFn: async () => {
      const { data, error } = await supabase.from("menu").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return (data || []) as MenuItem[];
    },
  });

  const categories = [...new Set(items.map(item => item.category))];
  if (selectedCategory && !categories.includes(selectedCategory)) categories.unshift(selectedCategory);

  const searchTerm = search.trim().toLowerCase();
  const filtered = items.filter(item =>
    (!selectedCategory || item.category === selectedCategory) && item.name.toLowerCase().includes(searchTerm)
  );

  function updateFilter(key: "category" | "search", value: string | null, replace = false) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace });
  }

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      if (prev.some(line => line.id === item.id)) {
        return prev.map(line => line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast.success(`${item.name} added to cart`);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(line => line.id === id ? { ...line, quantity: line.quantity + delta } : line)
      .filter(line => line.quantity > 0));
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(line => line.id !== id));
  const clearCart = () => setCart([]);

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-40 border-b bg-background" aria-label="Menu navigation">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap font-stamp text-xs tracking-tight sm:gap-2 sm:text-lg">
            <ArrowLeft className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /> Fried &amp; Crispy
          </Link>
          <div className="flex items-center gap-1 sm:gap-3">
            <Link to="/track" className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2 text-xs font-semibold hover:bg-muted sm:px-3 sm:text-sm">Track order</Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        <h1 className="font-mega text-[clamp(2.5rem,8vw,4.5rem)]">Our menu</h1>

        <div className="mb-6 mt-5 space-y-3 sm:mb-8">
          <div className="relative max-w-lg">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input aria-label="Search menu" placeholder="Search menu" value={search} onChange={event => updateFilter("search", event.target.value, true)} className="h-12 rounded-lg bg-card pl-10 text-base" />
          </div>
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Menu categories">
              {[null, ...categories].map(category => (
                <Button key={category ?? "__all"} variant={selectedCategory === category ? "default" : "outline"} size="sm"
                  aria-pressed={selectedCategory === category} className="h-auto min-h-11 max-w-full whitespace-normal break-words rounded-full px-3"
                  onClick={() => updateFilter("category", category)}>
                  {category?.replaceAll("_", " ") ?? "All"}
                </Button>
              ))}
            </div>
          )}
        </div>

        {isLoading ? (
          <p className="py-6 text-muted-foreground" role="status">Loading menu…</p>
        ) : isError ? (
          <div className="rounded-xl border bg-card p-5" role="alert">
            <p>We couldn’t load the menu.</p>
            <Button className="mt-3 min-h-11" variant="outline" onClick={() => refetch()}>Try again</Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border bg-card p-5">
            <p className="font-medium">No matching menu items.</p>
            {(selectedCategory || search) && (
              <Button className="mt-3 min-h-11" variant="outline" onClick={() => setSearchParams({})}>Clear filters</Button>
            )}
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {filtered.map(item => (
              <li key={item.id} className="dish-card flex min-w-0 gap-3 overflow-hidden rounded-xl border bg-card p-3 sm:flex-col sm:gap-0 sm:p-0">
                <div className="aspect-square w-[clamp(4.5rem,24vw,7rem)] shrink-0 overflow-hidden rounded-lg bg-muted sm:aspect-[16/10] sm:w-full sm:rounded-none">
                  <DishImage item={item} className="h-full w-full" />
                </div>
                <div className="min-w-0 flex-1 sm:p-4">
                  <p className="break-words text-xs font-medium text-muted-foreground">{item.category.replaceAll("_", " ")}</p>
                  <h2 className="mt-1 break-words font-display text-lg font-bold leading-snug sm:text-xl">{item.name}</h2>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                    <p className="font-bold tabular-nums text-primary">₹{Number(item.price).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</p>
                    <Button size="sm" aria-label={`Add ${item.name} to cart`} className="min-h-11 rounded-full px-3" onClick={() => addToCart(item)}>
                      <Plus className="mr-1 h-4 w-4" aria-hidden="true" /> Add
                    </Button>
                  </div>
                  <ReviewSection menuItemId={item.id} itemName={item.name} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <CartDrawer cart={cart} onUpdateQty={updateQty} onRemove={removeFromCart} onClear={clearCart} />
    </div>
  );
};

export default MenuPage;
