import HeroSection from '../components/home/HeroSection';
import HowItWorksQuick from '../components/home/HowItWorksQuick';
import ProofStrip from '../components/home/ProofStrip';
import WorkflowStepper from '../components/home/WorkflowStepper';
import PersonaPathways from '../components/home/PersonaPathways';
import ValueProposition from '../components/home/ValueProposition';
import LaunchEvidenceStack from '../components/home/LaunchEvidenceStack';
import HowItWorks from '../components/home/HowItWorks';
import ImplementationPath from '../components/home/ImplementationPath';
import ComplianceControls from '../components/home/ComplianceControls';
import CTAComparison from '../components/home/CTAComparison';
import DesignPartnerSection from '../components/home/DesignPartnerSection';
import TrustSecurity from '../components/home/TrustSecurity';
import CTABar from '../components/home/CTABar';

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <HowItWorksQuick />
      <ProofStrip />
      <WorkflowStepper />
      <PersonaPathways />
      <ValueProposition />
      <LaunchEvidenceStack />
      <HowItWorks />
      <ImplementationPath />
      <ComplianceControls />
      <CTAComparison />
      <DesignPartnerSection />
      <TrustSecurity />
      <CTABar />
    </main>
  );
}
