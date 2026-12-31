import Sidebar from "@/src/components/layout.tsx/Sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main
        style={{
          flex: 1,
          minWidth: 0,
          padding: "12px",
          backgroundColor: "#f4f4f4",
        }}
      >
        {children}
      </main>
    </div>
  );
}
