"use client";

import { InputGroup, Input, Box } from "@chakra-ui/react";
import { SearchNormal1, CloseCircle } from "iconsax-reactjs";

const CustomInput = () => {
  return (
    <InputGroup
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
      backgroundColor="#F7F7F7"
      borderRadius="10px"
      width="220px"
      border="1px solid #CDD6E9"
    >
      <Input
        placeholder="M91"
        border="none"
        _focusVisible={{ outline: "none" }}
        color="#1A1C1E"
        fontWeight="400"
        fontSize="16px"
        lineHeight="140%"
      />
    </InputGroup>
  );
};

export default CustomInput;
