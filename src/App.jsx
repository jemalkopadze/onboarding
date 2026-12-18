import { useState } from 'react'
import SplashScreen from './components/SplashScreen/SplashScreen'
import TrackingSettings from './components/TrackingSettings/TrackingSettings'
import WelcomeScreen from './components/WelcomeScreen/WelcomeScreen'

import PreferenceStep from './components/PreferenceStep/PreferenceStep'
import PersonalisedContentScreen from './components/PersonalisedContentScreen/PersonalisedContentScreen'

import ShoppingPreferencesScreen from './components/ShoppingPreferencesScreen/ShoppingPreferencesScreen'

import ClosingMessageScreen from './components/ClosingMessageScreen/ClosingMessageScreen'

import AdiClubExperience from './components/AdiClubExperience/AdiClubExperience'

export default function App() {
  const [{ step }, setFlow] = useState({ step: 'splash', preferences: [] })
  const setStep = step => setFlow(flow => ({ ...flow, step }))
  const showWelcome = () => setStep('entering-welcome')

  if (step === 'splash') {
    return <SplashScreen onComplete={() => setStep('tracking')} />
  }

  if (step === 'updates') {
    return (
      <PreferenceStep step={1} title="GET IMPORTANT UPDATES" action="ENABLE NOTIFICATIONS"
        onComplete={() => setStep('personalised')}>
        Be the very first to know. Enable notifications to stay updated on deals, drops and deliveries.
      </PreferenceStep>
    )
  }

  if (step === 'personalised') {
    return <PersonalisedContentScreen onComplete={() => setStep('shopping')} />
  }

  if (step === 'shopping') {
    return <ShoppingPreferencesScreen onComplete={preferences => setFlow({ step: 'closing', preferences })} />
  }

  if (step === 'closing') return <ClosingMessageScreen onComplete={() => setStep('adiclub')} />
  if (step === 'adiclub') return <AdiClubExperience />

  return (
    <>
      {step !== 'welcome' && (
        <div inert={step !== 'tracking'}>
          <TrackingSettings onContinue={showWelcome} onEssentialsOnly={showWelcome} />
        </div>
      )}
      {step !== 'tracking' && (
        <WelcomeScreen
          onBlack={() => setStep('welcome')}
          onComplete={() => setStep('updates')}
        />
      )}
    </>
  )
}





