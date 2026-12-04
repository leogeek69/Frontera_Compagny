"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { Box } from "@chakra-ui/react";

const Logo = () => {
  const router = useRouter();

  return (
    <Box onClick={() => router.push("/")} cursor="pointer" className="logo-img-wrap">
      <Image src="/logo.png" alt="Logo" width={112} height={112} priority className="logo-img" />
    </Box>
  );
};

export default Logo;
