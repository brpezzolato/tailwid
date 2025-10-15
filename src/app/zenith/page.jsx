import Hero1 from '@/components/hero1';
import Pricing2 from '@/components/pricing2';
import About3 from '@/components/about3';

export default function zenith() {
  return (
    <div className="flex flex-col items-center justify-between px-15">
      <Hero1 />

      <About3 />

      <Pricing2 />
    </div>
  );
}
