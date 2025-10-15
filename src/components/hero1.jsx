import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero1 = ({
  heading = 'Bem-vindo à Zenith',
  description = 'A Zenith é especializada em soluções para organização, produtividade e administração de tarefas, oferecendo produtos e serviços que ajudam equipes e profissionais a alcançarem eficiência e controle no dia a dia.',
  buttons = {
    primary: {
      text: 'Conheça nossos serviços',
      url: 'https://www.zenith.com.br',
    },
    secondary: {
      text: 'Visite nosso GitHub',
      url: 'https://github.com/zenith',
    },
  },
  image = {
    src: '/img_hero.jpg',
  },
}) => {
  return (
    <section className="py-10 md:py-32">
      <div className="container">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="mb-6 text-pretty text-4xl font-bold lg:text-6xl">
              {heading}
            </h1>
            <p className="text-muted-foreground mb-8 max-w-xl lg:text-xl">
              {description}
            </p>
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              {buttons.primary && (
                <Button asChild className="w-full sm:w-auto">
                  <a href={buttons.primary.url}>{buttons.primary.text}</a>
                </Button>
              )}
              {buttons.secondary && (
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  <a href={buttons.secondary.url}>
                    {buttons.secondary.text}
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-96 w-full rounded-md object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero1;