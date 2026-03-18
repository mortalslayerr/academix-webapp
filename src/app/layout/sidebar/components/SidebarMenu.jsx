import { SidebarLink } from "./SidebarLink.jsx";

export const SidebarMenu = () => {
    return (
        <div className="h-full px-4 py-2 overflow-y-auto bg-white">
            <ul className="space-y-2 font-medium flex flex-col gap-4">
                <SidebarLink title="Dashboard" icon="ri-dashboard-2-line"/>
                <SidebarLink title="Courses" icon="ri-book-2-line" />
                <SidebarLink title="Assignments" icon="ri-article-line" />
                <SidebarLink title="Grades" icon="ri-profile-line" />
                <SidebarLink title="Discussions" icon="ri-chat-1-line" />
            </ul>
        </div>
    );
};