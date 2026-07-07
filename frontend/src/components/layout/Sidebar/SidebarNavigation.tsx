import SidebarItem from "./SidebarItem";
import { sidebarItems } from "./sidebar.data";

export default function SidebarNavigation() {
  return (
    <nav className="flex flex-1 flex-col gap-2 px-5 py-6">
      {sidebarItems.map((item) => (
        <SidebarItem
          key={item.title}
          icon={item.icon}
          title={item.title}
          path={item.path}
        />
      ))}
    </nav>
  );
}