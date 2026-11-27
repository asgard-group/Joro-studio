import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

// Section « Équipe » (d'après la maquette de référence) : citation d'un fondateur en grand, signature,
// portraits de quelques membres de l'équipe à gauche, présentation du studio à droite.
// Les textes entre crochets et les portraits sont des emplacements : à remplacer par le contenu validé.
const members = ["Portrait 1", "Portrait 2"];

export default function TeamIntro() {
  return (
    <section data-navbar-theme="light" className="bg-[#F3F2ED] text-charcoal">
      <div className="mx-auto flex min-h-[100svh] max-w-[1920px] flex-col justify-between gap-[64px] px-[16px] py-[64px] min-[835px]:px-[32px] min-[1280px]:px-[48px] min-[1280px]:py-[100px]">
        <div>
          <blockquote className="m-0 max-w-[1250px] text-[clamp(32px,5.6vw,88px)] font-normal leading-[1.08] tracking-[-0.02em]">
            &ldquo;[Citation d&rsquo;un fondateur : <em className="font-light text-terracotta">le passage à mettre en valeur</em>].&rdquo;
          </blockquote>
          <p className="mt-[40px] text-[16px] min-[1280px]:text-[20px]">
            — <strong className="font-semibold">[Prénom Nom]</strong>, [Fonction]
          </p>
        </div>

        <div className="flex flex-col gap-[48px] min-[1280px]:flex-row min-[1280px]:items-end min-[1280px]:justify-between">
          <div className="flex gap-[16px] min-[1280px]:gap-[22px]">
            {members.map((m) => (
              <PhotoPlaceholder key={m} slot={m} className="aspect-[193/270] w-[calc(50%-8px)] max-w-[240px] min-[1280px]:w-[193px]" />
            ))}
          </div>

          <div className="flex flex-col gap-[16px] min-[835px]:flex-row min-[835px]:gap-[48px] min-[1280px]:max-w-[740px]">
            <div className="flex shrink-0 items-start gap-[8px] text-[13px] font-medium uppercase leading-none min-[1280px]:text-[14px]">
              <span className="mt-[2px] block h-[6px] w-[6px] bg-charcoal" aria-hidden="true" />
              Équipe
            </div>
            <div className="flex flex-col gap-[28px] text-[16px] leading-[1.75] min-[1280px]:text-[18px]">
              <p>[Présentation du studio : qui nous sommes, notre façon de travailler.]</p>
              <p>[Présentation de l&rsquo;équipe : profils, rôles, implication sur les projets.]</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
