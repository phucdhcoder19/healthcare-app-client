import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(...inputs));
}

// file: AnimatedCard.jsx
export  function AnimatedCard() {
  return <div>I'm animated</div>;
}