import { motion, useReducedMotion } from 'framer-motion'

// Mascotte Monique. <picture> WebP + PNG de repli, animation d'entrée discrète
// (fondu + glissement de 12 px en 300 ms) respectant prefers-reduced-motion.
export function Monique({
  pose,
  className = '',
  imgClassName = '',
  alt = 'Monique, la guide de MarchéPublic.be',
  trigger = 'inView',
}: {
  pose: string
  className?: string
  imgClassName?: string
  alt?: string
  trigger?: 'inView' | 'mount'
}) {
  const reduce = useReducedMotion()
  const motionProps = reduce
    ? {}
    : trigger === 'mount'
      ? { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, ease: 'easeOut' as const } }
      : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { duration: 0.3, ease: 'easeOut' as const } }

  return (
    <motion.div className={className} {...motionProps}>
      <picture>
        <source srcSet={`/monique/${pose}.webp`} type="image/webp" />
        <img src={`/monique/${pose}.png`} alt={alt} loading="lazy" decoding="async" className={imgClassName} />
      </picture>
    </motion.div>
  )
}
