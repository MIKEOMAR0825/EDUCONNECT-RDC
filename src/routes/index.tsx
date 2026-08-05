import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Building2,
  GraduationCap,
  Landmark,
  Lock,
  MessageSquare,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

import heroImage from "@/assets/hero-classroom.jpg";
import { RoyalLogo } from "@/components/royal-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { nationalStats } from "@/lib/demo-data";

export const Route = createFileRoute("/")({
  component: Accueil,
});

const espaces = [
  {
    to: "/ministere" as const,
    icon: Landmark,
    titre: "Ministère",
    texte: "Provinces, sous-divisions, validation des écoles, examens nationaux et indicateurs en temps réel.",
  },
  {
    to: "/ecole" as const,
    icon: Building2,
    titre: "Établissement",
    texte: "Classes, sections, élèves, enseignants, frais scolaires, bulletins et statistiques internes.",
  },
  {
    to: "/enseignant" as const,
    icon: GraduationCap,
    titre: "Enseignant",
    texte: "Présences, cotations, évaluations, devoirs, corrigés et communication avec les parents.",
  },
  {
    to: "/parent" as const,
    icon: Users,
    titre: "Parent",
    texte: "Notes, bulletins, présence, discipline, paiements et notifications instantanées.",
  },
  {
    to: "/eleve" as const,
    icon: Sparkles,
    titre: "Élève",
    texte: "Bulletins, devoirs, emploi du temps, classement et carte scolaire numérique.",
  },
];

const capacites = [
  { icon: ShieldCheck, titre: "SaaS multi-tenant", texte: "Chaque école dispose d'un espace totalement isolé, relié à la base nationale unique." },
  { icon: QrCode, titre: "Présence numérique", texte: "Le journal papier disparaît : QR Code, comportement, participation, notification immédiate aux parents." },
  { icon: Sparkles, titre: "Assistant IA", texte: "Détection des baisses de notes, des absences répétées et des risques d'abandon avec recommandations." },
  { icon: MessageSquare, titre: "Messagerie sécurisée", texte: "Parents, enseignants, direction et Ministère communiquent avec pièces jointes et historique." },
  { icon: Wallet, titre: "Frais scolaires", texte: "Suivi des paiements, reçus PDF, recettes et impayés consolidés par établissement." },
  { icon: BarChart3, titre: "Statistiques nationales", texte: "Indicateurs par province et sous-division, taux de réussite, effectifs et performances." },
];

const formatNombre = (valeur: number) => new Intl.NumberFormat("fr-FR").format(valeur);

function Accueil() {
  return (
    <div className="min-h-screen bg-background">
      <header className="surface-glass sticky top-0 z-40 border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <RoyalLogo className="size-9" />
          <div className="mr-auto">
            <p className="font-display text-sm font-semibold leading-tight">EDUCONNECT RDC</p>
            <p className="text-[11px] leading-tight text-muted-foreground">Plateforme nationale · RDC</p>
          </div>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link to="/ministere">Espace Ministère</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/ecole">Espace École</Link>
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden bg-royal text-primary-foreground">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Élèves congolais en classe avec leur enseignant équipé d'un ordinateur portable"
            width={1600}
            height={1008}
            className="size-full object-cover opacity-25"
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <Badge className="border-0 bg-gold-gradient text-gold-foreground">
            Ministère de l'Éducation Nationale et Nouvelle Citoyenneté
          </Badge>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.05] md:text-6xl">
            Toutes les écoles de la RDC dans une seule base de données nationale.
          </h1>
          <p className="mt-6 max-w-2xl text-base/relaxed text-primary-foreground/80 md:text-lg/relaxed">
            EDUCONNECT RDC relie le Ministère, les provinces éducationnelles, les établissements, les enseignants,
            les élèves et les parents dans un environnement unique, sécurisé et intelligent — conçu pour plusieurs
            millions d'élèves.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="secondary">
              <Link to="/ministere">
                Tableau de bord national
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/ecole">Inscrire mon établissement</Link>
            </Button>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-primary-foreground/15 pt-8 md:grid-cols-4">
            {[
              { k: "Écoles connectées", v: formatNombre(nationalStats.ecoles) },
              { k: "Élèves enregistrés", v: formatNombre(nationalStats.eleves) },
              { k: "Enseignants", v: formatNombre(nationalStats.enseignants) },
              { k: "Provinces éducationnelles", v: String(nationalStats.provinces) },
            ].map((item) => (
              <div key={item.k}>
                <dt className="text-xs uppercase tracking-wide text-primary-foreground/60">{item.k}</dt>
                <dd className="mt-1 font-display text-2xl font-semibold tabular-nums md:text-3xl">{item.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-semibold md:text-4xl">Cinq espaces, une seule plateforme</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Chaque profil accède uniquement à ce qui le concerne, avec des permissions strictes et un journal
          d'audit complet de chaque modification.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {espaces.map((espace) => (
            <Link key={espace.to} to={espace.to} className="group">
              <Card className="h-full shadow-card transition-all group-hover:-translate-y-1 group-hover:shadow-elevated">
                <CardContent className="p-6">
                  <span className="inline-flex rounded-xl bg-secondary p-2.5 text-primary">
                    <espace.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{espace.titre}</h3>
                  <p className="mt-2 text-sm/relaxed text-muted-foreground">{espace.texte}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Ouvrir l'espace
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-3xl font-semibold md:text-4xl">Une infrastructure nationale complète</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {capacites.map((c) => (
              <div key={c.titre}>
                <c.icon className="size-5 text-primary" />
                <h3 className="mt-3 text-base font-semibold">{c.titre}</h3>
                <p className="mt-1.5 text-sm/relaxed text-muted-foreground">{c.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Un dossier scolaire qui suit l'élève à vie</h2>
            <p className="mt-4 text-muted-foreground">
              Chaque élève reçoit un identifiant scolaire national unique. En cas de transfert, le dossier complet
              — identité, bulletins, notes, présences, sanctions, récompenses, certificats — est transmis
              électroniquement après validation. Aucune information n'est perdue.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Identifiant national unique et QR Code de la carte scolaire",
                "Historique complet des établissements fréquentés",
                "Chiffrement des données sensibles et journal d'audit",
                "Transfert inter-écoles validé par la sous-division",
              ].map((point) => (
                <li key={point} className="flex gap-2.5">
                  <Lock className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card className="shadow-elevated">
            <CardContent className="p-6">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Carte scolaire numérique</p>
              <div className="mt-4 rounded-xl bg-royal p-5 text-primary-foreground">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-primary-foreground/70">République Démocratique du Congo</p>
                    <p className="mt-1 font-display text-lg font-semibold">Ngalula Mwamba Grâce</p>
                    <p className="text-sm text-primary-foreground/80">4ème Scientifique · Lycée Royal de Kinshasa</p>
                  </div>
                  <QrCode className="size-14 text-gold" />
                </div>
                <p className="mt-6 font-mono text-sm tracking-wider text-gold">RDC-2026-00045879</p>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Au scan du QR Code, la présence est enregistrée et le parent reçoit instantanément une
                notification : « Votre enfant est arrivé à l'école à 07h28. »
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-8 text-sm text-muted-foreground">
          <RoyalLogo className="size-7" />
          <p>EDUCONNECT RDC — Plateforme nationale de gestion des écoles de la RDC</p>
          <p className="ml-auto">Version de démonstration · données fictives</p>
        </div>
      </footer>
    </div>
  );
}
