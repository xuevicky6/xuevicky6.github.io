'use client';
// "use client" is needed because this component reacts to scrolling,
// which only happens in the browser.

import { motion, useReducedMotion } from 'motion/react';

// FadeIn wraps anything and makes it fade in + rise 16px when it
// scrolls into view. Usage:
//   <FadeIn>...content...</FadeIn>
//   <FadeIn delay={0.1}>...content...</FadeIn>   (delay is in seconds)
export default function FadeIn({ children, delay = 0, className }) {
  // true if the visitor asked their device for less motion
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}        // start: invisible, 16px lower
      whileInView={{ opacity: 1, y: 0 }}     // end: visible, in place
      viewport={{ once: true, margin: '-60px' }} // play once, just after entering view
      transition={{
        // For people who prefer reduced motion the duration is 0, so the
        // content just appears with no animation. (We keep the same element
        // either way so the page always renders the same on first load.)
        duration: reduceMotion ? 0 : 0.8,     // slow: 800ms
        ease: [0.22, 1, 0.36, 1],             // the style guide's easing
        delay: reduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
