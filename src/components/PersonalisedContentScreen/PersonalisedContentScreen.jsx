import PreferenceStep from '../PreferenceStep/PreferenceStep'

export default function PersonalisedContentScreen({ onComplete }) {
  return (
    <PreferenceStep step={2} title="SEE PERSONALISED CONTENT" action="CONTINUE" onComplete={onComplete}>
      Allow tracking to personalise the adidas news and offers you see on platforms like Google and Facebook.
    </PreferenceStep>
  )
}
