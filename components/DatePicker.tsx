"use client";

import dayjs from "dayjs";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import {
  Menu,
  Portal,
  Text,
  Stack,
  Box,
  Flex,
  Grid,
  GridItem,
} from "@chakra-ui/react";
import { Calendar, Timer1 } from "iconsax-reactjs";

import "react-day-picker/style.css";
import "../styles/date-picker.css";

const Day = ({ day, date }: { day: string; date: string }) => {
  return (
    <Flex
      as="div"
      justify="space-between"
      align="center"
      backgroundColor="white"
      borderRadius="6px"
      p="3.5"
      fontWeight="500"
      fontSize="16px"
      lineHeight="100%"
    >
      <Text color="#464B50">{day}</Text>
      <Text color="#6C7278">{date}</Text>
    </Flex>
  );
};

const DatePicker = ({
  date,
  setDate,
}: {
  date: Date | undefined;
  setDate: (date: Date) => void;
}) => {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Text
          color={date ? "#464B50" : "#BAC1CC"}
          fontWeight="500"
          fontSize="16px"
          lineHeight="100%"
        >
          {date ? dayjs(date).format("DD/MM/YYYY") : "00/00/0000"}
        </Text>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content
            css={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            <Flex
              as="div"
              backgroundColor="white"
              border="none"
              fontWeight="500"
              fontSize="16px"
              lineHeight="100px"
              color="#464B50"
              direction="row"
              gap="0"
              width="786px"
            >
              <Box width="43%" p="5">
                <Stack
                  borderRadius="10px"
                  p="5"
                  border="1px solid #EEF1F9"
                  backgroundColor="#F7F7F7"
                  gap="3.5"
                >
                  <Day day="Today" date="Thu" />
                  <Day day="Tomorrow" date="Fri" />
                  <Day day="This Weekend" date="Sat" />
                  <Day day="Next Week" date="Mon" />
                  <Day day="Next Weekend" date="18 Jan" />
                  <Day day="2 Weeks" date="21 Jan" />
                  <Day day="4 Weeks" date="4 Feb" />
                </Stack>
              </Box>
              <Box borderLeft="1px solid #CDD6E9" flex="1" p="5">
                <Grid
                  gap="1.5"
                  p="1.5"
                  backgroundColor="#F7F7F7"
                  border="1px solid #EEF1F9"
                  borderRadius="10"
                  color="#7988A9"
                  fontWeight="400"
                  fontSize="16px"
                  lineHeight="100%"
                  templateColumns="repeat(2, 1fr)"
                  mb="5"
                >
                  <GridItem>
                    <Flex
                      as="div"
                      align="center"
                      direction="row"
                      gap="2.5"
                      px="3"
                      py="3.5"
                      backgroundColor="white"
                      borderRadius="10px"
                    >
                      <Calendar size="18" color="#7988A9" />
                      <Text>
                        {date ? dayjs(date).format("DD/MM/YYYY") : "DD/MM/YYYY"}
                      </Text>
                    </Flex>
                  </GridItem>
                  <GridItem>
                    <Flex
                      as="div"
                      align="center"
                      direction="row"
                      gap="2.5"
                      px="3"
                      py="3.5"
                      backgroundColor="white"
                      borderRadius="10px"
                    >
                      <Timer1 size="18" color="#7988A9" />
                      <Text>00:00</Text>
                    </Flex>
                  </GridItem>
                </Grid>
                <Box flex="1">
                  <DayPicker
                    mode="single"
                    selected={date}
                    onSelect={(date) => {
                      if (date) {
                        setDate(date);
                      }
                    }}
                  />
                </Box>
              </Box>
            </Flex>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default DatePicker;
