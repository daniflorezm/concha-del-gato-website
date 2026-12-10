import { restaurant } from "@/data/restaurant";

// Justo debajo del Hero: qué ofrece la app y los botones a las tiendas.
export function AppDownload() {
  return (
    <section id="app" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 sm:px-8">
      <div className="grid items-center gap-8 rounded-[2rem] border border-brand-gold/30 bg-background/60 px-5 py-8 sm:px-10 lg:grid-cols-[1.3fr_auto]">
        <div className="flex flex-col gap-5">
          <p className="text-xs uppercase tracking-[0.3em] text-brand-turquoise">
            Nueva app · Pedidos y puntos
          </p>
          <h2 className="font-logo text-3xl text-brand-gold sm:text-4xl">Descarga la app</h2>
          <ul className="grid gap-x-8 gap-y-3 text-foreground/80 sm:grid-cols-2">
            {restaurant.appBenefits.map((benefit) => (
              <li key={benefit} className="flex items-baseline gap-3">
                <span className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-brand-magenta" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          {restaurant.appStores.map((store) => (
            <li key={store.label} className="sm:w-56">
              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 flex-col items-center justify-center rounded-full border border-brand-magenta px-6 py-2 text-center transition-colors hover:bg-brand-magenta/15"
              >
                <span className="font-display text-xl text-foreground">{store.label}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-foreground/60">
                  {store.hint}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
