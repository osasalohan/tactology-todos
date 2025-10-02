"use client";

import {
  Box,
  Flex,
  Stack,
  Circle,
  Text,
  Center,
  Switch,
} from "@chakra-ui/react";
import {
  ArrowCircleLeft2,
  Sort,
  Calendar,
  ExportCurve,
  AddCircle,
  RowHorizontal,
  RowVertical,
  SearchNormal1,
  TaskSquare,
  Status,
  TickCircle,
} from "iconsax-reactjs";

import Tab from "./Tab";
import TaskModal from "./TaskModal";
import CustomInput from "./CustomInput";
import CustomTable from "./CustomTable";
import CustomButton from "./CustomButton";

const Dashboard = () => {
  return (
    <Box
      backgroundColor="#F7F7F7"
      pt="30px"
      pl="50px"
      pr="60px"
      pb="97px"
      flex="1"
    >
      <Box backgroundColor="white" borderRadius="10px" flex="1">
        <Flex
          as="div"
          align="center"
          justify="space-between"
          p="5"
          pb="4"
          borderBottom="1px solid"
          borderColor="#CDD6E9"
        >
          <Stack direction="row" gap="30px" align="center">
            <Circle border="1px solid #CDD6E9" p="2.5">
              <ArrowCircleLeft2 size="26" color="#464B50" />
            </Circle>
            <Text
              color="#1A1C1E"
              fontWeight="700"
              fontSize="30px"
              lineHeight="100%"
            >
              Afdeling Kwaliteit
            </Text>
          </Stack>
          <Stack direction="row" gap="3.5" align="center">
            <Center
              backgroundColor="#F7F7F7"
              border="1px solid #CDD6E933"
              width="50px"
              height="50px"
              borderRadius="10px"
            >
              <Switch.Root disabled size="sm">
                <Switch.HiddenInput />
                <Switch.Control />
              </Switch.Root>
            </Center>
            <Center
              backgroundColor="#F7F7F7"
              border="1px solid #CDD6E933"
              width="50px"
              height="50px"
              borderRadius="10px"
            >
              <Sort size="24" color="#292D32" />
            </Center>
            <Center
              backgroundColor="#F7F7F7"
              border="1px solid #CDD6E933"
              width="50px"
              height="50px"
              borderRadius="10px"
            >
              <Calendar size="24" color="#292D32" />
            </Center>
            <CustomButton
              text="Export xlsx"
              icon={<ExportCurve size="24" color="white" />}
              backgroundColor="#41245F"
            />
            <CustomButton
              text="Add Task"
              icon={<AddCircle size="24" color="white" />}
              backgroundColor="#75C5C1"
            />
          </Stack>
        </Flex>
        <Stack p="5" pb="53px" gap="2.5">
          <Flex
            as="div"
            justify="space-between"
            align="center"
            borderRadius="6px"
            p="2.5"
            backgroundColor="#E9F5F7"
          >
            <CustomInput
              startElement={
                <Box px="10px">
                  <SearchNormal1 size="24" color="#6C7278" />
                </Box>
              }
              endElement={null}
              border="none"
              borderRadius="6px"
              backgroundColor="white"
              width="300px"
              placeholder="Search for To-Do"
              color="#6C7278"
            />
            <Stack
              backgroundColor="white"
              borderRadius="6px"
              gap="1.5"
              p="1.5"
              direction="row"
            >
              <Center
                py="1"
                px="1.5"
                borderRadius="4px"
                width="32px"
                height="28px"
                backgroundColor="#F7F7F7"
                cursor="pointer"
              >
                <RowHorizontal size="20" color="#7988A9" />
              </Center>
              <Center
                py="1"
                px="1.5"
                borderRadius="4px"
                width="32px"
                height="28px"
                backgroundColor="#75C5C1"
                cursor="pointer"
              >
                <RowVertical size="20" color="#FFFFFF" />
              </Center>
            </Stack>
          </Flex>
          <Flex
            as="div"
            align="center"
            borderRadius="6px"
            p="2.5"
            backgroundColor="#F7F7F7"
            gap="2.5"
          >
            <Tab
              icon={<TaskSquare size="24" color="#CFB7E8" variant="Bold" />}
              text="To Do"
              countColor="#F9F3FF"
              count={20}
              backgroundColor="#CFB7E8"
            />
            <Tab
              icon={<Status size="24" color="#F6BE38" variant="Bold" />}
              text="In Progress"
              countColor="#FBF4E4"
              count={20}
              backgroundColor="#F6BE38"
            />
            <Tab
              icon={<TickCircle size="24" color="#75C5C1" variant="Bold" />}
              text="Completed"
              countColor="#E9F5F7"
              count={20}
              backgroundColor="#75C5C1"
            />
          </Flex>
          <CustomTable />
        </Stack>
      </Box>
      <TaskModal open={true} />
    </Box>
  );
};

export default Dashboard;
