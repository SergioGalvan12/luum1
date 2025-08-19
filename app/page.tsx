import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header minimalista premium */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-2xl border-b border-primary/5">
        <div className="container mx-auto px-8">
          <div className="flex items-center justify-between py-8">
            <Image
              src="/lum-logo.png"
              alt="Lüm Wellness Studio"
              width={120}
              height={60}
              className="h-12 w-auto"
            />

            <nav className="hidden lg:flex items-center space-x-20">
              {["FILOSOFÍA", "MÉTODO", "EXPERIENCIAS", "CONTACTO"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="font-copperplate text-[9px] text-foreground/50 hover:text-primary transition-all duration-700 tracking-[0.4em] relative group"
                  >
                    {item}
                    <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-700"></span>
                  </a>
                )
              )}
            </nav>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-copperplate text-[9px] tracking-[0.3em] px-12 py-4 rounded-none border-0">
              RESERVAR
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section Premium */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Fondo sofisticado */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/10"></div>
          <div className="absolute top-0 right-0 w-[1200px] h-[1200px] bg-primary/2 rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-secondary/3 rounded-full blur-[80px] transform -translate-x-1/4 translate-y-1/4"></div>
        </div>

        <div className="container mx-auto px-8 relative z-10 pt-32">
          <div className="grid lg:grid-cols-12 gap-0 items-center min-h-[85vh]">
            {/* Contenido Principal - Layout Asimétrico Premium */}
            <div className="lg:col-span-8 space-y-24">
              {/* Badge Exclusivo */}
              <div className="inline-flex items-center space-x-6 bg-primary/3 backdrop-blur-xl rounded-full px-10 py-5 border border-primary/8">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="font-copperplate text-[8px] text-primary tracking-[0.5em]">
                  WELLNESS REDEFINED
                </span>
                <div className="w-8 h-[1px] bg-primary/30"></div>
                <span className="font-copperplate text-[8px] text-foreground/60 tracking-[0.3em]">
                  EST. 2024
                </span>
              </div>

              {/* Título Principal - Diseño Arquitectónico */}
              <div className="relative space-y-12">
                <div className="space-y-8">
                  {/* Línea superior decorativa */}
                  <div className="flex items-center space-x-8 mb-16">
                    <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent"></div>
                    <span className="font-copperplate text-[8px] text-foreground/40 tracking-[0.6em]">
                      STUDIO
                    </span>
                  </div>

                  <h1 className="font-copperplate text-8xl lg:text-[12rem] xl:text-[14rem] font-light text-foreground leading-[0.75] tracking-[-0.02em]">
                    <span className="block">LÜM</span>
                  </h1>

                  <div className="ml-24 space-y-6">
                    <h2 className="font-copperplate text-3xl lg:text-5xl xl:text-6xl font-light text-gradient leading-[0.9] tracking-[0.1em]">
                      WELLNESS
                    </h2>

                    {/* Elementos geométricos sofisticados */}
                    <div className="flex items-center space-x-12 mt-8">
                      <div className="w-16 h-[1px] bg-primary"></div>
                      <div className="w-3 h-3 border border-primary/40 rotate-45"></div>
                      <div className="w-24 h-[1px] bg-gradient-to-r from-primary via-secondary to-transparent"></div>
                    </div>
                  </div>
                </div>

                {/* Elementos arquitectónicos flotantes */}
                <div className="absolute -right-20 top-20 w-[1px] h-64 bg-gradient-to-b from-transparent via-primary/20 to-transparent transform rotate-12 hidden xl:block"></div>
                <div className="absolute -left-16 bottom-16 w-32 h-32 border border-secondary/20 rounded-full hidden xl:block"></div>
                <div className="absolute right-32 bottom-32 w-4 h-4 bg-accent/30 rotate-45 hidden xl:block"></div>
              </div>

              {/* Descripción Premium */}
              <div className="space-y-16 ml-8 max-w-4xl">
                <div className="grid md:grid-cols-12 gap-12 items-end">
                  <div className="md:col-span-7 space-y-8">
                    <p className="font-serif text-3xl lg:text-4xl text-foreground font-light leading-[1.3] tracking-wide">
                      Donde la precisión
                      <span className="block text-primary font-normal mt-2">
                        encuentra la gracia
                      </span>
                    </p>
                  </div>
                  <div className="md:col-span-5">
                    <div className="w-full h-[1px] bg-gradient-to-r from-primary/40 to-transparent mb-8"></div>
                    <p className="font-serif text-lg text-muted-foreground/80 leading-relaxed">
                      Una experiencia que trasciende el ejercicio tradicional
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-20 mt-20">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-8 h-[1px] bg-primary"></div>
                      <span className="font-copperplate text-[8px] text-primary tracking-[0.4em]">
                        01
                      </span>
                    </div>
                    <p className="font-serif text-xl text-muted-foreground leading-relaxed">
                      Metodología respaldada por décadas de investigación en
                      biomecánica y neurociencia del movimiento.
                    </p>
                  </div>

                  <div className="space-y-6 md:mt-16">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-8 h-[1px] bg-secondary"></div>
                      <span className="font-copperplate text-[8px] text-secondary tracking-[0.4em]">
                        02
                      </span>
                    </div>
                    <p className="font-serif text-xl text-muted-foreground leading-relaxed">
                      Instructores certificados internacionalmente con formación
                      continua en las técnicas más avanzadas.
                    </p>
                  </div>
                </div>
              </div>

              {/* Botones Premium */}
              <div className="flex flex-col sm:flex-row gap-8 ml-8 mt-20">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-copperplate text-[10px] tracking-[0.2em] px-20 py-8 rounded-none group relative overflow-hidden"
                >
                  <span className="relative z-10">INICIAR EVALUACIÓN</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </Button>

                <Button
                  size="lg"
                  variant="ghost"
                  className="text-primary hover:bg-primary/3 font-copperplate text-[10px] tracking-[0.2em] px-20 py-8 border border-primary/20 rounded-none relative group"
                >
                  <span>CONOCER METODOLOGÍA</span>
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-700"></div>
                </Button>
              </div>
            </div>

            {/* Galería Visual Premium */}
            <div className="lg:col-span-4 relative">
              <div className="relative h-[90vh] lg:h-[95vh]">
                {/* Imagen Principal Arquitectónica */}
                <div className="absolute top-0 right-0 w-80 h-[500px] lg:w-96 lg:h-[600px]">
                  <div className="relative w-full h-full overflow-hidden bg-muted shadow-2xl group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 z-10"></div>
                    <Image
                      src="/placeholder.svg?height=600&width=400"
                      alt="Estudio Lüm - Arquitectura Interior"
                      width={400}
                      height={600}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />

                    {/* Overlay informativo */}
                    <div className="absolute bottom-8 left-8 right-8 bg-background/90 backdrop-blur-xl p-6 z-20">
                      <p className="font-copperplate text-[8px] text-primary tracking-[0.3em] mb-2">
                        ARQUITECTURA
                      </p>
                      <p className="font-serif text-sm text-muted-foreground">
                        Diseño biofílico para el bienestar
                      </p>
                    </div>
                  </div>
                </div>

                {/* Imagen Secundaria Flotante */}
                <div className="absolute bottom-32 left-0 w-64 h-80 lg:w-72 lg:h-96">
                  <div className="relative w-full h-full overflow-hidden bg-muted shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-700 group">
                    <Image
                      src="/placeholder.svg?height=400&width=300"
                      alt="Maestra Certificada"
                      width={300}
                      height={400}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />

                    {/* Badge de certificación */}
                    <div className="absolute top-6 right-6 bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center">
                      <span className="font-copperplate text-[8px] tracking-wide">
                        CERT
                      </span>
                    </div>
                  </div>
                </div>

                {/* Elemento Circular Premium */}
                <div className="absolute top-40 left-8 w-32 h-32 lg:w-40 lg:h-40">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-muted shadow-lg group">
                    <Image
                      src="/placeholder.svg?height=200&width=200"
                      alt="Equipamiento Premium"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Anillo decorativo */}
                    <div className="absolute inset-0 border-2 border-primary/20 rounded-full"></div>
                    <div className="absolute inset-2 border border-secondary/30 rounded-full"></div>
                  </div>
                </div>

                {/* Elementos Geométricos Sofisticados */}
                <div className="absolute top-20 right-20 w-20 h-20 bg-primary/5 backdrop-blur-xl rounded-full animate-float"></div>
                <div
                  className="absolute bottom-20 right-12 w-12 h-12 bg-secondary/10 backdrop-blur-xl rounded-full animate-float"
                  style={{ animationDelay: "2s" }}
                ></div>
                <div
                  className="absolute top-1/2 left-4 w-6 h-6 bg-accent/15 backdrop-blur-xl rounded-full animate-float"
                  style={{ animationDelay: "4s" }}
                ></div>

                {/* Información Flotante Premium */}
                <div className="absolute bottom-8 right-8 bg-background/95 backdrop-blur-2xl rounded-2xl p-8 shadow-2xl border border-primary/10 max-w-xs">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <span className="font-copperplate text-[8px] text-primary tracking-[0.3em]">
                        DESDE 2024
                      </span>
                    </div>
                    <p className="font-serif text-sm text-muted-foreground leading-relaxed">
                      Redefiniendo los estándares del bienestar integral
                    </p>
                    <div className="flex items-center space-x-4 pt-2">
                      <div className="w-8 h-[1px] bg-primary/40"></div>
                      <span className="font-copperplate text-[7px] text-foreground/60 tracking-[0.4em]">
                        EXCELLENCE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Indicador de Scroll Sofisticado */}
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-6">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-primary/40 to-transparent"></div>
              <div className="w-10 h-10 border border-primary/20 rounded-full flex items-center justify-center animate-bounce backdrop-blur-xl bg-background/50">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
            </div>
            <div className="transform rotate-90 origin-center mt-12">
              <span className="font-copperplate text-[7px] text-muted-foreground/60 tracking-[0.5em]">
                EXPLORAR
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Resto del contenido permanece igual */}
      <section id="filosofia" className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-background to-secondary/10"></div>
        <div className="container mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div className="space-y-16 order-2 lg:order-1">
              <div className="space-y-8">
                <span className="font-copperplate-wide text-[10px] text-primary/80 tracking-[0.3em]">
                  NUESTRA FILOSOFÍA
                </span>
                <h2 className="font-copperplate text-5xl lg:text-6xl font-normal text-foreground leading-tight">
                  MÁS QUE EJERCICIO,
                  <span className="block text-gradient mt-4">
                    UNA REVOLUCIÓN
                  </span>
                </h2>
              </div>

              <div className="space-y-12">
                <div className="relative pl-12">
                  <div className="absolute left-0 top-0 w-8 h-[1px] bg-primary"></div>
                  <h3 className="font-copperplate text-lg text-foreground mb-4 tracking-wide">
                    MOVIMIENTO CONSCIENTE
                  </h3>
                  <p className="font-serif text-muted-foreground leading-relaxed text-lg">
                    Cada gesto tiene intención. Conectamos respiración con
                    movimiento para crear una experiencia que trasciende lo
                    físico y toca el alma.
                  </p>
                </div>

                <div className="relative pl-12">
                  <div className="absolute left-0 top-0 w-8 h-[1px] bg-secondary"></div>
                  <h3 className="font-copperplate text-lg text-foreground mb-4 tracking-wide">
                    ATENCIÓN PERSONALIZADA
                  </h3>
                  <p className="font-serif text-muted-foreground leading-relaxed text-lg">
                    Reconocemos la singularidad de cada cuerpo. Nuestros
                    maestros adaptan cada sesión a tu esencia única y objetivos
                    personales.
                  </p>
                </div>

                <div className="relative pl-12">
                  <div className="absolute left-0 top-0 w-8 h-[1px] bg-accent"></div>
                  <h3 className="font-copperplate text-lg text-foreground mb-4 tracking-wide">
                    BIENESTAR INTEGRAL
                  </h3>
                  <p className="font-serif text-muted-foreground leading-relaxed text-lg">
                    Creemos en la armonía entre fuerza y flexibilidad, tensión y
                    relajación. Es la sinfonía perfecta del ser.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-muted shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform duration-700">
                <Image
                  src="/placeholder.svg?height=1000&width=800"
                  alt="Maestra de pilates profesional"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="galeria"
        className="py-40 bg-primary text-primary-foreground relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/90"></div>
        <div className="container mx-auto px-8 relative z-10">
          <div className="text-center mb-24 space-y-8">
            <span className="font-copperplate-wide text-[10px] text-primary-foreground/80 tracking-[0.3em]">
              NUESTRO SANTUARIO
            </span>
            <h2 className="font-copperplate text-5xl lg:text-6xl font-normal text-primary-foreground leading-tight">
              UN ESPACIO PARA
              <span className="block mt-4">LA TRANSFORMACIÓN</span>
            </h2>
            <p className="font-serif text-xl text-primary-foreground/90 max-w-4xl mx-auto leading-relaxed">
              Cada rincón de Lüm ha sido diseñado para inspirar tranquilidad y
              fomentar la conexión interior. Un refugio donde el alma encuentra
              su hogar.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            <div className="col-span-2 row-span-2">
              <div className="aspect-square rounded-3xl overflow-hidden bg-primary-foreground/10 shadow-2xl group">
                <Image
                  src="/placeholder.svg?height=800&width=800"
                  alt="Sala principal de pilates"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
              </div>
            </div>

            <div className="aspect-square rounded-3xl overflow-hidden bg-primary-foreground/10 shadow-2xl group">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="Equipamiento profesional"
                width={400}
                height={400}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>

            <div className="aspect-square rounded-3xl overflow-hidden bg-primary-foreground/10 shadow-2xl group">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="Espacio de meditación"
                width={400}
                height={400}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>

            <div className="aspect-square rounded-3xl overflow-hidden bg-primary-foreground/10 shadow-2xl group">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="Área de recepción"
                width={400}
                height={400}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>

            <div className="aspect-square rounded-3xl overflow-hidden bg-primary-foreground/10 shadow-2xl group">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="Vestuarios premium"
                width={400}
                height={400}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-16">
            {[
              {
                title: "EQUIPAMIENTO PREMIUM",
                description:
                  "Reformers Balanced Body y accesorios de la más alta calidad internacional para una experiencia sin igual.",
              },
              {
                title: "AMBIENTE SERENO",
                description:
                  "Luz natural, aromaterapia y elementos orgánicos que crean el santuario perfecto para la práctica.",
              },
              {
                title: "ESPACIOS PRIVADOS",
                description:
                  "Salas individuales y semi-privadas para sesiones personalizadas con máxima intimidad y concentración.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center space-y-6">
                <div className="w-20 h-20 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto">
                  <div className="w-3 h-3 bg-primary-foreground rounded-full"></div>
                </div>
                <h3 className="font-copperplate text-lg text-primary-foreground tracking-wide">
                  {item.title}
                </h3>
                <p className="font-serif text-primary-foreground/80 leading-relaxed text-lg">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experiencias" className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-secondary/5"></div>
        <div className="container mx-auto px-8 relative z-10">
          <div className="text-center mb-24 space-y-8">
            <span className="font-copperplate-wide text-[10px] text-primary/80 tracking-[0.3em]">
              EXPERIENCIAS ÚNICAS
            </span>
            <h2 className="font-copperplate text-5xl lg:text-6xl font-normal text-foreground leading-tight">
              DISEÑADAS PARA
              <span className="block text-gradient mt-4">TU EVOLUCIÓN</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-16">
            {[
              {
                title: "PILATES CLÁSICO",
                description:
                  "La esencia pura del método Pilates. Fundamentos sólidos, técnica impecable y resultados que honran la tradición de Joseph Pilates.",
                image: "classical pilates session with precise movements",
              },
              {
                title: "PILATES FLOW",
                description:
                  "Movimiento fluido y dinámico que combina fuerza, flexibilidad y gracia. Una danza entre el cuerpo y la respiración.",
                image: "dynamic pilates flow session with graceful movements",
              },
              {
                title: "PILATES RESTAURATIVO",
                description:
                  "Sanación profunda a través del movimiento suave. Ideal para recuperación, relajación y reconexión con tu esencia.",
                image: "restorative pilates session with gentle movements",
              },
            ].map((experience, index) => (
              <div key={index} className="group">
                <div className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-card shadow-2xl mb-12 transform hover:scale-105 transition-all duration-700 hover:shadow-3xl">
                  <Image
                    src={`/placeholder.svg?height=600&width=450&query=${experience.image}`}
                    alt={experience.title}
                    width={450}
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>
                <div className="space-y-6">
                  <h3 className="font-copperplate text-2xl text-foreground tracking-wide">
                    {experience.title}
                  </h3>
                  <p className="font-serif text-muted-foreground leading-relaxed text-lg">
                    {experience.description}
                  </p>
                  <div className="pt-6">
                    <Button
                      variant="ghost"
                      className="text-primary hover:bg-primary/5 p-0 h-auto font-copperplate text-sm tracking-wide"
                    >
                      EXPLORAR EXPERIENCIA →
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40 bg-muted/30">
        <div className="container mx-auto px-8">
          <div className="text-center mb-24 space-y-8">
            <span className="font-copperplate-wide text-[10px] text-primary/80 tracking-[0.3em]">
              TESTIMONIOS
            </span>
            <h2 className="font-copperplate text-5xl lg:text-6xl font-normal text-foreground leading-tight">
              HISTORIAS DE
              <span className="block text-gradient mt-4">TRANSFORMACIÓN</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-16">
            {[
              {
                name: "María Elena Vásquez",
                role: "Arquitecta",
                text: "Lüm no es solo un estudio, es un refugio. Después de años de estrés laboral, encontré aquí no solo fuerza física, sino una paz mental que no sabía que necesitaba.",
                image: "professional woman in her 40s with serene expression",
              },
              {
                name: "Carlos Mendoza",
                role: "Empresario",
                text: "La atención personalizada y el nivel de profesionalismo son excepcionales. Cada sesión es una inversión en mi bienestar que se refleja en todos los aspectos de mi vida.",
                image: "professional man in his 50s with confident demeanor",
              },
              {
                name: "Ana Sofía Torres",
                role: "Bailarina",
                text: "Como profesional del movimiento, puedo afirmar que la técnica y el conocimiento del equipo de Lüm están al más alto nivel internacional. Es mi segundo hogar.",
                image: "young professional dancer with graceful posture",
              },
            ].map((testimonio, index) => (
              <div key={index} className="space-y-10">
                <div className="aspect-square rounded-[2rem] overflow-hidden bg-card shadow-2xl transform hover:scale-105 transition-transform duration-700">
                  <Image
                    src={`/placeholder.svg?height=500&width=500&query=${testimonio.image}`}
                    alt={testimonio.name}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-8">
                  <p className="font-serif text-xl text-muted-foreground leading-relaxed italic">
                    {testimonio.text}
                  </p>
                  <div>
                    <p className="font-copperplate text-xl text-foreground tracking-wide">
                      {testimonio.name}
                    </p>
                    <p className="font-serif text-sm text-muted-foreground/80 tracking-wide mt-2">
                      {testimonio.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-secondary/80"></div>
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-20 w-64 h-64 bg-secondary/20 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "3s" }}
        ></div>

        <div className="container mx-auto px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-16">
            <div className="space-y-8">
              <span className="font-copperplate-wide text-[10px] text-primary-foreground/80 tracking-[0.3em]">
                COMIENZA HOY
              </span>
              <h2 className="font-copperplate text-6xl lg:text-7xl font-normal text-primary-foreground leading-tight">
                TU TRANSFORMACIÓN
                <span className="block mt-6">TE ESPERA</span>
              </h2>
              <p className="font-serif text-2xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
                Únete a una comunidad que entiende que el verdadero bienestar
                trasciende el cuerpo. Es tiempo de descubrir tu versión más
                auténtica.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-copperplate text-sm tracking-[0.15em] px-16 py-6"
              >
                RESERVAR PRIMERA SESIÓN
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-copperplate text-sm tracking-[0.15em] px-16 py-6"
              >
                AGENDAR VISITA
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer id="contacto" className="bg-sidebar py-32">
        <div className="container mx-auto px-8">
          <div className="grid lg:grid-cols-4 gap-16 mb-20">
            <div className="lg:col-span-2 space-y-10">
              <Image
                src="/lum-logo.png"
                alt="Lüm Wellness Studio"
                width={180}
                height={90}
                className="h-18 w-auto"
              />
              <p className="font-serif text-sidebar-foreground/80 leading-relaxed text-xl max-w-lg">
                Más que un estudio de pilates, somos tu compañero en el viaje
                hacia el bienestar integral. Cada día es una oportunidad para
                evolucionar.
              </p>
              <div className="flex space-x-8">
                {["IG", "FB", "WA"].map((social) => (
                  <div
                    key={social}
                    className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer"
                  >
                    <span className="text-primary font-copperplate text-sm tracking-wide">
                      {social}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="font-copperplate text-xl text-sidebar-foreground tracking-wide">
                CONTACTO
              </h3>
              <div className="space-y-6 font-serif text-sidebar-foreground/80">
                <div className="flex items-start space-x-4">
                  <span className="text-primary mt-1 text-lg">📍</span>
                  <div>
                    <p className="font-medium text-lg">Avenida Wellness 123</p>
                    <p className="text-base">Colonia Bienestar, Ciudad</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-primary text-lg">📞</span>
                  <p className="text-lg">+52 55 1234 5678</p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-primary text-lg">✉️</span>
                  <p className="text-lg">hola@lumwellness.com</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="font-copperplate text-xl text-sidebar-foreground tracking-wide">
                HORARIOS
              </h3>
              <div className="space-y-4 font-serif text-sidebar-foreground/80">
                {[
                  { day: "Lunes - Viernes", hours: "6:00 - 21:00" },
                  { day: "Sábado", hours: "7:00 - 19:00" },
                  { day: "Domingo", hours: "8:00 - 17:00" },
                ].map((schedule, index) => (
                  <div key={index} className="flex justify-between text-lg">
                    <span>{schedule.day}</span>
                    <span className="font-medium">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-sidebar-border pt-12">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              <p className="font-serif text-sidebar-foreground/60 text-base">
                © 2024 Lüm Wellness Studio. Todos los derechos reservados.
              </p>
              <div className="flex space-x-12 font-serif text-base text-sidebar-foreground/60">
                <a href="#" className="hover:text-primary transition-colors">
                  Política de Privacidad
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  Términos de Servicio
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
