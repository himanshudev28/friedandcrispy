import { expect, it } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import DishImage from "@/components/DishImage";

it("falls back on a failed image and uses a replacement upload", () => {
  const item = { name: "Chicken Burger", category: "Chicken", image_url: "/upload.jpg" };
  const { container, rerender } = render(<DishImage item={item} />);
  const image = container.querySelector("img")!;
  expect(image).toHaveAttribute("src", "/upload.jpg");
  fireEvent.error(image);
  expect(image).toHaveAttribute("src", "/dishes/burger.png");
  rerender(<DishImage item={{ ...item, image_url: "/updated.jpg" }} />);
  expect(image).toHaveAttribute("src", "/updated.jpg");
});

it("uses the category for blank image URLs and unrecognized names", () => {
  const { container } = render(
    <DishImage item={{ name: "Special", category: "Pizza", image_url: " " }} />
  );
  expect(container.querySelector("img")).toHaveAttribute("src", "/dishes/pizza.png");
});
