'use client';

import { CircleCheck } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';

const Pricing2 = ({
  heading = 'Planos Zenith',
  description = 'Escolha o plano ideal para sua equipe ou uso pessoal e aumente sua produtividade com as soluções Zenith.',

  plans = [
    {
      id: 'plus',
      name: 'Básico',
      description: 'Para uso pessoal',
      monthlyPrice: 'R$49',
      yearlyPrice: 'R$499',
      features: [
        { text: 'Até 5 membros na equipe' },
        { text: 'Acesso à biblioteca básica de componentes' },
        { text: 'Suporte comunitário' },
        { text: '1GB de armazenamento' },
      ],
      button: {
        text: 'Assinar Plano',
        url: 'https://www.zenith.com.br',
      },
    },
    {
      id: 'pro',
      name: 'Profissional',
      description: 'Para equipes e profissionais',
      monthlyPrice: 'R$149',
      yearlyPrice: 'R$1.499',
      features: [
        { text: 'Membros ilimitados na equipe' },
        { text: 'Componentes avançados' },
        { text: 'Suporte prioritário' },
        { text: 'Armazenamento ilimitado' },
      ],
      button: {
        text: 'Assinar Plano',
        url: 'https://www.zenith.com.br',
      },
    },
  ],
}) => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-32">
      <div className="container">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
          <h2 className="text-4xl font-semibold text-pretty lg:text-6xl">
            {heading}
          </h2>
          <p className="text-muted-foreground lg:text-xl">{description}</p>
          <div className="flex items-center gap-3 text-lg">
            Mensal
            <Switch
              checked={isYearly}
              onCheckedChange={() => setIsYearly(!isYearly)}
            />
            Anual
          </div>
          <div className="flex flex-col items-stretch gap-6 md:flex-row">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className="flex w-80 flex-col justify-between text-left"
              >
                <CardHeader>
                  <CardTitle>
                    <p>{plan.name}</p>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                  <div className="flex items-end">
                    <span className="text-4xl font-semibold">
                      {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-2xl font-semibold text-muted-foreground">
                      {isYearly ? '/ano' : '/mês'}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <Separator className="mb-6" />
                  {plan.id === 'pro' && (
                    <p className="mb-3 font-semibold">
                      Tudo do plano Básico, e:
                    </p>
                  )}
                  <ul className="space-y-4">
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm"
                      >
                        <CircleCheck className="size-4" />
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="mt-auto">
                  <Button asChild className="w-full">
                    <a href={plan.button.url} target="_blank">
                      {plan.button.text}
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing2;