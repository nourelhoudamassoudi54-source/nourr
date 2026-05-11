import { useAuth, UserRole } from "@/contexts/AuthContext";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, Briefcase, Route, ClipboardCheck,
  BarChart3, UserCircle, FileText, LogOut,
  UsersRound, ListTodo, ShieldCheck
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const NAV_ITEMS: Record<UserRole, { title: string; url: string; icon: React.ElementType }[]> = {
  ADMIN_RH: [
    { title: "Tableau de bord", url: "/admin/dashboard", icon: LayoutDashboard },
    { title: "Validations", url: "/admin/validations", icon: ShieldCheck },
    { title: "Salariés", url: "/admin/salaries", icon: Users },
    { title: "Managers", url: "/admin/managers", icon: UsersRound },
    { title: "Postes", url: "/admin/postes", icon: Briefcase },
    { title: "Parcours", url: "/admin/parcours", icon: Route },
    { title: "Suivi RH", url: "/admin/suivi", icon: ClipboardCheck },
    { title: "Reporting", url: "/admin/reporting", icon: BarChart3 },
  ],
  MANAGER: [
    { title: "Tableau de bord", url: "/manager/dashboard", icon: LayoutDashboard },
    { title: "Mon équipe", url: "/manager/equipe", icon: UsersRound },
    { title: "Tâches", url: "/manager/taches", icon: ListTodo },
    { title: "Reporting", url: "/manager/reporting", icon: BarChart3 },
  ],
  SALARIE: [
    { title: "Tableau de bord", url: "/salarie/dashboard", icon: LayoutDashboard },
    { title: "Mon parcours", url: "/salarie/parcours", icon: Route },
    { title: "Mes tâches", url: "/salarie/taches", icon: ListTodo },
    { title: "Mes documents", url: "/salarie/documents", icon: FileText },
    { title: "Mon profil", url: "/salarie/profil", icon: UserCircle },
  ],
};

const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN_RH: "Admin RH",
  MANAGER: "Manager",
  SALARIE: "Salarié",
};

const ROLE_COLORS: Record<UserRole, string> = {
  ADMIN_RH: "bg-admin",
  MANAGER: "bg-manager",
  SALARIE: "bg-salarie",
};

export function AppSidebar() {
  const { user, logout } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  if (!user) return null;

  const items = NAV_ITEMS[user.role];
  const initials = `${user.prenom[0]}${user.nom[0]}`;

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <div className="flex items-center gap-3 px-4 py-5">
        <img
          src="/favicon.png"
          alt="HR Maps"
          className="h-9 w-9 shrink-0 rounded-lg object-contain"
        />
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">HR Maps</span>
            <span className="text-xs text-muted-foreground">{ROLE_LABELS[user.role]}</span>
          </div>
        )}
      </div>

      <Separator />

      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground/70">
            {!collapsed && "Navigation"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        end
                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                          active
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        }`}
                        activeClassName=""
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Separator className="mb-4" />
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className={`${ROLE_COLORS[user.role]} text-xs font-medium text-primary-foreground`}>
              {initials}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user.prenom} {user.nom}</p>
              <p className="text-xs text-muted-foreground truncate">{ROLE_LABELS[user.role]}</p>
            </div>
          )}
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              className="shrink-0 text-muted-foreground hover:text-destructive"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}