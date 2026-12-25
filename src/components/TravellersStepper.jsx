import React from 'react';
import { MAX_TRAVELLERS, count } from '../utils/costs';
import Stepper from './Stepper';

export default function TravellersStepper({ value, onChange }) {
  return (
    <Stepper
      label="Travellers"
      groupLabel="Number of travellers"
      value={value}
      min={1}
      max={MAX_TRAVELLERS}
      text={count(value, 'person', 'people')}
      less="One traveller fewer"
      more="One traveller more"
      onChange={onChange}
    />
  );
}
