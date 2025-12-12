"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Phone, Mail, MapPin, Clock, Instagram, Send } from "lucide-react"
import Link from "next/link"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Olá! Meu nome é ${formData.name}. ${formData.message}`
    const whatsappUrl = `https://wa.me/5515998393635?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contato" className="py-16 md:py-24 bg-gradient-to-b from-pink-50/30 to-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-3">CONTATO</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">Vamos conversar?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Entre em contato para agendar sua sessão ou tirar dúvidas sobre os programas. Estou à disposição para
            ajudá-lo em sua jornada.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="lg:col-span-3">
            <CardContent className="p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6">Envie sua mensagem</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Seu nome *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Digite seu nome completo"
                    className="rounded-lg"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Seu e-mail *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="seu@email.com"
                      className="rounded-lg"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Seu telefone
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(15) 99839-3635"
                      className="rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Sua mensagem *
                  </label>
                  <Textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Conte-me um pouco sobre o que você precisa..."
                    rows={5}
                    className="rounded-lg resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-white rounded-full"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enviar via WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* WhatsApp Card */}
            <Card className="bg-gradient-to-br from-primary to-primary/90 text-white">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">Prefere contato direto?</h3>
                <p className="text-white/90 text-sm mb-6">
                  Clique no botão abaixo para iniciar uma conversa no WhatsApp de forma rápida e prática.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full border-0"
                >
                  <Link href="https://wa.me/5515998393635" target="_blank">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Conversar no WhatsApp
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Contact Details */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-muted-foreground mb-1">WhatsApp</p>
                    <Link
                      href="https://wa.me/5515998393635"
                      className="text-foreground hover:text-primary transition-colors"
                      target="_blank"
                    >
                      +55 15 99839-3635
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-muted-foreground mb-1">E-mail</p>
                    <Link
                      href="mailto:caeliasead@gmail.com"
                      className="text-foreground hover:text-primary transition-colors break-all"
                    >
                      caeliasead@gmail.com
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-muted-foreground mb-1">Localização</p>
                    <p className="text-foreground">Tatuí, São Paulo - Brasil</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-muted-foreground mb-1">Atendimento</p>
                    <p className="text-foreground">Somente com hora marcada</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-3">Siga nas redes:</p>
                  <Button asChild variant="outline" size="sm" className="w-full rounded-full bg-transparent">
                    <Link href="https://www.instagram.com/carolinaeliasterapeuta" target="_blank">
                      <Instagram className="w-4 h-4 mr-2" />
                      @carolinaeliasterapeuta
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 max-w-6xl mx-auto">
          <Card>
            <CardContent className="p-0 overflow-hidden rounded-lg">
              <div className="aspect-video w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58924.89328924289!2d-47.98891647832031!3d-23.35435269999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c5d8f8e0e8f8f9%3A0x8e8e8e8e8e8e8e8e!2sTatu%C3%AD%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Tatuí, São Paulo"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
