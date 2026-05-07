import SideNavigation from "@/app/_components/SideNavigation";

function Layout({ children }) {
  return (
    <div className="grid grid-cols-[16rem_1fr] h-full pag-12">
      <SideNavigation />
      <div className="py-1 px-8">{children}</div>
    </div>
  );
}

export default Layout;
