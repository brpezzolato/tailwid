import Hero07 from '@/components/hero47';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export default function shadcn() {
  return (
    <>
      <div className="px-40">
        <Hero07></Hero07>
      </div>
      <Button className={'p-4'} variant={'destructive'}>
        Palmeiras
      </Button>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Abrir Dialogo</Button>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>Maior campeão do Brasil</DialogTitle>
            <DialogDescription>Maior campeão do Brasil</DialogDescription>
          </DialogHeader>

          <p>
            Palmeiras Palmeiras Palmeiras Palmeiras Palmeiras Palmeiras
            Palmeiras
          </p>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant={'destructive'}>Fechar</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
