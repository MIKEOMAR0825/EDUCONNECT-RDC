import { createFileRoute } from "@tanstack/react-router";
import {
  Banknote,
  BookOpen,
  CalendarDays,
  ClipboardList,
  DoorOpen,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  Pencil,
  Plus,
  Trash2,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { DashboardShell, type NavItem } from "@/components/dashboard-shell";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { alertesIA, classes, ecoleStats, eleves, finances } from "@/lib/demo-data";

export const Route = createFileRoute("/ecole")({
  head: () => ({
    meta: [
      { title: "Espace établissement — EDUCONNECT RDC" },
      {
        name: "description",
        content:
          "Gestion complète de l'établissement : classes, sections, élèves, enseignants, frais scolaires, bulletins et statistiques.",
      },
      { property: "og:title", content: "Espace établissement — EDUCONNECT RDC" },
      {
        property: "og:description",
        content: "Direction scolaire : effectifs, présence, finances et pilotage pédagogique de l'école.",
      },
    ],
  }),
  component: EcolePage,
});

const items: NavItem[] = [
  { title: "Vue d'ensemble", icon: LayoutDashboard },
  { title: "Élèves", icon: Users },
  { title: "Inscriptions & transferts", icon: UserPlus },
  { title: "Classes & sections", icon: ClipboardList },
  { title: "Enseignants & personnel", icon: GraduationCap },
  { title: "Matières & programmes", icon: BookOpen },
  { title: "Emplois du temps", icon: CalendarDays },
  { title: "Salles", icon: DoorOpen },
  { title: "Frais scolaires", icon: Banknote },
  { title: "Bulletins", icon: ClipboardList },
  { title: "Annonces", icon: Megaphone },
];

const badgeStatut = (statut: string) =>
  statut === "À risque" ? "destructive" : statut === "Transfert" ? "outline" : "secondary";

function EcolePage() {
  return (
    <DashboardShell
      espace="Lycée Royal de Kinshasa"
      entite="LY-KIN-00871 · Kinshasa"
      utilisateur="Direction"
      initiales="DR"
      items={items}
      titre="Vue d'ensemble de l'établissement"
      sousTitre="Lycée Royal de Kinshasa · conventionnée · secondaire général"
      actions={
        <>
          <Button variant="outline">
            <Megaphone className="size-4" />
            Publier une annonce
          </Button>
          <Button>
            <Plus className="size-4" />
            Inscrire un élève
          </Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Effectif total" valeur={String(ecoleStats.effectif)} variation="+42" tendance="hausse" icon={Users} note="cette année" />
        <StatCard label="Taux de présence" valeur={`${ecoleStats.tauxPresence} %`} variation="+1,4 pt" tendance="hausse" icon={TrendingUp} />
        <StatCard label="Recettes du mois" valeur={`${new Intl.NumberFormat("fr-FR").format(ecoleStats.recettes)} USD`} variation="+5,7 %" tendance="hausse" icon={Banknote} />
        <StatCard label="Impayés" valeur={`${new Intl.NumberFormat("fr-FR").format(ecoleStats.impayes)} USD`} variation="-8,1 %" tendance="baisse" icon={Banknote} note="en réduction" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card className="shadow-card lg:col-span-3">
          <CardHeader>
            <CardTitle>Recettes et dépenses</CardTitle>
            <CardDescription>En dollars américains, cinq derniers mois</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={finances}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="mois" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    color: "var(--card-foreground)",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="recettes" name="Recettes" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="depenses" name="Dépenses" fill="var(--chart-2)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Assistant IA — alertes</CardTitle>
            <CardDescription>Analyse automatique des risques et progressions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {alertesIA.map((a) => (
              <div
                key={a.titre}
                className={
                  a.niveau === "critique"
                    ? "rounded-xl border-l-4 border-destructive bg-destructive/5 p-3"
                    : a.niveau === "attention"
                      ? "rounded-xl border-l-4 border-warning bg-warning/10 p-3"
                      : "rounded-xl border-l-4 border-success bg-success/10 p-3"
                }
              >
                <p className="text-sm font-semibold">{a.titre}</p>
                <p className="text-xs text-muted-foreground">{a.eleve}</p>
                <p className="mt-1.5 text-xs/relaxed">{a.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4 shadow-card">
        <CardHeader>
          <CardTitle>Gestion des données</CardTitle>
          <CardDescription>Chaque enregistrement peut être modifié ou supprimé</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="eleves">
            <TabsList>
              <TabsTrigger value="eleves">Élèves</TabsTrigger>
              <TabsTrigger value="classes">Classes</TabsTrigger>
            </TabsList>

            <TabsContent value="eleves" className="mt-4 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Élève</TableHead>
                    <TableHead>Classe</TableHead>
                    <TableHead className="text-right">Moyenne</TableHead>
                    <TableHead className="text-right">Présence</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {eleves.map((e) => (
                    <TableRow key={e.matricule}>
                      <TableCell>
                        <p className="font-medium">{e.nom}</p>
                        <p className="font-mono text-xs text-muted-foreground">{e.matricule}</p>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{e.classe}</TableCell>
                      <TableCell className="text-right tabular-nums">{e.moyenne.toFixed(1)}/20</TableCell>
                      <TableCell className="text-right tabular-nums">{e.presence} %</TableCell>
                      <TableCell>
                        <Badge variant={badgeStatut(e.statut)}>{e.statut}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button size="sm" variant="ghost">
                            <Pencil className="size-4" />
                            Modifier
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive">
                            <Trash2 className="size-4" />
                            Supprimer
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="classes" className="mt-4 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Classe</TableHead>
                    <TableHead>Section / option</TableHead>
                    <TableHead>Titulaire</TableHead>
                    <TableHead className="text-right">Effectif</TableHead>
                    <TableHead className="text-right">Moyenne</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classes.map((c) => (
                    <TableRow key={c.nom}>
                      <TableCell className="font-medium">{c.nom}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{c.section}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{c.titulaire}</TableCell>
                      <TableCell className="text-right tabular-nums">{c.eleves}</TableCell>
                      <TableCell className="text-right tabular-nums">{c.moyenne.toFixed(1)}/20</TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button size="sm" variant="ghost">
                            <Pencil className="size-4" />
                            Modifier
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive">
                            <Trash2 className="size-4" />
                            Supprimer
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}