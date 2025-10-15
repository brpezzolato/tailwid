import { Logo, LogoImage, LogoText } from '@/components/logo';

const Footer2 = ({
  logo = {
    src: '/logo.png',
    alt: 'Zenith',
    url: '#',
  },

  menuItems = [
    {
      title: 'Produto',
      links: [
        { text: 'Visão Geral', url: '#' },
        { text: 'Preços', url: '#' },
        { text: 'Recursos', url: '#' },
        { text: 'Funcionalidades', url: '#' },
        { text: 'Integrações', url: '#' },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { text: 'Sobre', url: '#' },
        { text: 'Equipe', url: '#' },
        { text: 'Blog', url: '#' },
        { text: 'Carreiras', url: '#' },
        { text: 'Contato', url: '#' },
        { text: 'Privacidade', url: '#' },
      ],
    },
    {
      title: 'Recursos',
      links: [
        { text: 'Ajuda', url: '#' },
        { text: 'Vendas', url: '#' },
        { text: 'Anunciar', url: '#' },
      ],
    },
    {
      title: 'Social',
      links: [
        { text: 'Twitter', url: '#' },
        { text: 'Instagram', url: '#' },
        { text: 'LinkedIn', url: '#' },
      ],
    },
  ],

  copyright = '© 2025 Zenith. Todos os direitos reservados.',

  bottomLinks = [
    { text: 'Termos e Condições', url: '#' },
    { text: 'Política de Privacidade', url: '#' },
  ],
}) => {
  return (
    <section className="py-10 px-10 flex flex-col items-center justify-between">
      <div className="container">
        <footer>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-6">
            <div className="col-span-2 mb-8 hidden lg:flex lg:mb-0">
              <div className="flex items-center gap-2 lg:justify-center">
                <Logo url={logo.url}>
                  <LogoImage
                    src={logo.src}
                    alt={logo.alt}
                    title={logo.title}
                    className="h-50"
                  />
                  <LogoText className="text-xl">{logo.title}</LogoText>
                </Logo>
              </div>
            </div>
            {menuItems.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="text-muted-foreground space-y-4">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="hover:text-primary font-medium"
                    >
                      <a href={link.url}>{link.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-muted-foreground mt-24 flex flex-col justify-between gap-4 border-t pt-8 text-sm font-medium md:flex-row md:items-center">
            <p>{copyright}</p>
            <ul className="flex gap-4">
              {bottomLinks.map((link, linkIdx) => (
                <li key={linkIdx} className="hover:text-primary underline">
                  <a href={link.url}>{link.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Footer2;