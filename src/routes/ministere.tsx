import { createFileRoute } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Map,
  ScrollText,
  ShieldCheck,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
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
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { circulaires, ecolesEnAttente, inscriptionsParMois, nationalStats, provinces } from "@/lib/demo-data";

export const Route = createFileRoute("/ministere")({
  head: () => ({
    meta: [
      { title: "Tableau de bord national — EDUCONNECT RDC" },
      {
        name: "description",
        content:
          "Pilotage national : écoles, élèves, enseignants, validation des établissements et indicateurs par province éducationnelle.",
      },
      { property: "og:title", content: "Tableau de bord national — EDUCONNECT RDC" },
      {
        property: "og:description",
        content: "Indicateurs nationaux en temps réel pour le Ministère de l'Éducation Nationale de la RDC.",
      },
    ],
  }),
  component: MinisterePage,
});

const items: NavItem[] = [
  { title: "Tableau national", icon: LayoutDashboard },
  { title: "Provinces éducationnelles", icon: Map },
  { title: "Sous-divisions", icon: Building2 },
  { title: "Écoles", icon: Building2 },
  { title: "Validations", icon: ShieldCheck, badge: "4" },
  { title: "Programmes & cours", icon: BookOpen },
  { title: "Années scolaires", icon: CalendarDays },
  { title: "Examens nationaux", icon: FileText },
  { title: "Circulaires", icon: ScrollText },
  { title: "Audit & sécurité", icon: ShieldCheck },
];

const fmt = (v: number) => new Intl.NumberFormat("fr-FR").format(v);

function MinisterePage() {
  return (
    <DashboardShell
      espace="Espace Ministère"
      entite="MENNC · National"
      utilisateur="Secrétariat Général"
      initiales="SG"
      items={items}
      titre="Tableau de bord national"
      sousTitre="République Démocratique du Congo · année scolaire 2025–2026"
      actions={
        <>
          <Button variant="outline">
            <ScrollText className="size-4" />
            Publier une circulaire
          </Button>
          <Button>
            <Building2 className="size-4" />
            Enregistrer une école
          </Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Écoles connectées" valeur={fmt(nationalStats.ecoles)} variation="+3,1 %" tendance="hausse" icon={Building2} note="ce trimestre" />
        <StatCard label="Élèves enregistrés" valeur={fmt(nationalStats.eleves)} variation="+6,4 %" tendance="hausse" icon={Users} note="vs 2024–2025" />
        <StatCard label="Enseignants" valeur={fmt(nationalStats.enseignants)} variation="+1,8 %" tendance="hausse" icon={GraduationCap} />
        <StatCard label="Taux de réussite national" valeur={`${nationalStats.tauxReussite} %`} variation="+2,2 pts" tendance="hausse" icon={TrendingUp} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card className="shadow-card lg:col-span-3">
          <CardHeader>
            <CardTitle>Progression des inscriptions nationales</CardTitle>
            <CardDescription>Élèves enregistrés dans la base nationale unique</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={inscriptionsParMois}>
                <defs>
                  <linearGradient id="grad-eleves" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="mois" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(0)}M`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    color: "var(--card-foreground)",
                  }}
                  formatter={(v: number) => [fmt(v), "Élèves"]}
                />
                <Area type="monotone" dataKey="eleves" stroke="var(--chart-1)" strokeWidth={2} fill="url(#grad-eleves)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Taux de réussite par province</CardTitle>
            <CardDescription>Huit provinces les plus peuplées</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={provinces} layout="vertical" margin={{ left: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" domain={[50, 80]} stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis type="category" dataKey="nom" width={98} stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    color: "var(--card-foreground)",
                  }}
                  formatter={(v: number) => [`${v} %`, "Réussite"]}
                />
                <Bar dataKey="reussite" fill="var(--chart-1)" radius={[0, 6, 6, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card className="shadow-card lg:col-span-3">
          <CardHeader>
            <CardTitle>Établissements en attente de validation</CardTitle>
            <CardDescription>Dossiers déposés par les sous-divisions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Établissement</TableHead>
                    <TableHead>Province</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ecolesEnAttente.map((ecole) => (
                    <TableRow key={ecole.code}>
                      <TableCell>
                        <p className="font-medium">{ecole.nom}</p>
                        <p className="text-xs text-muted-foreground">
                          {ecole.code} · {ecole.cycle} · déposé le {ecole.depot}
                        </p>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{ecole.province}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{ecole.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button size="sm" variant="ghost" className="text-success">
                            <CheckCircle2 className="size-4" />
                            Valider
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive">
                            <XCircle className="size-4" />
                            Rejeter
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Indicateurs nationaux</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Taux de présence", valeur: nationalStats.tauxPresence },
                { label: "Écoles connectées à la base", valeur: 87.5 },
                { label: "Bulletins numérisés", valeur: 74.2 },
                { label: "Élèves avec carte QR", valeur: 62.8 },
              ].map((ind) => (
                <div key={ind.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{ind.label}</span>
                    <span className="font-semibold tabular-nums">{ind.valeur} %</span>
                  </div>
                  <Progress value={ind.valeur} className="mt-2 h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="size-4 text-primary" />
                Dernières circulaires
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {circulaires.map((c) => (
                <div key={c.titre} className="flex items-start justify-between gap-3 border-b pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium">{c.titre}</p>
                    <p className="text-xs text-muted-foreground">{c.date}</p>
                  </div>
                  <Badge variant="outline">{c.portee}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}