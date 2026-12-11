import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { restaurant } from "@/data/restaurant";

export function SiteFooter() {
  const { address } = restaurant;
  return (
    <footer className="relative border-t border-brand-gold/20 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center text-sm text-foreground/55">
        <Logo className="h-12 w-14" />
        <p className="font-logo text-base text-brand-gold">La concha del gato</p>
        <p>
          {address.street} · {address.postalCode} {address.city}, {address.region}
        </p>
        <p className="flex flex-wrap justify-center gap-x-4">
          <a href={restaurant.phoneHref} className="inline-flex h-11 items-center px-1 hover:text-brand-turquoise">
            {restaurant.phone}
          </a>
          <Link href="/carta" className="inline-flex h-11 items-center px-1 hover:text-brand-turquoise">
            Carta
          </Link>
          <a href={restaurant.menuDelDiaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center px-1 hover:text-brand-turquoise">
            Menú del día
          </a>
          <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center px-1 hover:text-brand-turquoise">
            Cómo llegar
          </a>
        </p>
        <p className="flex flex-wrap items-center justify-center gap-x-4">
          <span className="text-xs uppercase tracking-[0.2em] text-foreground/40">Nuestra app</span>
          {restaurant.appStores.map((store) => (
            <a
              key={store.label}
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center px-1 hover:text-brand-turquoise"
            >
              {store.label}
            </a>
          ))}
        </p>
      </div>
    </footer>
  );
}
