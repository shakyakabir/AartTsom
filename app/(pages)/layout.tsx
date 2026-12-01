import Navbar from "../components/layout/Header";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow ps-20 pe-20 pt-4">{children}</main>
      <footer className="bg-foreground text-white p-4">
        <p>&copy; 2024 Aart Tsom. All rights reserved.</p>
      </footer>
    </div>
  );
};
export default UserLayout;
