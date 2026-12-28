"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import GlowCard from "@/components/glow-card"
import LogoRing from "@/components/logo-ring"
import PageTitle from "@/components/page-title"
import { useLanguage } from "@/contexts/language-context"
import { cn } from "@/lib/utils"

type Partner = { id: number; name: string; description: string; logo: string; website?: string; type: string; dark?: boolean }

const partners: Partner[] = [
  {
    id: 1,
    name: "Université Moulay Ismail",
    description:
      "L'Université Moulay Ismail de Meknès est une institution d'enseignement supérieur publique fondée en 1989. Elle comprend plusieurs établissements répartis sur Meknès et sa région, et forme des milliers d'étudiants dans diverses disciplines. L'université soutient activement les initiatives étudiantes et les clubs universitaires comme le nôtre.",
    logo: "/images/umi-logo.png",
    website: "https://www.umi.ac.ma/",
    type: "Institution académique",
  },
  {
    id: 2,
    name: "Faculté des Sciences de Meknès",
    description:
      "La Faculté des Sciences de Meknès est notre institution d'accueil, relevant de l'Université Moulay Ismail. Fondée en 1982, elle offre des formations dans diverses disciplines scientifiques et soutient activement les clubs et associations d'étudiants. Elle nous fournit les espaces nécessaires pour nos activités et nous accompagne dans tous nos projets.",
    logo: "/images/fsm-logo.png",
    website: "https://www.fs-umi.ac.ma/",
    type: "Institution académique",
  },
  {
    id: 3,
    name: "Tech Business Hub",
    description:
      "Le Tech Business Hub (TBH) est un espace dédié à l'innovation et à l'entrepreneuriat technologique au sein de l'Université Moulay Ismail. Il soutient les étudiants et les jeunes entrepreneurs dans le développement de projets technologiques, en leur fournissant des ressources, des formations, des événements et un réseau de mentors. Le TBH vise à favoriser l'émergence de nouvelles startups technologiques et à renforcer les compétences des étudiants dans le domaine du business et de la technologie.",
    logo: "/images/tbh-logo.png",
    type: "Incubateur d'innovation",
  },
  {
    id: 4,
    name: "IVR Club FSM",
    description:
      "Le club IVR (Innovation, Visionnaire, Robotique) de la Faculté des Sciences de Meknès est un espace dédié à l'innovation technologique et à la robotique. Il offre aux étudiants passionnés par ces domaines l'opportunité de développer leurs compétences, de travailler sur des projets concrets et de participer à des compétitions nationales et internationales.",
    logo: "/images/ivr-logo.png",
    website: "https://ivrclubfs.com/",
    type: "Club étudiant",
  },
  {
    id: 5,
    name: "Injaz Al Maghrib",
    description:
      "Injaz Al Maghrib est une organisation à but non lucratif qui prépare les jeunes à réussir dans une économie globale.",
    logo: "/images/injaz-logo.png",
    website: "https://injazmorocco.org/",
    type: "ONG",
  },
  {
    id: 6,
    name: "TWINSHELP",
    description:
      "TWINSHELP est une entreprise dynamique spécialisée dans la création de sites web innovants et le développement de stratégies publicitaires percutantes en ligne.",
    logo: "/images/twinshelp-logo.png",
    website: "https://twinshelp.ma/",
    type: "Entreprise",
  },
  {
    id: 7,
    name: "UMI-MUN",
    description:
      "UMI-MUN (Model of United Nations de l'Université Moulay Ismail) est une simulation académique des Nations Unies où les étudiants jouent le rôle de délégués représentant différents pays pour débattre et résoudre des problèmes mondiaux. Cette initiative permet aux participants de développer leurs compétences en diplomatie, négociation, prise de parole en public et compréhension des enjeux internationaux.",
    logo: "/images/umi-mun-logo.png",
    website: "https://umi-mun.online",
    type: "Club universitaire",
  },
  {
    id: 8,
    name: "RIDUGE",
    description:
      "RIDUGE, Rallye International des Universités et des Grandes Écoles, réunit les étudiants sur des rallyes citoyens depuis 2011. Le 15 novembre 2026, avec VGK Village, il a organisé la 3e compétition de karting universitaire à Mansouria, dont le Photography Club FSM a réalisé les photographies.",
    logo: "/images/riduge-logo.png",
    website: "https://riduge.online/",
    type: "Organisateur",
  },
  {
    id: 9,
    name: "Chess Club FSM",
    description:
      "Le Chess Club de la Faculté des Sciences de Meknès, rattaché à l'Université Moulay Ismail, réunit les étudiants autour des échecs. Actif de 2023 à 2026, le club organise des tournois, des entraînements et des rencontres universitaires.",
    logo: "/images/chess-club-fsm-logo.jpg",
    website: "https://www.chess.com/club/faculte-des-sciences-meknes",
    type: "Club étudiant",
  },
  {
    id: 10,
    name: "Centre d'Employabilité Francophone – ENSAM Meknès",
    description:
      "Le Centre d'Employabilité Francophone de l'ENSAM Meknès, rattaché à l'Université Moulay Ismail et au réseau des CEF de l'Agence universitaire de la Francophonie, accompagne les étudiants vers l'emploi et l'entrepreneuriat. Il propose du conseil, des formations aux compétences transversales et des certifications professionnelles.",
    logo: "/images/cef-ensam-meknes.png",
    website: "https://www.ensam-umi.ac.ma/inauguration-du-centre-demployabilite-francophone/",
    type: "Centre d'employabilité",
  },
  {
    id: 11,
    name: "IT Blaan",
    description:
      "IT Blaan est l'agence digitale de Meknès qui a conçu ce site. Elle accompagne les entreprises et les organisations en web design, développement et communication digitale.",
    logo: "/images/it-blaan-logo.png",
    website: "https://www.itblaaan.com/fr",
    type: "Agence digitale",
    dark: true,
  },
]

export default function PartnersPage() {
  const { t } = useLanguage()

  return (
    <div className="bg-white text-gray-950 dark:bg-gray-950 dark:text-white">
      <PageTitle title={t("partners.title")} subtitle={t("partners.subtitle")} shape="globe" />
      <div className="bg-black pb-10">
        <LogoRing logos={partners} />
      </div>
      <ul className="mx-auto max-w-7xl gap-5 px-5 py-12 sm:columns-2 md:px-8 md:py-20 lg:columns-3">
        {partners.map((partner) => (
          <li key={partner.id} className="mb-5 break-inside-avoid">
            <GlowCard className="p-5 sm:p-6">
              <div className="flex items-center gap-4 sm:block">
                <div className={cn("relative h-16 w-24 shrink-0 sm:h-20 sm:w-36 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700", partner.dark ? "bg-black" : "bg-white")}>
                  <Image src={partner.logo} alt="" fill sizes="150px" className="object-contain p-2.5" />
                </div>
                <div className="sm:mt-5">
                  <h2 className="text-xl font-bold leading-snug"><bdi>{partner.name}</bdi></h2>
                  <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400"><bdi>{partner.type}</bdi></p>
                </div>
              </div>
              <p dir="auto" className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">{partner.description}</p>
              {partner.website && (
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("partners.visitSite")} : ${partner.name}`}
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-gray-400 underline-offset-4 hover:decoration-current"
                >
                  {t("partners.visitSite")}
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </a>
              )}
            </GlowCard>
          </li>
        ))}
      </ul>
    </div>
  )
}
