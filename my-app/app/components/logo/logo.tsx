"use client";

import { useRef, useState } from "react";
import { Box, Image } from "@chakra-ui/react";

const CLICK_WINDOW_MS = 500;

const Logo = () => {
  const [easterEgg, setEasterEgg] = useState(false);
  const clickCount = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    clickCount.current += 1;

    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, CLICK_WINDOW_MS);

    if (clickCount.current >= 3) {
      clickCount.current = 0;
      if (resetTimer.current) clearTimeout(resetTimer.current);
      setEasterEgg((prev) => !prev);
    }
  };

  return (
    <Box onClick={handleClick} cursor="pointer">
      <Image
        src={easterEgg ? "/easter-egg.png" : "/logo.png"}
        alt="Logo"
        boxSize="7em"
        objectFit="cover"
        borderRadius="full"
        fit="cover"
      />
    </Box>
  );
};

export default Logo;
