import { useState } from "react";
import type { MenuItem } from "@/types/menu";

const dishes: [RegExp, string][] = [
  [/cheese.*burger/, "cheeseburger"],
  [/burger|slider/, "burger"],
  [/pizza/, "pizza"],
  [/fries|french fry|wedges/, "fries"],
  [/noodle|chow ?mein/, "noodles"],
  [/pasta|macaroni/, "pasta"],
  [/salad/, "salad"],
  [/brownie/, "brownie"],
  [/cake/, "cake"],
  [/sundae|ice ?cream|dessert/, "sundae"],
  [/juice|orange/, "juice"],
  [/lime|mojito|lemon|soda|drink|beverage/, "lime"],
  [/combo|meal|bucket/, "meal"],
  [/chicken|wings|tender|nugget|popcorn|crispy/, "chicken"],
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
  const dish = identify(item.name) ?? identify(item.category) ?? "meal";
  const original = url && url !== failed;
  const useHero = ["meal", "chicken", "fries"].includes(dish);
  const source = original ? url : useHero ? "/hero-bg.jpg" : `/dishes/${dish}.png`;

  return (
    <span className={`dish-image ${className}`} data-dish={original ? "original" : dish}>
      <img
        src={source}
        alt=""
        loading="lazy"
        className={original || useHero ? "object-cover" : "dish-cutout"}
        onError={original ? () => setFailed(url) : undefined}
      />
    </span>
  );
}
