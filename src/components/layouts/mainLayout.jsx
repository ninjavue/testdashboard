import Header from "./header";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="flex items-stretch h-screen">
      <div className="flex flex-col w-full">
        <Header />
        <main className="h-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;