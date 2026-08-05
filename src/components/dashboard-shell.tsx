import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, Home, LogOut, Search, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { RoyalLogo } from "@/components/royal-logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export type NavItem = { title: string; icon: LucideIcon; badge?: string };

export interface DashboardShellProps {
  espace: string;
  entite: string;
  utilisateur: string;
  initiales: string;
  items: NavItem[];
  titre: string;
  sousTitre: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function DashboardShell({
  espace,
  entite,
  utilisateur,
  initiales,
  items,
  titre,
  sousTitre,
  actions,
  children,
}: DashboardShellProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar collapsible="icon">
          <SidebarHeader className="border-b border-sidebar-border px-3 py-4">
            <Link to="/" className="flex items-center gap-2.5">
              <RoyalLogo className="size-8 shrink-0" />
              <span className="flex flex-col overflow-hidden group-data-[collapsible=icon]:hidden">
                <span className="font-display text-sm font-semibold leading-tight">EDUCONNECT RDC</span>
                <span className="truncate text-xs text-sidebar-foreground/60">{espace}</span>
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item, index) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton isActive={index === 0} tooltip={item.title}>
                        <item.icon />
                        <span>{item.title}</span>
                        {item.badge ? (
                          <span className="ml-auto rounded-full bg-sidebar-primary px-1.5 py-0.5 text-[10px] font-semibold text-sidebar-primary-foreground group-data-[collapsible=icon]:hidden">
                            {item.badge}
                          </span>
                        ) : null}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="border-t border-sidebar-border">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Retour à l'accueil">
                  <Link to="/" data-status={pathname === "/" ? "active" : undefined}>
                    <Home />
                    <span>Accueil du portail</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Déconnexion">
                  <LogOut />
                  <span>Déconnexion</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="min-w-0">
          <header className="surface-glass sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4">
            <SidebarTrigger />
            <div className="hidden min-w-0 flex-1 items-center gap-2 md:flex">
              <div className="relative w-full max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Rechercher un élève, une classe, une école…" className="pl-9" />
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Badge variant="secondary" className="hidden lg:inline-flex">
                Année 2025–2026
              </Badge>
              <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
                <Bell className="size-4" />
                <span className="absolute right-2 top-2 size-2 rounded-full bg-flag-red" />
              </Button>
              <div className="flex items-center gap-2 pl-1">
                <Avatar className="size-8">
                  <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                    {initiales}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold leading-tight">{utilisateur}</p>
                  <p className="text-[11px] leading-tight text-muted-foreground">{entite}</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-6">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-2xl font-semibold md:text-3xl">{titre}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{sousTitre}</p>
              </div>
              {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
            </div>
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}