import Image from 'next/image';
import { visibleClients } from '@/data/clients';

/** Grayscale logo strip. Renders nothing until real, permitted logos exist. */
const ClientLogos = () => {
  if (visibleClients.length === 0) return null;

  return (
    <section
      aria-labelledby="clients-heading"
      className="border-y border-zinc-100 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="clients-heading"
          className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500"
        >
          Businesses we have worked with
        </h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {visibleClients.map((client) => (
            <li key={client.name}>
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label={`${client.name} (opens in a new tab)`}
              >
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={120}
                  height={40}
                  className="h-9 w-auto max-w-[140px] object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientLogos;
