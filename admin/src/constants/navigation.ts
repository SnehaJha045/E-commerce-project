export interface NavigationItem {
  label: string;
  href: `/${string}`;
}

export interface NavigationGroup {
  title: string;
  href?: `/${string}`;
  items: NavigationItem[];
}

export const navigation = [
  { title: "Dashboard", href: "/", items: [] },
  {
    title: "Catalog",
    items: [
      { label: "Products", href: "/products" },
      { label: "Categories", href: "/categories" },
      { label: "Brands", href: "/brands" },
      { label: "Inventory", href: "/inventory" },
    ],
  },
  {
    title: "Sales",
    items: [
      { label: "Orders", href: "/orders" },
      { label: "Payments", href: "/payments" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns, warranty", href: "/returns" },
    ],
  },
  {
    title: "Customers",
    items: [
      { label: "Profiles", href: "/customers" },
      { label: "Reviews", href: "/reviews" },
      { label: "Support", href: "/support" },
      { label: "Promotions", href: "/promotions" },
    ],
  },
  {
    title: "Management",
    items: [
      { label: "Reports", href: "/reports" },
      { label: "Content", href: "/content" },
      { label: "Staff and roles", href: "/staff" },
      { label: "Settings", href: "/settings" },
    ],
  },
] satisfies NavigationGroup[];
