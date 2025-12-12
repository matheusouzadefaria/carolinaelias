import Image from "next/image"
import { Heart, Sparkles, Users, GraduationCap } from "lucide-react"

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Fé & Propósito",
      description: "Atendimento guiado por valores cristãos",
    },
    {
      icon: Sparkles,
      title: "Transformação",
      description: "Reescreva sua história e potencial",
    },
    {
      icon: Users,
      title: "Mentoria",
      description: "Acompanhamento personalizado para mulheres",
    },
    {
      icon: GraduationCap,
      title: "Especialização",
      description: "Teen & Kids Coach certificada",
    },
  ]

  return (
    <section id="sobre" className="py-16 md:py-24 bg-gradient-to-b from-background to-pink-50/20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-3">SOBRE MIM</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            Reescreva sua história e desperte seu potencial
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200/30 to-pink-300/30 rounded-3xl -rotate-3" />

              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <Image
                  src="/carolina-elias-profile.png"
                  alt="Carolina Elias - Psicoterapeuta"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Experience Badge */}
              <div className="absolute -top-6 -right-6 bg-primary text-white rounded-2xl shadow-xl p-6">
                <div className="text-center">
                  <p className="text-3xl font-bold">+10 anos</p>
                  <p className="text-sm mt-1 opacity-90">de experiência</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-secondary">Sou Carolina Elias</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Psicoterapeuta, Mentora de Mulheres e Teen & Kids Coach. Meu trabalho é guiado pela fé e pelo
                compromisso de ajudar você a transformar sua vida emocional.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Com formação em Psicoterapia, Terapia de Reprocessamento Generativo (TRG) e Coaching, ofereço um espaço
                seguro para que você possa se conhecer melhor, superar desafios e alcançar o equilíbrio emocional que
                deseja.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Atendo presencialmente em <strong>Tatuí, São Paulo</strong>, e também online, acompanhando você onde
                estiver em sua jornada de transformação.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-6 pt-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-shadow"
                  >
                    <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">{value.title}</h4>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
