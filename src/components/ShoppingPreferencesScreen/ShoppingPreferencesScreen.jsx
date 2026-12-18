import PreferenceStep from '../PreferenceStep/PreferenceStep'
import './ShoppingPreferencesScreen.css'

export default function ShoppingPreferencesScreen({ onComplete }) {
  return (
    <PreferenceStep step={3} title="LAST ONE! SET YOUR SHOPPING PREFERENCE."
      options={['Menswear', 'Womenswear', 'Kidswear']} onComplete={value => onComplete?.([value])}>
      We'll make this the default when you shop. You can change it at any time.
    </PreferenceStep>
  )
}
