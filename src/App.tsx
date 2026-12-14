import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin, Instagram, CalendarCheck } from 'lucide-react';
import {
  DIFFERENTIATORS,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
  HERO_PORTRAIT_IMAGE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SERVICES,
  TESTIMONIALS,
  buildWhatsAppUrl,
} from './data/beautyContent';
import { EditorialImage } from './components/EditorialImage';
import { AutoImageCarousel } from './components/AutoImageCarousel';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { ResultsLightboxModal } from './components/ResultsLightboxModal';

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'cilios', label: 'Extensão de Cílios' },
  { id: 'sobrancelhas', label: 'Sobrancelhas' },
  { id: 'maquiagem', label: 'Maquiagem' },
  { id: 'estudio', label: 'O Estúdio' },
];

const BOOKING_PERIODS = ['Manhã', 'Tarde', 'Horário flexível'] as const;

export default function App() {
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('todos');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [activeLightboxSlide, setActiveLightboxSlide] = useState<number>(0);

  const [bookingService, setBookingService] = useState<string>('Extensão de Cílios');
  const [bookingPeriod, setBookingPeriod] = useState<(typeof BOOKING_PERIODS)[number]>('Manhã');

  const filteredGallery =
    galleryFilter === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const finalCtaHref = buildWhatsAppUrl(
    `Olá Michelly! Gostaria de agendar meu horário para ${bookingService} no período da ${bookingPeriod.toLowerCase()}. Há disponibilidade na agenda deste mês?`
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      {/* Header — 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E5DDD3] bg-[#FAF8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#inicio"
            className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
          >
            Michelly Felix Beauty
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-medium text-[#57504B] md:flex"
          >
            <a
              href="#diferenciais"
              className="whitespace-nowrap shrink-0 border-b border-transparent py-0.5 transition-colors duration-150 hover:border-[#8C6D5A] hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
            >
              Diferenciais
            </a>
            <a
              href="#resultados"
              className="whitespace-nowrap shrink-0 border-b border-transparent py-0.5 transition-colors duration-150 hover:border-[#8C6D5A] hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
            >
              Resultados
            </a>
            <a
              href="#agendamento"
              className="whitespace-nowrap shrink-0 border-b border-transparent py-0.5 transition-colors duration-150 hover:border-[#8C6D5A] hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
            >
              Agenda
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Agendar Horário</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Section */}
        <section id="inicio" className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#8C6D5A] sm:text-sm">
                <span>+6 Anos transformando olhares em Araras-SP</span>
                <span className="mx-2 text-[#C8B9AB]" aria-hidden="true">
                  ·
                </span>
                <span>Lash Designer &amp; Sobrancelhas</span>
              </p>

              <h1
                className="mt-4 max-w-2xl font-serif font-semibold tracking-tight text-[#DC2626] text-balance"
                style={{
                  fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)',
                  lineHeight: 1.07,
                }}
              >
                Desperte sua melhor versão com um olhar marcante e natural.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#57504B] sm:text-lg">
                Especialista em extensão de cílios e design de sobrancelhas no Centro de Araras.
                Acorde pronta todos os dias, com sofisticação, delicadeza e zero manutenção
                diária.
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
                <a
                  href={buildWhatsAppUrl(
                    'Olá Michelly! Vi seu trabalho e quero agendar meu horário pelo WhatsApp.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-lg bg-[#15803D] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span className="whitespace-nowrap">Agendar Meu Horário no WhatsApp</span>
                </a>

                <a
                  href="#resultados"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-[#1C1917] transition-colors duration-150 hover:text-[#8C6D5A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
                >
                  <span className="whitespace-nowrap border-b border-[#C8B9AB] pb-0.5">
                    Ver resultados
                  </span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-6 text-xs text-[#57504B]">
                Atendimento exclusivo com hora marcada no Centro de Araras - SP
              </p>
            </div>

            {/* Right Portrait Column */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E5DDD3] bg-[#F3EFEA]">
                <div className="aspect-3/4 w-full flex-1 overflow-hidden lg:aspect-auto">
                  <EditorialImage
                    src={HERO_PORTRAIT_IMAGE}
                    alt="Cliente da Michelly Felix Beauty com extensão de cílios natural e sobrancelhas alinhadas"
                    fallbackLabel="Michelly Felix Beauty"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#E5DDD3] bg-[#FAF8F5] px-5 py-3.5 text-xs text-[#57504B]">
                  <span className="font-medium text-[#1C1917]">
                    Beleza com propósito e delicadeza
                  </span>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#8C6D5A] transition-colors hover:text-[#1C1917]"
                  >
                    <span>{INSTAGRAM_HANDLE}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Seção de Autoridade & Diferenciais */}
        <section id="diferenciais" className="border-t border-[#E5DDD3] bg-[#F3EFEA]/60 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#8C6D5A]">
                  Autoridade &amp; Cuidado
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl text-balance">
                  Por que escolher a Michelly Felix?
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#57504B]">
                Cada atendimento une técnica apurada, visagismo e acolhimento para você sair
                confiante sem abrir mão da leveza.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              {DIFFERENTIATORS.map((item) => (
                <article
                  key={item.number}
                  className="flex flex-col justify-between rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] p-7 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-baseline justify-between border-b border-[#E5DDD3] pb-4">
                      <span className="font-serif text-2xl font-semibold tabular-nums text-[#8C6D5A]">
                        {item.number}
                      </span>
                      <span className="text-xs font-medium text-[#57504B]">{item.subtitle}</span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#57504B]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Prova Social / Galeria de Resultados + Depoimentos */}
        <section id="resultados" className="border-t border-[#E5DDD3] bg-[#FAF8F5] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-wide text-[#8C6D5A]">
                  Portfólio &amp; Prova Social
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl text-balance">
                  Acabamento refinado em cada olhar.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57504B] sm:text-base">
                  Confira resultados reais inspirados no nosso portfólio e clique em qualquer
                  foto para ver os detalhes de curvatura e harmonização.
                </p>
              </div>

              {/* Interactive Category Filter */}
              <div
                className="flex flex-wrap gap-1.5 rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] p-1.5"
                role="tablist"
                aria-label="Filtrar galeria de resultados"
              >
                {GALLERY_FILTERS.map((filter) => {
                  const active = galleryFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setGalleryFilter(filter.id)}
                      className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917] ${
                        active
                          ? 'bg-[#1C1917] text-[#FAF8F5]'
                          : 'text-[#57504B] hover:bg-[#F3EFEA] hover:text-[#1C1917]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bento Gallery Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGallery.map((item, idx) => {
                const isLeadItem = galleryFilter === 'todos' && idx === 0;
                const hasCarousel = Boolean(item.carouselImages && item.carouselImages.length > 0);

                if (hasCarousel && item.carouselImages) {
                  return (
                    <article
                      key={item.id}
                      className={`group flex flex-col overflow-hidden rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] text-left ${
                        isLeadItem ? 'sm:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      <div
                        className={`w-full overflow-hidden bg-[#F3EFEA] ${
                          isLeadItem ? 'aspect-16/10' : 'aspect-4/3'
                        }`}
                      >
                        <AutoImageCarousel
                          slides={item.carouselImages}
                          fallbackLabel={item.title}
                          intervalMs={3500}
                          onImageClick={(slideIdx) => {
                            setActiveLightboxSlide(slideIdx);
                            setActiveLightboxItem(item);
                          }}
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <p className="text-xs font-medium text-[#8C6D5A]">
                            <span>{item.categoryLabel}</span>
                            <span className="mx-2" aria-hidden="true">
                              ·
                            </span>
                            <span>{item.techniqueDetail}</span>
                          </p>
                          <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                            {item.title}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#57504B] sm:text-sm">
                            {item.beforeAfterNote}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveLightboxSlide(0);
                            setActiveLightboxItem(item);
                          }}
                          className="mt-4 inline-flex w-fit items-center gap-1 text-xs font-semibold text-[#1C1917] transition-colors hover:text-[#8C6D5A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
                        >
                          <span>Ver detalhes do resultado</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </article>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveLightboxSlide(0);
                      setActiveLightboxItem(item);
                    }}
                    className={`group flex flex-col overflow-hidden rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917] ${
                      isLeadItem ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`w-full overflow-hidden bg-[#F3EFEA] ${
                        isLeadItem ? 'aspect-16/10' : 'aspect-4/3'
                      }`}
                    >
                      <EditorialImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-medium text-[#8C6D5A]">
                          <span>{item.categoryLabel}</span>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span>{item.techniqueDetail}</span>
                        </p>
                        <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                          {item.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#57504B] sm:text-sm">
                          {item.beforeAfterNote}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1C1917]">
                        <span>Ver detalhes do resultado</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Adjacent Attributable Client Testimonials */}
            <div className="mt-14 border-t border-[#E5DDD3] pt-12">
              <div className="max-w-xl">
                <h3 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl text-balance">
                  Quem fez aprova!
                </h3>
                <p className="mt-2 text-sm font-medium tracking-wide text-[#8C6D5A] sm:text-base">
                  Experiência das clientes
                </p>
              </div>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {TESTIMONIALS.map((testimonial) => (
                  <blockquote
                    key={testimonial.id}
                    className="flex flex-col justify-between rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] p-6"
                  >
                    <p className="text-sm leading-relaxed text-[#1C1917]">
                      “{testimonial.quote}”
                    </p>
                    <footer className="mt-5 border-t border-[#E5DDD3] pt-4 text-xs text-[#57504B]">
                      <p className="font-semibold text-[#1C1917]">{testimonial.clientName}</p>
                      <p className="mt-0.5">
                        <span>{testimonial.service}</span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{testimonial.neighborhood}</span>
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Seção de Escassez / Chamada Final */}
        <section id="agendamento" className="bg-[#1C1917] py-16 text-[#FAF8F5] sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#D6C3B3]">
                  <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Agenda Mensal Limitada · Centro, Araras-SP</span>
                </p>

                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-wide text-[#FAF8F5] sm:text-5xl text-balance">
                  Reserve o seu momento de cuidado antes que a agenda feche.
                </h2>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D6CEC7]">
                  As vagas para a agenda mensal são limitadas para garantir um atendimento
                  exclusivo e impecável. Garanta seu horário antes que esgotem.
                </p>
              </div>

              {/* Interactive WhatsApp Scheduling Composer */}
              <div className="rounded-xl border border-[#38332F] bg-[#26221F] p-6 sm:p-7 lg:col-span-5">
                <p className="text-sm font-semibold tracking-wide text-[#FAF8F5]">
                  Personalize sua mensagem de agendamento
                </p>

                <div className="mt-4">
                  <span className="block text-xs font-medium text-[#D6CEC7]">
                    Serviço desejado
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SERVICES.map((srv) => {
                      const active = bookingService === srv.title;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => setBookingService(srv.title)}
                          className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5] ${
                            active
                              ? 'bg-[#FAF8F5] text-[#1C1917]'
                              : 'border border-[#443E39] bg-[#1C1917] text-[#D6CEC7] hover:border-[#8C6D5A]'
                          }`}
                        >
                          {srv.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <span className="block text-xs font-medium text-[#D6CEC7]">
                    Preferência de turno
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {BOOKING_PERIODS.map((period) => {
                      const active = bookingPeriod === period;
                      return (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setBookingPeriod(period)}
                          className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5] ${
                            active
                              ? 'bg-[#FAF8F5] text-[#1C1917]'
                              : 'border border-[#443E39] bg-[#1C1917] text-[#D6CEC7] hover:border-[#8C6D5A]'
                          }`}
                        >
                          {period}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <a
                  href={finalCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-lg bg-[#16A34A] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors duration-150 hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span className="whitespace-nowrap">Quero Agendar Meu Horário Agora</span>
                </a>

                <p className="mt-3 text-center text-xs text-[#A89F96]">
                  Atendimento direto com Michelly Felix pelo WhatsApp (19) 97117-2391
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Rodapé */}
      <footer className="border-t border-[#E5DDD3] bg-[#FAF8F5] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold text-[#1C1917]">
                Michelly Felix Beauty
              </p>
              <p className="mt-2 text-sm text-[#57504B]">
                Beleza com propósito e delicadeza.
              </p>
              <div className="mt-4 space-y-2 text-sm text-[#57504B]">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#8C6D5A]" aria-hidden="true" />
                  <span>Centro, Araras - SP</span>
                </p>
                <p className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 shrink-0 text-[#8C6D5A]" aria-hidden="true" />
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#1C1917]"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </p>
              </div>
            </div>

            <div className="md:col-span-7 md:text-right">
              <p className="font-serif text-lg italic leading-relaxed text-[#1C1917] sm:text-xl">
                “Consagre ao Senhor tudo o que você faz, e os seus planos serão bem sucedidos.”
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-[#8C6D5A]">
                Provérbios 16:3
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E5DDD3] pt-6 text-xs text-[#57504B] sm:flex-row sm:items-center">
            <p>© 2026 Michelly Felix Beauty. Todos os direitos reservados.</p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#15803D] transition-colors hover:text-[#166534]"
            >
              WhatsApp: (19) 97117-2391
            </a>
          </div>
        </div>
      </footer>

      <ResultsLightboxModal
        item={activeLightboxItem}
        initialSlideIndex={activeLightboxSlide}
        onClose={() => setActiveLightboxItem(null)}
      />
    </div>
  );
}
