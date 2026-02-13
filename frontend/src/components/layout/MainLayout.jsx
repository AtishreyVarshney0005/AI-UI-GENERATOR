import Header from "./Header";

export default function MainLayout({ children }) {
  return (
    <div>
      <Header />
      <div style={{ display: "flex", height: "calc(100vh - 50px)" }}>
        {children}
      </div>
    </div>
  );
}