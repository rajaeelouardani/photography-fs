"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const partners = [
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
    website: "#",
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
  },
]

export default function PartnersPage() {
  const { t } = useLanguage()

  return (
    <div className="container mx-auto py-12 px-4 bg-white dark:bg-gray-900">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">{t("partners.title")}</h1>
      <p className="text-lg text-center max-w-3xl mx-auto mb-12 text-gray-700 dark:text-gray-300">
        {t("partners.subtitle")}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {partners.map((partner) => (
          <Card key={partner.id} className="flex flex-col h-full bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
            <CardHeader className="pb-4">
              <div className="flex justify-center mb-4">
                <div
                  className={`relative h-24 w-24 overflow-hidden rounded-full bg-muted dark:bg-gray-800 ${
                    partner.name === "IT Blaan" ? "bg-black dark:bg-black" : ""
                  }`}
                >
                  <Image
                    src={partner.logo || "/placeholder.svg"}
                    alt={`Logo ${partner.name}`}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              </div>
              <CardTitle className="text-center text-gray-900 dark:text-gray-100">{partner.name}</CardTitle>
              <CardDescription className="text-center text-gray-600 dark:text-gray-400">{partner.type}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-center text-gray-700 dark:text-gray-300">{partner.description}</p>
            </CardContent>
            <CardFooter className="pt-0 flex justify-center">
              <Button asChild variant="outline" className="border-gray-300 dark:border-gray-700">
                <Link href={partner.website} target="_blank" rel="noopener noreferrer">
                  {t("partners.visitSite")} <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
