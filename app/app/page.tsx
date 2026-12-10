import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Descarga la app",
  description: "Descarga la app de La Concha del Gato en la App Store o en Google Play.",
};

// Destino del QR impreso: en iPhone lleva a la App Store, en Android a Google
// Play, y en cualquier otro dispositivo (ordenador, iPad con vista de
// escritorio) muestra los dos enlaces.
export default async function AppPage() {
  const { appStoreUrl, playStoreUrl } = restaurant.app;
  const userAgent = (await headers()).get("user-agent") ?? "";

  if (appStoreUrl && /iPhone|iPad|iPod/i.test(userAgent)) redirect(appStoreUrl);
  if (playStoreUrl && /Android/i.test(userAgent)) redirect(playStoreUrl);

  const stores = [
    { label: "App Store", hint: "iPhone y iPad", href: appStoreUrl },
    { label: "Google Play", hint: "Android", href: playStoreUrl },
  ].filter((store) => store.href);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col items-center gap-8 px-4 pb-24 pt-32 text-center sm:px-8">
      <Logo variant="mark" className="h-24 w-auto" />
      <div className="flex flex-col items-center gap-4">
        <p className="text-xs uppercase tracking-[0.4em] text-brand-turquoise">
          {restaurant.name}
        </p>
        <h1 className="font-logo text-3xl text-brand-gold sm:text-5xl">Descarga la app</h1>
        <span className="h-px w-24 bg-brand-gold" />
      </div>

      {stores.length > 0 ? (
        <ul className="flex w-full flex-col gap-4 sm:flex-row sm:justify-center">
          {stores.map((store) => (
            <li key={store.label} className="sm:w-56">
              <a
                href={store.href}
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
      ) : (
        <p className="font-display text-xl text-foreground/70">Muy pronto disponible.</p>
      )}
    </main>
  );
}
