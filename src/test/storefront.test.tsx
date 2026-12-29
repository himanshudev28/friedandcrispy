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
