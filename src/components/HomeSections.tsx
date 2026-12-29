import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import DishImage from "./DishImage";
import "./home.css";

const cravings = [
  { name: "Fried chicken", search: "chicken" },
  { name: "Burgers", search: "burger" },
  { name: "Fries", search: "fries" },
];

export function Cravings() {
  return (
    <section className="home-wrap" aria-labelledby="cravings-title" data-scroll>
      <h2 className="home-title font-mega" id="cravings-title">What are you craving?</h2>
      <div className="craving-grid">
        {cravings.map(({ name, search }) => (
          <Link key={name} to={`/menu?search=${search}`} className="craving" data-scroll>
            <DishImage item={{ name, category: name, image_url: null }} className="h-full w-full" />
            <span className="craving-name font-stamp">{name} <ArrowUpRight aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const questions = [
  ["Can I collect my order?", "Yes. Choose Pickup at checkout and collect your order from Koni Jagdishpur Bypass, Gorakhpur."],
  ["When is delivery free?", "Delivery is free on orders above ₹299. Choose Delivery at checkout and enter your address."],
  ["Where can I check my order?", "Open Track order and enter the order ID you received at checkout. On the same device, your latest order ID may already be filled in."],
];

export function OrderGuide() {
  return (
    <>
      <section className="order-spotlight" data-scroll aria-labelledby="delivery-title">
        <div className="home-wrap">
          <div className="order-art" aria-hidden="true">
            <img src="/dishes/lime.png" alt="" loading="lazy" />
            <img src="/dishes/burger.png" alt="" loading="lazy" />
          </div>
          <div className="relative">
            <h2 id="delivery-title" className="font-mega">Pick it up.<br /><span>Or stay in.</span></h2>
            <p className="mt-5 max-w-sm text-lg">Choose pickup or delivery at checkout. Get free delivery on orders above ₹299.</p>
            <div className="mt-7 flex flex-wrap items-center gap-6 font-bold">
              <Link className="hero-order inline-flex items-center rounded-full" to="/menu">Start an order</Link>
              <Link className="underline underline-offset-4" to="/track">Track order</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="home-wrap order-info" data-scroll aria-labelledby="visit-title">
        <div>
          <h2 id="visit-title" className="home-title font-mega">Find us in<br />Gorakhpur</h2>
          <p className="my-4 text-lg">Koni Jagdishpur Bypass, Gorakhpur</p>
          <a className="inline-flex items-center gap-2 py-3 font-bold text-primary underline underline-offset-4"
            href="https://www.google.com/maps/search/?api=1&query=Fried+%26+Crispy+Koni+Jagdishpur+Bypass+Gorakhpur">
            Get directions <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div>
          <h2 className="mb-4 text-3xl font-bold">Ordering questions</h2>
          {questions.map(([question, answer]) => (
            <details key={question} className="group border-t last:border-b">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-lg font-semibold">
                {question}<Plus className="shrink-0 text-primary group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pb-6 leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
