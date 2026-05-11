import { APP_NAME } from '@tavern-forge/shared';
import { Button, Card } from '@tavern-forge/ui';

const pillars = [
  { label: 'Campanhas', value: '0' },
  { label: 'Personagens', value: '0' },
  { label: 'Mapas', value: '0' },
  { label: 'Combates', value: '0' }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8">
        <header className="flex items-center justify-between border-b border-[var(--line)] pb-5">
          <span className="text-lg font-semibold tracking-normal">{APP_NAME}</span>
          <Button variant="secondary">Entrar</Button>
        </header>

        <div className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase text-[var(--green)]">
              Mesa digital
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-normal sm:text-5xl">
              Tavern Forge
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)]">
              Um workspace para campanhas de RPG com personagens, dados, combate,
              mapas com grid e notas de mesa.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button>Nova campanha</Button>
              <Button variant="ghost">Ver personagens</Button>
            </div>
          </div>

          <Card className="border-[var(--line)] bg-[var(--panel)] p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-normal">Dashboard</h2>
                <p className="text-sm text-[var(--muted)]">Ambiente inicial do MVP</p>
              </div>
              <span className="rounded-md bg-[var(--gold)] px-3 py-1 text-sm font-semibold text-white">
                Etapa 1
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {pillars.map((item) => (
                <div key={item.label} className="rounded-md border border-[var(--line)] p-4">
                  <p className="text-sm text-[var(--muted)]">{item.label}</p>
                  <p className="mt-3 text-2xl font-bold">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-md border border-[var(--line)] p-4">
              <p className="text-sm font-semibold">API</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Health check preparado em <code>/health</code>.
              </p>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
