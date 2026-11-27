import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, sectionTitle } from "@/components/ui/Section";

const audiences = [
  {
    title: "Investisseurs et propriétaires",
    text: "Face à l’obsolescence, aux exigences ESG et à des utilisateurs plus sélectifs, la valeur d’un actif dépend de sa capacité à se renouveler. Nous apportons un diagnostic fiable, un usage choisi, un budget maîtrisé et une exécution qui tient.",
    link: "Due diligence, valorisation, bureaux opérés",
  },
  {
    title: "Entreprises utilisatrices",
    text: "Votre lieu de travail est le premier vecteur de votre culture. Nous traduisons vos valeurs en espaces concrets, durables et inspirants, adaptés à vos besoins présents et futurs.",
    link: "Stratégie workplace, conception, travaux",
  },
];

export default function Audiences() {
  return (
    <section data-navbar-theme="light" className="relative overflow-hidden bg-cream py-[80px] min-[1280px]:py-[140px]">
      {/* Matérialité en transparence : monogramme JS en filigrane. */}
      <Image
        src="/images/logos/monograme.svg"
        alt=""
        aria-hidden="true"
        width={44}
        height={28}
        unoptimized
        className="pointer-events-none absolute -bottom-[8%] -right-[6%] h-auto w-[min(46vw,640px)] opacity-[0.05]"
      />
      <Container className="relative">
        <Eyebrow>À qui nous nous adressons</Eyebrow>
        <h2 className={`${sectionTitle} mt-[20px]`}>Deux clients, une même exigence</h2>
        <div className="mt-[48px] grid gap-[40px] min-[835px]:mt-[72px] min-[835px]:grid-cols-2 min-[835px]:gap-[32px]">
          {audiences.map((a) => (
            <div key={a.title} className="border-t border-charcoal pt-[24px]">
              <h3 className="m-0 text-[20px] font-semibold leading-[1.2] min-[1280px]:text-[24px]">{a.title}</h3>
              <p className="mt-[16px] max-w-[560px] text-[15px] leading-[1.6] text-charcoal/80 min-[1280px]:text-[17px]">{a.text}</p>
              <Link
                href="/#nos-missions"
                className="mt-[24px] inline-flex items-center gap-[8px] border-b border-charcoal pb-[4px] text-[13px] font-medium leading-none transition-opacity hover:opacity-60 min-[940px]:text-[15px]"
              >
                {a.link}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
