import Link from "next/link"
import Image from "next/image"
import { Instagram, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#contato", label: "Contato" },
  ]

  return (
    <footer className="bg-gradient-to-br from-primary to-primary/90 text-white">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-full p-2">
                <Image
                  src="/images/logoofctransparente.png"
                  alt="Carolina Elias Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-serif font-bold text-lg">Carolina Elias</p>
                <p className="text-white/80 text-sm">Psicoterapeuta • Mentora • Coach</p>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Desenvolvimento humano através de psicoterapia, mentoria e coaching especializado.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navegação</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <Link href="https://wa.me/5515998393635" className="hover:text-white transition-colors" target="_blank">
                  +55 15 99839-3635
                </Link>
              </li>
              <li>
                <Link href="mailto:caeliasead@gmail.com" className="hover:text-white transition-colors break-all">
                  caeliasead@gmail.com
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="https://www.instagram.com/carolinaeliasterapeuta"
                  target="_blank"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  @carolinaeliasterapeuta
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/80">
            <p>© {currentYear} Carolina Elias. Todos os direitos reservados.</p>
            <p className="flex items-center gap-2">
              Feito com <Heart className="w-4 h-4 fill-current" /> para cuidar de você
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
