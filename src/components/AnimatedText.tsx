import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');

  // Flatten all characters with word boundaries
  const allChars: { char: string; isSpace: boolean }[] = [];
  words.forEach((word, wordIdx) => {
    for (const char of word) {
      allChars.push({ char, isSpace: false });
    }
    if (wordIdx < words.length - 1) {
      allChars.push({ char: ' ', isSpace: true });
    }
  });

  const totalChars = allChars.length;

  return (
    <p ref={paragraphRef} className={`relative ${className || ''}`} style={style}>
      {allChars.map((item, i) => (
        <AnimatedChar
          key={i}
          char={item.char}
          isSpace={item.isSpace}
          index={i}
          total={totalChars}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </p>
  );
}

function AnimatedChar({
  char,
  isSpace,
  index,
  total,
  scrollYProgress,
}: {
  char: string;
  isSpace: boolean;
  index: number;
  total: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

  if (isSpace) {
    return <span>&nbsp;</span>;
  }

  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}
