import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sparkles, Users, Clock } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-pink-50/30 to-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 rounded-full text-sm text-primary font-medium">
              <Sparkles className="w-4 h-4" />
              Psicoterapeuta • Mentora • Coach
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                Reescreva sua história. <span className="text-primary">Desperte seu potencial.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                Psicoterapia, Mentoria de Mulheres e Teen & Kids Coaching. Transforme sua vida emocional com
                acompanhamento especializado e acolhedor.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 text-base"
              >
                <Link href="#contato">Agende sua Sessão</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-8 text-base border-2 border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
              >
                <Link href="#servicos">Conheça os Programas</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <p className="text-2xl md:text-3xl font-bold text-primary">+500</p>
                </div>
                <p className="text-sm text-muted-foreground">Vidas transformadas</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <p className="text-2xl md:text-3xl font-bold text-primary">+10</p>
                </div>
                <p className="text-sm text-muted-foreground">Anos de experiência</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <p className="text-2xl md:text-3xl font-bold text-primary">100%</p>
                </div>
                <p className="text-sm text-muted-foreground">Online ou presencial</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative circles */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200/40 to-pink-300/40 rounded-full blur-3xl" />
              <div className="absolute inset-0 border-4 border-pink-200 rounded-full" />

              <div className="relative w-full h-full rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <Image src="/carolina-elias-profile.png" alt="Carolina Elias" fill className="object-cover" priority />
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-100">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">+10 anos</p>
                  <p className="text-sm text-muted-foreground mt-1">de experiência</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
