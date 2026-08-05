import { createFileRoute } from "@tanstack/react-router";
import { Award, BookOpen, CalendarDays, ClipboardList, FileText, LayoutDashboard, QrCode, TrendingUp } from "lucide-react";

import { DashboardShell, type NavItem } from "@/components/dashboard-shell";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { devoirs, emploiDuTemps, notesEleve } from "@/lib/demo-data";

export const Route = createFileRoute("/eleve")({
  head: () => ({
    meta: [
      { title: "Espace élève — EDUCONNECT RDC" },
      { name: "description", content: "Notes, bulletins, devoirs, emploi du temps, classement et carte scolaire numérique de l'élève." },
      { property: "og:title", content: "Espace élève — EDUCONNECT RDC" },
      { property: "og:description", content: "Suivez votre évolution scolaire et vos échéances en un seul endroit." },
    ],
  }),
  component: ElevePage,
});

const items: NavItem[] = [
  { title: "Mon tableau de bord", icon: LayoutDashboard },
  { title: "Mes notes", icon: BookOpen },
  { title: "Mes bulletins", icon: FileText },
  { title: "Mes devoirs", icon: ClipboardList, badge: "2" },
  { title: "Emploi du temps", icon: CalendarDays },
  { title: "Mes absences", icon: ClipboardList },
  { title: "Récompenses", icon: Award },
];

function ElevePage() {
  return (
    <DashboardShell
      espace="Espace Élève"
      entite="4ème Scientifique"
      utilisateur="Grâce Ngalula"
      initiales="GK"
      items={items}
      titre="Bonjour Grâce"
      sousTitre="Lycée Royal de Kinshasa · RDC-2026-00045879 · période 2"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Moyenne de la période" valeur="15,8/20" variation="+0,9" tendance="hausse" icon={TrendingUp} />
        <StatCard label="Classement" valeur="3e / 35" variation="+2 places" tendance="hausse" icon={Award} />
        <StatCard label="Devoirs à rendre" valeur="2" icon={ClipboardList} note="cette semaine" />
        <StatCard label="Absences" valeur="2" icon={ClipboardList} note="justifiées" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card className="shadow-card lg:col-span-3">
          <CardHeader>
            <CardTitle>Mes notes par matière</CardTitle>
            <CardDescription>Périodes 1 et 2 · année 2025–2026</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Matière</TableHead>
                  <TableHead className="text-right">Période 1</TableHead>
                  <TableHead className="text-right">Période 2</TableHead>
                  <TableHead className="text-right">Coef.</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {notesEleve.map((n) => (
                  <TableRow key={n.matiere}>
                    <TableCell className="font-medium">{n.matiere}</TableCell>
                    <TableCell className="text-right tabular-nums">{n.periode1}/20</TableCell>
                    <TableCell className="text-right tabular-nums font-semibold">{n.periode2}/20</TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">{n.coef}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Ma carte scolaire</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-royal p-5 text-primary-foreground">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-primary-foreground/70">République Démocratique du Congo</p>
                    <p className="mt-1 font-display text-base font-semibold">Ngalula Mwamba Grâce</p>
                    <p className="text-xs text-primary-foreground/80">4ème Scientifique</p>
                  </div>
                  <QrCode className="size-12 text-gold" />
                </div>
                <p className="mt-5 font-mono text-sm tracking-wider text-gold">RDC-2026-00045879</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Mes devoirs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {devoirs.map((d) => (
                <div key={d.intitule} className="flex items-start justify-between gap-3 border-b pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium">{d.intitule}</p>
                    <p className="text-xs text-muted-foreground">{d.matiere} · {d.echeance}</p>
                  </div>
                  <Badge variant={d.statut === "Remis" ? "secondary" : "outline"}>{d.statut}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="mt-4 shadow-card">
        <CardHeader>
          <CardTitle>Mon emploi du temps</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Heure</TableHead>
                <TableHead>Lundi</TableHead>
                <TableHead>Mardi</TableHead>
                <TableHead>Mercredi</TableHead>
                <TableHead>Jeudi</TableHead>
                <TableHead>Vendredi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {emploiDuTemps.map((ligne) => (
                <TableRow key={ligne.heure}>
                  <TableCell className="font-medium tabular-nums">{ligne.heure}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{ligne.lundi}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{ligne.mardi}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{ligne.mercredi}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{ligne.jeudi}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{ligne.vendredi}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}