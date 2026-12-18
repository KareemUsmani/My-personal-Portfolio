import ParticleBackdrop from '../../components/shared/ParticleBackdrop'

export default function HeroBackground() {
  return (
    <ParticleBackdrop
      variant="light"
      className="hero__canvas"
      areaDivisor={17000}
      minCount={34}
      maxCount={92}
    />
  )
}
