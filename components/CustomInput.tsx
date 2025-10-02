"use client";

import { ReactElement } from "react";
import { InputGroup, Input, Box } from "@chakra-ui/react";
import { SearchNormal1, CloseCircle } from "iconsax-reactjs";

const CustomInput = ({
  placeholder,
  startElement,
  endElement,
  border,
  backgroundColor,
  borderRadius,
  width,
  color
}: {
  placeholder: string;
  startElement: ReactElement;
  endElement?: ReactElement | null;
  border: string;
  backgroundColor: string;
  borderRadius: string;
  width: string;
  color: string;
}) => {
  return (
    <InputGroup
      startElement={startElement}
      endElement={endElement}
      backgroundColor={backgroundColor}
      borderRadius={borderRadius}
      width={width}
      border={border}
    >
      <Input
        placeholder={placeholder}
        border="none"
        _focusVisible={{ outline: "none" }}
        color={color}
        fontWeight="400"
        fontSize="16px"
        lineHeight="140%"
      />
    </InputGroup>
  );
};

export default CustomInput;
