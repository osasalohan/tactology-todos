"use client";

import { ReactElement } from "react";
import { Flex, Text, Center } from "@chakra-ui/react";

const Tab = ({
  icon,
  text,
  count,
  backgroundColor,
  countColor,
  selected,
  onClick,
}: {
  icon: ReactElement;
  text: string;
  count: number;
  backgroundColor: string;
  countColor: string;
  selected: boolean;
  onClick: () => void;
}) => {
  return (
    <Flex
      as="div"
      align="center"
      borderRadius="6px"
      backgroundColor={selected ? backgroundColor : "white"}
      p="1"
      cursor="pointer"
      _hover={{ backgroundColor }}
      onClick={onClick}
    >
      {icon}
      <Text
        color={selected ? "white" : "#464B50"}
        fontWeight="600"
        fontSize="14px"
        lineHeight="100%"
        ml="2.5"
        mr="11"
      >
        {text}
      </Text>
      <Center
        width="47px"
        height="32px"
        borderRadius="6px"
        backgroundColor={countColor}
        color="#464B50"
      >
        ({count})
      </Center>
    </Flex>
  );
};

export default Tab;
