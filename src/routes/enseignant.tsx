import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, CalendarDays, ClipboardList, LayoutDashboard, MessageSquare, Save, Users } from "lucide-react";

import { DashboardShell, type NavItem } from "@/components/dashboard-shell";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { classes, devoirs, presenceJour } from "@/lib/demo-data";

export const Route = createFileRoute("/enseignant")({
  head: () => ({
    meta: [
      { title: "Espace enseignant — EDUCONNECT RDC" },
      { name: "description", content: "Encodage des présences et des notes, évaluations, devoirs et communication avec les parents." },
      { property: "og:title", content: "Espace enseignant — EDUCONNECT RDC" },
      { property: "og:description", content: "Journal numérique de classe : présence, comportement, participation et devoirs." },
    ],
  }),
  component: EnseignantPage,
});

const items: NavItem[] = [
  { title: "Mon tableau de bord", icon: LayoutDashboard },
  { title: "Mes classes", icon: Users },
  { title: "Présences du jour", icon: ClipboardList },
  { title: "Cotations & notes", icon: BookOpen },
  { title: "Évaluations & examens", icon: CalendarDays },
  { title: "Devoirs & corrigés", icon: BookOpen },
  { title: "Messagerie", icon: MessageSquare, badge: "3" },
];

function EnseignantPage() {
  return (
    <DashboardShell
      espace="Lycée Royal de Kinshasa"
      entite="Mathématiques · 4 classes"
      utilisateur="M. Mbala"
      initiales="MB"
      items={items}
      titre="Journal numérique du jour"
      sousTitre="Lundi 16 mars 2026 · 4ème Scientifique · 1ère heure"
      actions={
        <Button>
          <Save className="size-4" />
          Enregistrer le journal
        </Button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Élèves suivis" valeur="144" icon={Users} note="4 classes" />
        <StatCard label="Présence du jour" valeur="92 %" variation="+3 pts" tendance="hausse" icon={ClipboardList} />
        <StatCard label="Devoirs à corriger" valeur="27" icon={BookOpen} note="échéance cette semaine" />
        <StatCard label="Moyenne de mes classes" valeur="13,6/20" variation="+0,4" tendance="hausse" icon={BookOpen} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card className="shadow-card lg:col-span-3">
          <CardHeader>
            <CardTitle>Présence, comportement et participation</CardTitle>
            <CardDescription>Les parents sont notifiés dès l'enregistrement</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Élève</TableHead>
                  <TableHead>Présence</TableHead>
                  <TableHead>Comportement</TableHead>
                  <TableHead>Participation</TableHead>
                  <TableHead>Devoir</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {presenceJour.map((p) => (
                  <TableRow key={p.nom}>
                    <TableCell className="font-medium">{p.nom}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          p.presence === "Absent" ? "destructive" : p.presence === "Retard" ? "outline" : "secondary"
                        }
                      >
                        {p.presence}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{p.comportement}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{p.participation}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{p.devoir}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Mes classes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {classes.slice(0, 4).map((c) => (
                <div key={c.nom} className="flex items-center justify-between border-b pb-3 text-sm last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">{c.nom}</p>
                    <p className="text-xs text-muted-foreground">{c.eleves} élèves · {c.section}</p>
                  </div>
                  <span className="font-semibold tabular-nums">{c.moyenne.toFixed(1)}/20</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Devoirs programmés</CardTitle>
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
        </div>
      </div>
    </DashboardShell>
  );
}