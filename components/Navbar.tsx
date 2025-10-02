"use client";

import {
  Flex,
  Stack,
  Image,
  Center,
  Circle,
  Text,
  Box,
} from "@chakra-ui/react";
import {
  Link1,
  Notification,
  ArrowDown2,
  SearchNormal1,
  CloseCircle,
} from "iconsax-reactjs";

import CustomInput from "./CustomInput";

export default function Navbar() {
  return (
    <Flex
      as="nav"
      backgroundColor="white"
      pl="50px"
      pr="60px"
      py="22px"
      align="center"
      borderBottom="1px solid"
      borderColor="#CDD6E9"
      justify="space-between"
      position="sticky"
      top={0}
      zIndex={10}
    >
      <CustomInput
        startElement={
          <Box ml="14px">
            <SearchNormal1 size="18" color="#6C7278" />
          </Box>
        }
        endElement={
          <Box mr="14px" cursor="pointer" onClick={() => console.log("click")}>
            <CloseCircle size="18" color="#464B50" />
          </Box>
        }
        border="1px solid #CDD6E9"
        backgroundColor="#F7F7F7"
        borderRadius="10px"
        width="220px"
        placeholder="M91"
        color="#1A1C1E"
      />
      <Stack direction="row" gap="2.5">
        <Image src="/nav-icon-1.svg" alt="icon" />
        <Image src="/nav-icon-2.svg" alt="icon" />
        <Image src="/nav-icon-3.svg" alt="icon" />
        <Image src="/nav-icon-4.svg" alt="icon" />
      </Stack>
      <Stack direction="row" gap="2.5">
        <Stack
          direction="row"
          gap="2.5"
          p="1"
          backgroundColor="#F7F7F7"
          border="1px solid #EEF1F9"
          borderRadius="10px"
        >
          <Center
            backgroundColor="#41245F"
            borderRadius="10px"
            py="3"
            px="2.5"
            fontWeight="700"
            fontSize="14px"
            lineHeight="100%"
            color="white"
          >
            Melding maken
          </Center>
          <Center
            backgroundColor="#75C5C1"
            borderRadius="10px"
            py="3"
            px="2.5"
            fontWeight="700"
            fontSize="14px"
            lineHeight="100%"
            color="white"
          >
            VIM
          </Center>
          <Center
            backgroundColor="#75C5C1"
            borderRadius="10px"
            py="3"
            px="2.5"
            fontWeight="700"
            fontSize="14px"
            lineHeight="100%"
            color="white"
          >
            LMS
          </Center>
          <Center
            backgroundColor="#75C5C1"
            borderRadius="10px"
            py="3"
            px="2.5"
            fontWeight="700"
            fontSize="14px"
            lineHeight="100%"
            color="white"
          >
            BHV
          </Center>
          <Center
            backgroundColor="#75C5C1"
            borderRadius="10px"
            py="3"
            px="2.5"
            fontWeight="700"
            fontSize="14px"
            lineHeight="100%"
            color="white"
          >
            DataLek
          </Center>
        </Stack>
        <Center
          backgroundColor="#F7F7F7"
          borderRadius="10px"
          width="40px"
          py="11px"
        >
          <Link1 size="24" color="#464B50" />
        </Center>
      </Stack>
      <Stack direction="row" gap="2.5">
        <Circle backgroundColor="#F7F7F7" p="3">
          <Notification size="22" color="#292D32" />
        </Circle>
        <Flex
          as="div"
          backgroundColor="#F7F7F7"
          borderRadius="50px"
          p="3px"
          pr="2.5"
          align="center"
        >
          <Image src="/avatar.svg" alt="avatar" mr="2" />
          <Text
            color="#1A1C1E"
            fontWeight="600"
            fontSize="14px"
            lineHeight="140%"
            mr="1"
          >
            Hi Paul
          </Text>
          <ArrowDown2 size="14" color="#6C7278" variant="Bold" />
        </Flex>
      </Stack>
    </Flex>
  );
}
