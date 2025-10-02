"use client";

import { Image, Flex, Circle } from "@chakra-ui/react";

const Assignees = ({ items }: { items: any[] }) => {
  return (
    <Flex as="div" align="center">
      <Image
        src="/avatar.svg"
        alt="avatar"
        borderRadius="100%"
        border="2px solid white"
        width="18px"
        height="18px"
      />
      {items[1] ? (
        <Image
          src="/avatar.svg"
          alt="avatar"
          borderRadius="100%"
          border="2px solid white"
          width="18px"
          height="18px"
          ml="-1"
        />
      ) : null}
      {items.length > 2 ? (
        <Circle
          backgroundColor="#F6ECFF"
          border="2px solid white"
          width="18px"
          height="18px"
          color="#464B50"
          fontWeight="500"
          fontSize="10px"
          lineHeight="100%"
          ml="-1"
        >
          +{items.length - 2}
        </Circle>
      ) : null}
    </Flex>
  );
};

export default Assignees;
