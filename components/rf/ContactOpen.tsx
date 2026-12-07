import Link from "next/link";
import { ArrowSvg } from "@/components/rf/Rf";

// Ligne d'appel de la page Contact : mène à la page /contact (formulaire).
export default function ContactOpen() {
  return (
    <Link href="/contact" className="blockContact__text" data-arrow-hover>
      Un projet, une question ? <b>Prendre rendez-vous.</b>
      <span className="buttonArrow buttonArrow--border">
        <span className="a" aria-hidden="true">
          {ArrowSvg}
          {ArrowSvg}
        </span>
      </span>
    </Link>
  );
}
