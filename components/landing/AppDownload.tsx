import { restaurant } from "@/data/restaurant";

// Botones a las fichas de la app en App Store y Google Play.
export function AppDownload() {
  return (
    <section id="app" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 sm:px-8">
      <div className="flex flex-col items-center gap-8 rounded-[2rem] border border-brand-gold/30 px-4 py-12 text-center sm:px-8">
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-brand-turquoise">
            Llévanos en el móvil
          </p>
          <h2 className="font-logo text-3xl text-brand-gold sm:text-5xl">Descarga la app</h2>
          <span className="h-px w-24 bg-brand-gold" />
        </div>
        <ul className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          {restaurant.appStores.map((store) => (
            <li key={store.label} className="sm:w-56">
              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-16 flex-col items-center justify-center rounded-full border border-brand-magenta px-6 py-3 transition-colors hover:bg-brand-magenta/15"
              >
                <span className="font-display text-2xl text-foreground">{store.label}</span>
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
