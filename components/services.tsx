import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Fence as Peace, Sparkles, RefreshCw, Users, Baby, Briefcase, ArrowRight } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Peace,
      title: "Psicoterapia Individual",
      description:
        "Atendimento personalizado para adultos que buscam autoconhecimento, equilíbrio emocional e superação de desafios pessoais.",
      tags: ["Ansiedade e Estresse", "Relacionamentos", "Autoestima", "Desenvolvimento Pessoal"],
      featured: false,
    },
    {
      icon: Sparkles,
      title: "Programa Essência",
      description:
        "Um programa terapêutico estruturado para quem busca uma transformação profunda e duradoura em sua vida emocional.",
      tags: ["Metodologia Exclusiva", "Acompanhamento Intensivo", "Resultados Consistentes"],
      featured: true,
      price: "R$ 530,00",
    },
    {
      icon: RefreshCw,
      title: "TRG - Terapia de Reprocessamento Generativo",
      description:
        "Técnica avançada para reprocessar traumas e experiências negativas, promovendo cura emocional e novos padrões de comportamento.",
      tags: ["Reprocessamento de Traumas", "Liberação Emocional", "Ressignificação"],
      price: "R$ 150,00",
    },
    {
      icon: Users,
      title: "Teen Coaching",
      description:
        "Programa de 12 sessões, onde o(a) adolescente é incentivado(a) a enfrentar os desafios dessa fase, desenvolver escolhas profissionais, autoconhecimento e gestão emocional.",
      tags: ["12 Sessões", "Orientação Vocacional", "Autoconhecimento", "Gestão de Emoções"],
      price: "R$ 1.700,00",
    },
    {
      icon: Baby,
      title: "Kids Coaching",
      description:
        "São 10 sessões de muito direcionamento para as crianças, desenvolvendo habilidades sociais e emocionais de forma lúdica e acolhedora.",
      tags: ["10 Sessões", "Habilidades Sociais", "Inteligência Emocional", "Abordagem Lúdica"],
      price: "R$ 1.500,00",
    },
    {
      icon: Briefcase,
      title: "V2Models",
      description:
        "Invista em sua saúde emocional com programas personalizados que se adaptam às suas necessidades e objetivos específicos.",
      tags: ["Programas Personalizados", "Flexibilidade", "Foco em Resultados"],
      featured: false,
    },
  ]

  return (
    <section id="servicos" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-3">SERVIÇOS & PROGRAMAS</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Cuidado especializado para cada fase da vida
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Oferecemos atendimentos presenciais em Tatuí, São Paulo, e também online, garantindo acessibilidade e
            conforto para você e sua família.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-300 ${
                  service.featured
                    ? "bg-gradient-to-br from-primary to-primary/90 text-white md:col-span-2 lg:col-span-1"
                    : "bg-white"
                }`}
              >
                <CardContent className="p-6 space-y-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      service.featured ? "bg-white/20" : "bg-pink-100"
                    }`}
                  >
                    <Icon className={`w-7 h-7 ${service.featured ? "text-white" : "text-primary"}`} />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`font-semibold text-xl ${service.featured ? "text-white" : "text-foreground"}`}>
                        {service.title}
                      </h3>
                      {service.featured && (
                        <Badge variant="secondary" className="bg-white text-primary">
                          Destaque
                        </Badge>
                      )}
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        service.featured ? "text-white/90" : "text-muted-foreground"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag, tagIndex) => (
                      <Badge
                        key={tagIndex}
                        variant="outline"
                        className={service.featured ? "border-white/30 text-white" : "border-pink-200 text-primary"}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {service.price && (
                    <div className="pt-2 border-t border-white/20">
                      <p className={`text-2xl font-bold ${service.featured ? "text-white" : "text-primary"}`}>
                        {service.price}
                      </p>
                    </div>
                  )}

                  <Button
                    asChild
                    variant={service.featured ? "secondary" : "outline"}
                    className={`w-full rounded-full ${
                      service.featured
                        ? "bg-white text-primary hover:bg-white/90"
                        : "border-2 border-primary text-primary hover:bg-primary hover:text-white"
                    }`}
                  >
                    <Link href="#contato">
                      Saber mais <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
            <Link href="#contato">Agende uma Consulta</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
