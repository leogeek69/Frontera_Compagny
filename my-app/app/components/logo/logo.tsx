"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Image } from "@chakra-ui/react";

const CLICK_WINDOW_MS = 500;

const Logo = () => {
  const router = useRouter();
  const [easterEgg, setEasterEgg] = useState(false);
  const clickCount = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    clickCount.current += 1;

    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      if (clickCount.current >= 3) {
        setEasterEgg((prev) => !prev);
      } else if (clickCount.current === 1) {
        router.push("/");
      }
      clickCount.current = 0;
    }, CLICK_WINDOW_MS);
  };

  return (
    <Box onClick={handleClick} cursor="pointer">
      <Image
        src={easterEgg ? "/veroniquo.png" : "/logo.png"}
        alt="Logo"
        boxSize={{ base: "3.5em", md: "7em" }}
        objectFit="cover"
        borderRadius="full"
        fit="cover"
      />
    </Box>
  );
};

export default Logo;
