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
  const [failed, setFailed] = useState<string>();
  const url = item.image_url?.trim();
  const match = identify(item.name) ?? identify(item.category);
  const label = (item.name + " " + item.category).replaceAll("_", " ").replace(/non[- ]?veg/gi, "");
  const vegetarian = /\b(veg|veggie|vegetarian|aloo|paneer)\b/i.test(label);
  const dish = vegetarian && match === "burger" ? "veggie" : match;
  const original = url && url !== failed;
  const cutout = dish && ["juice", "salad", "cake", "sundae"].includes(dish);
  const fallback = !dish ? "/flame.svg" : cutout ? `/dishes/${dish}.png` : `/menu/${dish}.jpg`;
  const source = original ? url : fallback;

  return (
    <span className={`dish-image ${className}`} data-dish={original ? "original" : dish ?? "brand"}>
      <img
        src={source}
        alt=""
        loading="lazy"
        className={original || (!cutout && dish) ? "object-cover" : "dish-cutout"}
        onError={original ? () => setFailed(url) : undefined}
      />
    </span>
  );
}
