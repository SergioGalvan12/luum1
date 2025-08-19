import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Image
              src="/lum-logo.png"
              alt="Lüm Wellness Studio"
              width={140}
              height={70}
              className="h-14 w-auto"
            />
            <nav className="hidden lg:flex items-center space-x-12">
              <a
                href="#experiencia"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-300 tracking-wide"
              >
                EXPERIENCIA
              </a>
              <a
                href="#galeria"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-300 tracking-wide"
              >
                GALERÍA
              </a>
              <a
                href="#filosofia"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-300 tracking-wide"
              >
                FILOSOFÍA
              </a>
              <a
                href="#contacto"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-300 tracking-wide"
              >
                CONTACTO
              </a>
            </nav>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-sm font-medium tracking-wide">
              RESERVAR
            </Button>
          </div>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-background to-accent/5"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-center min-h-[80vh]">
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-8">
                <div className="inline-block">
                  <span className="text-xs font-medium text-primary/80 tracking-[0.3em] uppercase bg-primary/5 px-4 py-2 rounded-full">
                    Wellness Studio
                  </span>
                </div>
                <h1 className="font-display text-5xl lg:text-7xl xl:text-8xl font-light text-foreground leading-[0.9] tracking-tight">
                  Transforma
                  <span className="block text-primary font-medium italic">
                    tu ser
                  </span>
                  <span className="block text-2xl lg:text-3xl xl:text-4xl font-normal text-muted-foreground mt-4 tracking-normal">
                    a través del movimiento consciente
                  </span>
                </h1>
                <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl font-light">
                  En Lüm creamos experiencias que van más allá del ejercicio
                  físico. Cada sesión es un viaje hacia el equilibrio perfecto
                  entre cuerpo, mente y espíritu.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-4 text-base font-medium tracking-wide"
                >
                  COMENZAR EXPERIENCIA
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-primary hover:bg-primary/5 px-10 py-4 text-base font-medium tracking-wide border border-primary/20"
                >
                  CONOCER MÁS
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted shadow-2xl">
                  <Image
                    src="/placeholder.svg?height=600&width=480"
                    alt="Estudio Lüm"
                    width={480}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/20 rounded-full blur-xl"></div>
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/10 rounded-full blur-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="galeria" className="py-32 bg-muted/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-xs font-medium text-primary/80 tracking-[0.3em] uppercase">
              Nuestro Espacio
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-light text-foreground mt-4 mb-6">
              Un santuario para el
              <span className="block text-primary font-medium italic">
                bienestar
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
              Cada rincón de Lüm ha sido diseñado para inspirar tranquilidad y
              fomentar la conexión interior
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="lg:col-span-2 lg:row-span-2">
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-lg group">
                <Image
                  src="/placeholder.svg?height=600&width=600"
                  alt="Sala principal de pilates"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-lg group">
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="Equipamiento profesional"
                width={300}
                height={300}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-lg group">
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="Espacio de meditación"
                width={300}
                height={300}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-lg group">
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="Área de recepción"
                width={300}
                height={300}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-lg group">
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="Vestuarios premium"
                width={300}
                height={300}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
              <h3 className="font-display text-xl font-medium text-foreground mb-3">
                Equipamiento Premium
              </h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                Reformers Balanced Body y accesorios de la más alta calidad para
                una experiencia excepcional
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
              </div>
              <h3 className="font-display text-xl font-medium text-foreground mb-3">
                Ambiente Sereno
              </h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                Luz natural, aromaterapia y elementos naturales que crean el
                ambiente perfecto para la práctica
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
              </div>
              <h3 className="font-display text-xl font-medium text-foreground mb-3">
                Espacios Privados
              </h3>
              <p className="text-muted-foreground leading-relaxed font-light">
                Salas individuales y semi-privadas para sesiones personalizadas
                y mayor intimidad
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="filosofia" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div>
                <span className="text-xs font-medium text-primary/80 tracking-[0.3em] uppercase">
                  Nuestra Filosofía
                </span>
                <h2 className="font-display text-4xl lg:text-5xl font-light text-foreground mt-4 mb-8 leading-tight">
                  Más que ejercicio,
                  <span className="block text-primary font-medium italic">
                    una transformación
                  </span>
                </h2>
              </div>

              <div className="space-y-8">
                <div className="border-l-2 border-primary/20 pl-8">
                  <h3 className="font-display text-xl font-medium text-foreground mb-3">
                    Movimiento Consciente
                  </h3>
                  <p className="text-muted-foreground leading-relaxed font-light">
                    Cada movimiento tiene un propósito. Conectamos la
                    respiración con el gesto para crear una experiencia integral
                    que trasciende lo físico.
                  </p>
                </div>

                <div className="border-l-2 border-accent/30 pl-8">
                  <h3 className="font-display text-xl font-medium text-foreground mb-3">
                    Atención Personalizada
                  </h3>
                  <p className="text-muted-foreground leading-relaxed font-light">
                    Reconocemos que cada cuerpo es único. Nuestros instructores
                    adaptan cada sesión a tus necesidades específicas y
                    objetivos personales.
                  </p>
                </div>

                <div className="border-l-2 border-secondary/30 pl-8">
                  <h3 className="font-display text-xl font-medium text-foreground mb-3">
                    Bienestar Integral
                  </h3>
                  <p className="text-muted-foreground leading-relaxed font-light">
                    Creemos en el equilibrio entre fuerza y flexibilidad,
                    tensión y relajación, esfuerzo y fluidez. Es la armonía
                    perfecta.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-muted shadow-2xl">
                <Image
                  src="/placeholder.svg?height=800&width=600"
                  alt="Instructora profesional de pilates"
                  width={600}
                  height={800}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-primary/5 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="experiencia" className="py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-xs font-medium text-primary/80 tracking-[0.3em] uppercase">
              Experiencias
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-light text-foreground mt-4 mb-6">
              Diseñadas para
              <span className="block text-primary font-medium italic">
                tu evolución
              </span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-card shadow-lg mb-8 group-hover:shadow-2xl transition-all duration-500">
                <Image
                  src="/placeholder.svg?height=500&width=400"
                  alt="Pilates Clásico"
                  width={400}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-medium text-foreground">
                  Pilates Clásico
                </h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  La esencia pura del método Pilates. Fundamentos sólidos,
                  técnica impecable y resultados transformadores que honran la
                  tradición de Joseph Pilates.
                </p>
                <div className="pt-4">
                  <Button
                    variant="ghost"
                    className="text-primary hover:bg-primary/5 p-0 h-auto font-medium"
                  >
                    Explorar experiencia →
                  </Button>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-card shadow-lg mb-8 group-hover:shadow-2xl transition-all duration-500">
                <Image
                  src="/placeholder.svg?height=500&width=400"
                  alt="Pilates Flow"
                  width={400}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-medium text-foreground">
                  Pilates Flow
                </h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Movimiento fluido y dinámico que combina fuerza, flexibilidad
                  y gracia. Una danza entre el cuerpo y la respiración que eleva
                  tu práctica.
                </p>
                <div className="pt-4">
                  <Button
                    variant="ghost"
                    className="text-primary hover:bg-primary/5 p-0 h-auto font-medium"
                  >
                    Explorar experiencia →
                  </Button>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-card shadow-lg mb-8 group-hover:shadow-2xl transition-all duration-500">
                <Image
                  src="/placeholder.svg?height=500&width=400"
                  alt="Pilates Restaurativo"
                  width={400}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-medium text-foreground">
                  Pilates Restaurativo
                </h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Sanación profunda a través del movimiento suave. Ideal para
                  recuperación, relajación y reconexión con tu esencia más
                  tranquila.
                </p>
                <div className="pt-4">
                  <Button
                    variant="ghost"
                    className="text-primary hover:bg-primary/5 p-0 h-auto font-medium"
                  >
                    Explorar experiencia →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-xs font-medium text-primary/80 tracking-[0.3em] uppercase">
              Testimonios
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-light text-foreground mt-4">
              Historias de
              <span className="block text-primary font-medium italic">
                transformación
              </span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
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
              <div key={index} className="space-y-8">
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-lg">
                  <Image
                    src={`/placeholder.svg?height=400&width=400&query=${testimonio.image}`}
                    alt={testimonio.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-6">
                  <p className="text-lg text-muted-foreground leading-relaxed font-light italic">
                    "{testimonio.text}"
                  </p>
                  <div>
                    <p className="font-display text-xl font-medium text-foreground">
                      {testimonio.name}
                    </p>
                    <p className="text-sm text-muted-foreground font-light tracking-wide">
                      {testimonio.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <span className="text-xs font-medium text-primary-foreground/80 tracking-[0.3em] uppercase">
                Comienza Hoy
              </span>
              <h2 className="font-display text-4xl lg:text-6xl font-light text-primary-foreground leading-tight">
                Tu transformación
                <span className="block font-medium italic">te espera</span>
              </h2>
              <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed font-light">
                Únete a una comunidad que entiende que el verdadero bienestar va
                más allá del cuerpo. Es tiempo de descubrir tu mejor versión.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-12 py-4 text-base font-medium tracking-wide"
              >
                RESERVAR PRIMERA SESIÓN
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-12 py-4 text-base font-medium tracking-wide"
              >
                AGENDAR VISITA
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer id="contacto" className="bg-sidebar py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2 space-y-8">
              <Image
                src="/lum-logo.png"
                alt="Lüm Wellness Studio"
                width={160}
                height={80}
                className="h-16 w-auto"
              />
              <p className="text-sidebar-foreground/80 leading-relaxed font-light max-w-lg text-lg">
                Más que un estudio de pilates, somos tu compañero en el viaje
                hacia el bienestar integral. Cada día es una oportunidad para
                evolucionar.
              </p>
              <div className="flex space-x-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary text-sm font-medium">IG</span>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary text-sm font-medium">FB</span>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary text-sm font-medium">WA</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-display text-xl font-medium text-sidebar-foreground">
                Contacto
              </h3>
              <div className="space-y-4 text-sidebar-foreground/80">
                <div className="flex items-start space-x-3">
                  <span className="text-primary mt-1">📍</span>
                  <div>
                    <p className="font-medium">Avenida Wellness 123</p>
                    <p className="text-sm">Colonia Bienestar, Ciudad</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-primary">📞</span>
                  <p>+52 55 1234 5678</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-primary">✉️</span>
                  <p>hola@lumwellness.com</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-display text-xl font-medium text-sidebar-foreground">
                Horarios
              </h3>
              <div className="space-y-3 text-sidebar-foreground/80">
                <div className="flex justify-between">
                  <span>Lunes - Viernes</span>
                  <span className="font-medium">6:00 - 21:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábado</span>
                  <span className="font-medium">7:00 - 19:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo</span>
                  <span className="font-medium">8:00 - 17:00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-sidebar-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-sidebar-foreground/60 text-sm">
                © 2024 Lüm Wellness Studio. Todos los derechos reservados.
              </p>
              <div className="flex space-x-8 text-sm text-sidebar-foreground/60">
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
