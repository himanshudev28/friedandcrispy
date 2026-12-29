import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Index from "@/pages/Index";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

it("keeps ordering, category links and mobile navigation accessible", () => {
  const client = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } });
  client.setQueryData(["featured-menu"], [{ id: "1", name: "Wings", category: "Chicken", price: 150 }]);
  client.setQueryData(["categories"], ["Chicken"]);
  render(
    <MemoryRouter>
      <QueryClientProvider client={client}><Index /></QueryClientProvider>
    </MemoryRouter>
  );
  expect(screen.getByRole("heading", { name: /fried chicken/i })).toBeVisible();
  expect(screen.getByRole("link", { name: "Chicken" })).toHaveAttribute("href", "/menu?category=Chicken");
  expect(screen.getByRole("link", { name: /Wings/ })).toHaveAttribute("href", "/menu?category=Chicken&search=Wings");
  const toggle = screen.getByLabelText("Open navigation");
  fireEvent.click(toggle);
  expect(screen.getByText("Browse menu")).toHaveAttribute("href", "/menu");
  fireEvent.keyDown(toggle, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});

it("scrolls the banner and keeps pickup and directions available without live dishes", async () => {
  const client = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } });
  client.setQueryData(["featured-menu"], []);
  client.setQueryData(["categories"], []);
  const { container } = render(
    <MemoryRouter>
      <QueryClientProvider client={client}><Index /></QueryClientProvider>
    </MemoryRouter>
  );
  expect(screen.getByRole("link", { name: "Burgers" })).toHaveAttribute("href", "/menu?search=burger");
  expect(screen.getByRole("link", { name: "Get directions" })).toBeVisible();
  fireEvent.click(screen.getByText("Can I collect my order?"));
  expect(screen.getByText(/Yes. Choose Pickup/)).toBeVisible();
  const strip = container.querySelector<HTMLElement>(".food-strip")!;
  const start = strip.style.getPropertyValue("--travel");
  vi.spyOn(strip, "getBoundingClientRect").mockReturnValue(new DOMRect(0, innerHeight / 2, 800, 64));
  fireEvent.scroll(window);
  await new Promise(resolve => requestAnimationFrame(resolve));
  const end = Number(strip.style.getPropertyValue("--travel"));
  expect(end).toBeGreaterThan(0);
  expect(end).toBeLessThan(Number(start));
});
