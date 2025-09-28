"use client";

import { Box, Flex } from "@chakra-ui/react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <Flex>
      <Sidebar />
      <Box flex="1">
        <Box>
          <Navbar />
        </Box>
        <Box backgroundColor="black"></Box>
      </Box>
    </Flex>
  );
}
