"use client";

import { ReactElement } from "react";
import { Button, Text } from "@chakra-ui/react";

const CustomButton = ({
  icon,
  text,
  backgroundColor,
}: {
  icon: ReactElement;
  text: string;
  backgroundColor: string;
}) => {
  return (
    <Button
      gap="2.5"
      backgroundColor={backgroundColor}
      borderRadius="10px"
      px="5"
      height="50px"
    >
      {icon}
      <Text color="white" fontWeight="600" fontSize="16px" lineHeight="100%">
        {text}
      </Text>
    </Button>
  );
};

export default CustomButton;
