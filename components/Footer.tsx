import DaisyMark from "./DaisyMark";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";
import FooterContact from "./FooterContact";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 px-5 pb-10 pt-28 sm:px-10">
      <Reveal>
        <FooterContact />
      </Reveal>

      <div className="mt-12 flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2.5 text-ink">
          <DaisyMark className="h-7 w-7" />
          <span className="text-sm font-extrabold">MAYA SHOUKRY</span>
        </div>
        <SocialLinks />
        <p className="text-sm font-medium text-muted">
          © {new Date().getFullYear()} Maya Shoukry
        </p>
      </div>
    </footer>
  );
}
