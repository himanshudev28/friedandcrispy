import { useState } from "react";
import type { MenuItem } from "@/types/menu";

const dishes: [RegExp, string][] = [
  [/combo|meal/, "meal"],
  [/pizza/, "pizza"],
  [/burger|slider|zinger/, "burger"],
  [/sandwich|toastie/, "sandwich"],
  [/wrap|roll|shawarma/, "wrap"],
  [/momo|dumpling/, "momos"],
  [/fries|french fry|wedges/, "fries"],
  [/noodle|chow ?mein/, "noodles"],
  [/pasta|macaroni/, "pasta"],
  [/salad/, "salad"],
  [/brownie/, "brownie"],
  [/shake|cold coffee|frappe/, "shake"],
  [/cake/, "cake"],
  [/sundae|ice ?cream|dessert/, "sundae"],
  [/juice|orange/, "juice"],
  [/lime|mojito|lemon|soda|drink|beverage/, "lime"],
  [/wing|lollipop/, "wings"],
  [/pop ?corn|nugget|chicken bites/, "popcorn"],
  [/chicken|tender|bucket|drumstick|strips/, "chicken"],
];

function identify(value: string) {
  const name = value.toLowerCase().replaceAll("_", " ");
  return dishes.find(([pattern]) => pattern.test(name))?.[1];
}

type Props = {
  item: Pick<MenuItem, "name" | "category" | "image_url">;
  className?: string;
};

export default function DishImage({ item, className = "" }: Props) {
  const [failed, setFailed] = useState<string[]>([]);
  const url = item.image_url?.trim();
  const match = identify(item.name) ?? identify(item.category);
  const label = (item.name + " " + item.category).replaceAll("_", " ").replace(/non[- ]?veg/gi, "");
  const vegetarian = /\b(veg|veggie|vegetarian|aloo|paneer)\b/i.test(label);
  const dish = vegetarian && match === "burger" ? "veggie" : match;
  const cutout = dish && ["juice", "salad", "cake", "sundae"].includes(dish);
  const fallback = !dish ? "/flame.svg" : cutout ? `/dishes/${dish}.png` : `/menu/${dish}.jpg`;
  // The admin uploader marks new replacements with a dedicated storage folder.
  const replacement = url?.includes("/menu-images/replacements/");
  const candidates = replacement || cutout || !dish ? [url, fallback] : [fallback, url];
  const source = candidates.find(candidate => candidate && !failed.includes(candidate)) ?? "/flame.svg";
  const original = source === url && source !== "/flame.svg";
  const brand = source === "/flame.svg";

  return (
    <span className={`dish-image ${className}`} data-dish={brand ? "brand" : original ? "original" : dish}>
      <img
        src={source}
        alt=""
        loading="lazy"
        className={!brand && (original || !cutout) ? "object-cover" : "dish-cutout"}
        onError={brand ? undefined : () => setFailed(previous => [...previous, source])}
      />
    </span>
  );
}
