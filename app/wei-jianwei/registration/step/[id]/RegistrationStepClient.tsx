'use client';

import React from 'react';
import { RegistrationStep } from '@/components/RegistrationStep';

interface RegistrationStepClientProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  description: string;
}

export default function RegistrationStepClient(props: RegistrationStepClientProps) {
  return <RegistrationStep {...props} />;
}
