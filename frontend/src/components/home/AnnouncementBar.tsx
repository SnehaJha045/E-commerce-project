import { ShoppingBag } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="flex h-[27px] items-center justify-center gap-2 bg-[#292929] text-[10px] text-[#d8ef83]">
      <ShoppingBag size={12} strokeWidth={1.5} aria-hidden="true" />
      <p>Free Shipping on Orders Over $90</p>
    </div>
  );
}
