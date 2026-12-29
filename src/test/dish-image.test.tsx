import { expect, it } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import DishImage from "@/components/DishImage";

it("falls back on a failed image and uses a replacement upload", () => {
  const item = { name: "Chicken Burger", category: "Chicken", image_url: "/menu-images/replacements/upload.jpg" };
  const { container, rerender } = render(<DishImage item={item} />);
  const image = container.querySelector("img")!;
  expect(image).toHaveAttribute("src", "/menu-images/replacements/upload.jpg");
  fireEvent.error(image);
  expect(image).toHaveAttribute("src", "/menu/burger.jpg");
  rerender(<DishImage item={{ ...item, image_url: "/menu-images/replacements/updated.jpg" }} />);
  expect(image).toHaveAttribute("src", "/menu-images/replacements/updated.jpg");
});

it("uses the category for blank image URLs and unrecognized names", () => {
  const { container } = render(
    <DishImage item={{ name: "Special", category: "Pizza", image_url: " " }} />
  );
  expect(container.querySelector("img")).toHaveAttribute("src", "/menu/pizza.jpg");
});

it.each([
  ["Hot Chicken Wings", "Chicken", "wings"],
  ["Chicken Popcorn", "Chicken", "popcorn"],
  ["Paneer Burger", "Burgers", "veggie"],
  ["Non-Veg Burger", "Burgers", "burger"],
  ["Chicken Burger Combo", "Meals", "meal"],
  ["Chicken Momos", "Chicken", "momos"],
  ["Peri Peri Fries", "Sides", "fries"],
  ["Chocolate Shake", "Beverages", "shake"],
])("selects the photo for %s", (name, category, photo) => {
  const { container } = render(<DishImage item={{ name, category, image_url: "/storage/v1/object/public/menu-images/12345.jpg" }} />);
  expect(container.querySelector("img")).toHaveAttribute("src", `/menu/${photo}.jpg`);
});

it("keeps an unmatched dish's upload", () => {
  const item = { name: "House Special", category: "Specials", image_url: "/existing.jpg" };
  const { container } = render(<DishImage item={item} />);
  expect(container.querySelector("img")).toHaveAttribute("src", "/existing.jpg");
});

it("uses the old upload if the bundled image fails, then stops on the logo", () => {
  const item = { name: "Burger", category: "Burgers", image_url: "/old.jpg" };
  const { container } = render(<DishImage item={item} />);
  const image = container.querySelector("img")!;
  expect(image).toHaveAttribute("src", "/menu/burger.jpg");
  fireEvent.error(image);
  expect(image).toHaveAttribute("src", "/old.jpg");
  fireEvent.error(image);
  expect(image).toHaveAttribute("src", "/flame.svg");
});
