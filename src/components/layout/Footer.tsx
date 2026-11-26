// import { Link } from "react-router-dom";
// import { Mail, MapPin } from "lucide-react";
// import { Logo } from "./Logo";
// import { NAV, SITE } from "@/content/site";
// import { sortedArticles } from "@/content/articles";
// import {
//   FacebookIcon,
//   InstagramIcon,
//   TikTokIcon,
// } from "@/components/ui/SocialIcons";

// const col = "mono-label mb-5 uppercase tracking-[0.18em] text-champagne";
// const link =
//   "text-ivory/75 transition-colors duration-300 hover:text-champagne";

// export function Footer() {
//   /* const socials = [
//     { href: SITE.social.facebook, label: "Facebook", Icon: FacebookIcon },
//     { href: SITE.social.instagram, label: "Instagram", Icon: InstagramIcon },
//     { href: SITE.social.tiktok, label: "TikTok", Icon: TikTokIcon },
//   ]; */
//   const socials = [
//     { label: "Facebook", Icon: FacebookIcon },
//     { label: "Instagram", Icon: InstagramIcon },
//     { label: "TikTok", Icon: TikTokIcon },
//   ];
//   return (
//     <footer className="relative bg-night text-ivory">
//       <div className="h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent" />
//       <div className="container-x grid gap-14 py-20 lg:grid-cols-12">
//         <div className="lg:col-span-4">
//           <Logo light />
//           <p className="mt-7 max-w-sm text-[0.98rem] leading-relaxed text-ivory/75">
//             {SITE.fullName}. {SITE.object}
//           </p>
//           <p className="mt-6 font-display text-2xl italic text-champagne">
//             « {SITE.slogan} »
//           </p>
//           <ul className="mt-8 flex gap-3">
//             {/* {socials.map(({ href, label, Icon }) => (
//               <li key={label}>
//                 <a
//                   href={href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={`${label} (nouvelle fenêtre)`}
//                   className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/25 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-champagne hover:text-night"
//                 >
//                   <Icon className="size-5" />
//                 </a>
//               </li>
//             ))} */}
//             {socials.map(({ label, Icon }) => (
//               <li key={label}>
//                 <span
//                   role="img"
//                   aria-label={label}
//                   className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/25"
//                 >
//                   <Icon className="size-5" />
//                 </span>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <nav
//           aria-label="Pied de page"
//           className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5"
//         >
//           <div>
//             <h2 className={col}>Naviguer</h2>
//             <ul className="space-y-3">
//               {NAV.map((n) => (
//                 <li key={n.to}>
//                   <Link to={n.to} className={link}>
//                     {n.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div>
//             <h2 className={col}>Nos engagements</h2>
//             <ul className="space-y-3">
//               <li>
//                 <Link to="/engagements#foi" className={link}>
//                   Foi
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/engagements#sante" className={link}>
//                   Santé
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/engagements#education" className={link}>
//                   Éducation
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/actions" className={link}>
//                   Nos actions
//                 </Link>
//               </li>
//              {/*  <li>
//                 <Link to="/soutenir" className={link}>
//                   Nous soutenir
//                 </Link>
//               </li> */}
//               <li>
//                 <Link to="/#" className={link}>
//                   Nous soutenir
//                 </Link>
//               </li>
//             </ul>
//           </div>
//           <div className="col-span-2 sm:col-span-1">
//             <h2 className={col}>Actualités</h2>
//             <ul className="space-y-3">
//               {sortedArticles.slice(0, 4).map((a) => (
//                 <li key={a.slug}>
//                   <Link
//                     to={`/actualites/${a.slug}`}
//                     className={`${link} line-clamp-2 text-[0.92rem]`}
//                   >
//                     {a.title}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </nav>

//         <div className="lg:col-span-3">
//           <h2 className={col}>Contact</h2>
//           <address className="space-y-4 not-italic text-ivory/80">
//             <p className="flex gap-3">
//               <MapPin
//                 aria-hidden
//                 className="mt-1 size-4 shrink-0 text-champagne"
//               />
//               <span>
//                 {SITE.address.street}
//                 <br />
//                 {SITE.address.city}
//               </span>
//             </p>
//             <p className="flex gap-3">
//               <Mail
//                 aria-hidden
//                 className="mt-1 size-4 shrink-0 text-champagne"
//               />
//               <a
//                 href={`mailto:${SITE.email}`}
//                 className="break-all transition-colors hover:text-champagne"
//               >
//                 {SITE.email}
//               </a>
//             </p>
//           </address>
//           <p className="mt-6 text-sm text-ivory/60">{SITE.taxNote}</p>
//         </div>
//       </div>

//       <div className="border-t border-ivory/10">
//         <div className="container-x flex flex-col items-start justify-between gap-4 py-7 text-sm text-ivory/60 md:flex-row md:items-center">
//           <p>
//             © {new Date().getFullYear()} AOCFM — {SITE.fullName}
//           </p>
//           <ul className="flex flex-wrap gap-x-7 gap-y-2">
//             {/* <li>
//               <Link to="/mentions-legales" className="hover:text-champagne">
//                 Mentions légales
//               </Link>
//             </li> */}
//             <li>
//               <Link to="#" className="hover:text-champagne">
//                 Mentions légales
//               </Link>
//             </li>
//             {/* <li>
//               <Link to="/confidentialite" className="hover:text-champagne">
//                 Politique de confidentialité
//               </Link>
//             </li> */}
//             <li>
//               <Link to="/#" className="hover:text-champagne">
//                 Politique de confidentialité
//               </Link>
//             </li>
//             <li className="mono-label">Foi · Santé · Éducation</li>
//           </ul>
//         </div>
//       </div>
//     </footer>
//   );
// }


import { Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, SITE } from "@/content/site";
import { sortedArticles } from "@/content/articles";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
} from "@/components/ui/SocialIcons";

const col = "mono-label mb-5 uppercase tracking-[0.18em] text-champagne";
const link = "text-ivory/75";

export function Footer() {
  const socials = [
    { label: "Facebook", Icon: FacebookIcon },
    { label: "Instagram", Icon: InstagramIcon },
    { label: "TikTok", Icon: TikTokIcon },
  ];

  return (
    <footer className="relative bg-night text-ivory">
      <div className="h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent" />

      <div className="container-x grid gap-14 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />

          <p className="mt-7 max-w-sm text-[0.98rem] leading-relaxed text-ivory/75">
            {SITE.fullName}. {SITE.object}
          </p>

          <p className="mt-6 font-display text-2xl italic text-champagne">
            « {SITE.slogan} »
          </p>

          <ul className="mt-8 flex gap-3">
            {socials.map(({ label, Icon }) => (
              <li key={label}>
                <span
                  role="img"
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-ivory/25"
                >
                  <Icon className="size-5" />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <nav
          aria-label="Pied de page"
          className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5"
        >
          <div>
            <h2 className={col}>Naviguer</h2>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.to}>
                  <span className={link}>{n.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={col}>Nos engagements</h2>
            <ul className="space-y-3">
              <li><span className={link}>Foi</span></li>
              <li><span className={link}>Santé</span></li>
              <li><span className={link}>Éducation</span></li>
              <li><span className={link}>Nos actions</span></li>
              <li><span className={link}>Nous soutenir</span></li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className={col}>Actualités</h2>
            <ul className="space-y-3">
              {sortedArticles.slice(0, 4).map((a) => (
                <li key={a.slug}>
                  <span className={`${link} line-clamp-2 text-[0.92rem]`}>
                    {a.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={col}>Contact</h2>

          <address className="space-y-4 not-italic text-ivory/80">
            <p className="flex gap-3">
              <MapPin
                aria-hidden
                className="mt-1 size-4 shrink-0 text-champagne"
              />
              <span>
                {SITE.address.street}
                <br />
                {SITE.address.city}
              </span>
            </p>

            <p className="flex gap-3">
              <Mail
                aria-hidden
                className="mt-1 size-4 shrink-0 text-champagne"
              />
              <span className="break-all">
                {SITE.email}
              </span>
            </p>
          </address>

          <p className="mt-6 text-sm text-ivory/60">{SITE.taxNote}</p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-7 text-sm text-ivory/60 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} AOCFM — {SITE.fullName}
          </p>

          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            <li>
              <span>Mentions légales</span>
            </li>
            <li>
              <span>Politique de confidentialité</span>
            </li>
            <li className="mono-label">Foi · Santé · Éducation</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
