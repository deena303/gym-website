/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { ChapterProgress } from './components/ChapterProgress';
import { HeroChapter } from './components/HeroChapter';
import { PhilosophyChapter } from './components/PhilosophyChapter';
import { ArsenalChapter } from './components/ArsenalChapter';
import { ProofChapter } from './components/ProofChapter';
import { MembershipChapter } from './components/MembershipChapter';
import { DestinationChapter } from './components/DestinationChapter';
import { TrialModal } from './components/TrialModal';
import { MobileActionBar } from './components/MobileActionBar';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetGoal, setPresetGoal] = useState<string>('Muscle Gain');
  const [presetPlan, setPresetPlan] = useState<string>('');

  const handleOpenTrial = (goal?: string, plan?: string) => {
    setPresetGoal(goal || 'Muscle Gain');
    setPresetPlan(plan || '');
    setModalOpen(true);
  };

  const handleSelectPlan = (planName: string) => {
    setPresetGoal('Muscle Gain');
    setPresetPlan(planName);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain-overlay min-h-screen overflow-x-clip bg-[#0E0E10] text-[#E8E3D8]">
        <Navbar onOpenTrial={handleOpenTrial} />
        <ChapterProgress />

        <main>
          <HeroChapter onOpenTrial={handleOpenTrial} />
          <PhilosophyChapter />
          <ArsenalChapter onOpenTrial={handleOpenTrial} />
          <ProofChapter />
          <MembershipChapter onSelectPlan={handleSelectPlan} />
        </main>

        <DestinationChapter />

        <MobileActionBar onOpenTrial={() => handleOpenTrial()} />

        <TrialModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          initialGoal={presetGoal}
          initialPlan={presetPlan}
        />
      </div>
    </MotionConfig>
  );
}
