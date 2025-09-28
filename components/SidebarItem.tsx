"use client";

import { ReactElement } from "react";
import { Stack, Text, Button } from "@chakra-ui/react";
import { ArrowDown2 } from "iconsax-reactjs";

type ComponentProps = {
  icon: ReactElement;
  text: string;
  items?: {
    text: string;
    selected?: boolean;
    more?: boolean;
  }[];
};

const SidebarItem = ({ icon, text, items }: ComponentProps) => {
  return (
    <Stack gap="4">
      <Stack direction="row" gap="3.5" cursor="pointer">
        {icon}
        <Text
          color="#464B50"
          fontWeight="600"
          fontSize="14px"
          lineHeight="100%"
        >
          {text}
        </Text>
      </Stack>
      {items ? (
        <Stack direction="column" gap="0.5">
          {items.map(({ text, selected, more }, i) => (
            <Button
              key={i}
              variant="ghost"
              justifyContent="flex-start"
              py="3.5"
              px="8"
              backgroundColor={selected ? "#E9F5F7" : "none"}
              borderRadius="10px"
              gap="4"
              cursor="pointer"
              direction="row"
              _last={{ pb: 0 }}
            >
              <Text
                color={selected ? "#75C5C1" : "#464B50"}
                fontWeight="500"
                fontSize="14px"
                lineHeight="100%"
              >
                {text}
              </Text>
              {more ? <ArrowDown2 size="16" color="#464B50" /> : null}
            </Button>
          ))}
        </Stack>
      ) : null}
    </Stack>
  );
};

export default SidebarItem;
