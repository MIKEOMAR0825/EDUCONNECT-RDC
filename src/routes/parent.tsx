import { createFileRoute } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ClipboardList,
  FileText,
  LayoutDashboard,
  MessageSquare,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { DashboardShell, type NavItem } from "@/components/dashboard-shell";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { devoirs, messages, notifications, progression } from "@/lib/demo-data";

export const Route = createFileRoute("/parent")({
  head: () => ({
    meta: [
      { title: "Espace parent — EDUCONNECT RDC" },
      { name: "description", content: "Suivez les notes, la présence, la discipline, les devoirs et les paiements de votre enfant en temps réel." },
      { property: "og:title", content: "Espace parent — EDUCONNECT RDC" },
      { property: "og:description", content: "Notifications instantanées, bulletins téléchargeables et messagerie avec les enseignants." },
    ],
  }),
  component: ParentPage,
});

const items: NavItem[] = [
  { title: "Tableau de bord", icon: LayoutDashboard },
  { title: "Notes & bulletins", icon: FileText },
  { title: "Présence & discipline", icon: ClipboardList },
  { title: "Devoirs & examens", icon: BookOpen },
  { title: "Emploi du temps", icon: CalendarDays },
  { title: "Paiements", icon: Wallet },
  { title: "Messagerie", icon: MessageSquare, badge: "2" },
  { title: "Notifications", icon: Bell },
];

function ParentPage() {
  return (
    <DashboardShell
      espace="Espace Parent"
      entite="Parent de Grâce Ngalula"
      utilisateur="Mme Ngalula"
      initiales="KA"
      items={items}
      titre="Suivi de Grâce Ngalula Mwamba"
      sousTitre="4ème Scientifique · Lycée Royal de Kinshasa · RDC-2026-00045879"
      actions={
        <>
          <Button variant="outline">Déclarer une absence</Button>
          <Button>
            <Wallet className="size-4" />
            Payer les frais
          </Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Moyenne générale" valeur="15,8/20" variation="+0,9" tendance="hausse" icon={TrendingUp} />
        <StatCard label="Classement" valeur="3e / 35" variation="+2 places" tendance="hausse" icon={BookOpen} />
        <StatCard label="Taux de présence" valeur="97 %" icon={ClipboardList} note="2 absences justifiées" />
        <StatCard label="Solde des frais" valeur="45 USD" icon={Wallet} note="échéance 31/03" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card className="shadow-card lg:col-span-3">
          <CardHeader>
            <CardTitle>Progression scolaire</CardTitle>
            <CardDescription>Moyenne de l'élève comparée à la moyenne de la classe</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progression}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="periode" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis domain={[8, 20]} stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    color: "var(--card-foreground)",
                  }}
                />
                <Line type="monotone" dataKey="moyenne" name="Grâce" stroke="var(--chart-1)" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="classe" name="Classe" stroke="var(--chart-2)" strokeWidth={2} strokeDasharray="5 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="size-4 text-primary" />
              Notifications instantanées
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n.texte}
                className={
                  n.ton === "success"
                    ? "rounded-xl border-l-4 border-success bg-success/10 p-3"
                    : n.ton === "warning"
                      ? "rounded-xl border-l-4 border-warning bg-warning/10 p-3"
                      : "rounded-xl border-l-4 border-primary bg-secondary p-3"
                }
              >
                <p className="text-sm">{n.texte}</p>
                <p className="mt-1 text-xs text-muted-foreground">{n.temps}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Devoirs et examens à venir</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {devoirs.map((d) => (
              <div key={d.intitule} className="flex items-start justify-between gap-3 border-b pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium">{d.intitule}</p>
                  <p className="text-xs text-muted-foreground">{d.matiere} · échéance {d.echeance}</p>
                </div>
                <Badge variant={d.statut === "Remis" ? "secondary" : "outline"}>{d.statut}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Messagerie sécurisée</CardTitle>
            <CardDescription>Enseignants, direction et Ministère</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {messages.map((m) => (
              <div key={m.de} className="flex items-start justify-between gap-3 border-b pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium">{m.de}</p>
                  <p className="text-xs text-muted-foreground">{m.apercu}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{m.temps}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}