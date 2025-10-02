"use client";

import { Box, Flex } from "@chakra-ui/react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <Flex backgroundColor="#F7F7F7">
      <Sidebar />
      <Box flex="1" ml="250px" height="100vh">
        <Navbar />
        <Dashboard />
      </Box>
    </Flex>
  );
}
