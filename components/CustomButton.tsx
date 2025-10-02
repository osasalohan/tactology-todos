"use client";

import { ReactElement } from "react";
import { Button, Text } from "@chakra-ui/react";

const CustomButton = ({
  icon,
  text,
  backgroundColor,
  onClick,
}: {
  icon: ReactElement;
  text: string;
  backgroundColor: string;
  onClick?: () => void;
}) => {
  return (
    <Button
      gap="2.5"
      backgroundColor={backgroundColor}
      borderRadius="10px"
      px="5"
      height="50px"
      onClick={onClick}
    >
      {icon}
      <Text color="white" fontWeight="600" fontSize="16px" lineHeight="100%">
        {text}
      </Text>
    </Button>
  );
};

export default CustomButton;
