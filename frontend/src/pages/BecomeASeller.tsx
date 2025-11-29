import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Categories } from '@/components/sections/Categories';
import { DualEarning } from '@/components/sections/DualEarning';
import { Benefits } from '@/components/sections/Benefits';
import { Fees } from '@/components/sections/Fees';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { JobAlerts } from '@/components/sections/JobAlerts';
import { Tools } from '@/components/sections/Tools';
import { SuccessSnapshots } from '@/components/sections/SuccessSnapshots';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';

export function BecomeASeller() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Categories />
        <DualEarning />
        <Benefits />
        <Fees />
        <HowItWorks />
        <JobAlerts />
        <Tools />
        <SuccessSnapshots />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
