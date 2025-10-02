"use client";

import { useState } from "react";
import {
  Flex,
  Box,
  Circle,
  Input,
  Menu,
  Portal,
  Text,
  Button,
} from "@chakra-ui/react";
import {
  Status,
  Calendar,
  ProfileCircle,
  Flag,
  Stickynote,
  TaskSquare,
  TickCircle,
} from "iconsax-reactjs";
import { IoClose } from "react-icons/io5";

const statusMap = {
  todo: {
    icon: <TaskSquare size="20" color="white" variant="Bold" />,
    text: "To Do",
    color: "#CFB7E8",
  },
  progress: {
    icon: <Status size="20" color="white" variant="Bold" />,
    text: "In Progress",
    color: "#F6BE38",
  },
  complete: {
    icon: <TickCircle size="20" color="white" variant="Bold" />,
    text: "Completed",
    color: "#75C5C1",
  },
};

const TaskModal = ({ open }: { open: boolean }) => {
  const [status, setStatus] = useState<"todo" | "progress" | "complete">(
    "todo"
  );

  return (
    <Flex
      position="fixed"
      inset="0"
      zIndex={100}
      backgroundColor="blackAlpha.600"
      align="center"
      justify="center"
      backdropFilter="blur(6px)"
      transition="opacity 0.3s ease"
      opacity={open ? 1 : 0}
    >
      <Box backgroundColor="white" borderRadius="20px" width="800px">
        <Flex as="div" direction="row-reverse" p="2.5" pb="15px">
          <Circle
            height="45px"
            width="45px"
            backgroundColor="#F6F6FA"
            cursor="pointer"
            onClick={() => {}}
          >
            <IoClose size="26px" color="#252A41" />
          </Circle>
        </Flex>
        <Box p="10" pt="0">
          <Input
            border="none"
            _focusVisible={{ outline: "none" }}
            placeholder="Task Name"
            fontWeight="700"
            fontSize="30px"
            lineHeight="100%"
            color="#1A1C1E"
            mb="10"
          />
          <Flex as="div" align="center" mb="30px">
            <Status size="24" color="#BAC1CC" />
            <Text
              color="#464B50"
              fontWeight="500"
              fontSize="16px"
              lineHeight="100%"
              width="140px"
              mx="3.5"
            >
              Status
            </Text>
            <Menu.Root>
              <Menu.Trigger asChild>
                <Button
                  borderRadius="6px"
                  p="5px"
                  pr="2"
                  gap="2"
                  backgroundColor={statusMap[status].color}
                  _focusVisible={{ outline: "none" }}
                >
                  {statusMap[status].icon}
                  <Text
                    color="white"
                    fontWeight="600"
                    fontSize="12px"
                    lineHeight="100%"
                  >
                    {statusMap[status].text}
                  </Text>
                </Button>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content
                    backgroundColor="white"
                    border="1px solid #CDD6E9"
                    p="2.5"
                    fontWeight="400"
                    fontSize="14px"
                    lineHeight="100px"
                  >
                    <Menu.Item
                      value="todo"
                      onSelect={() => setStatus("todo")}
                      p="2.5"
                      gap="3.5"
                      cursor="pointer"
                    >
                      <TaskSquare size="24" color="#CFB7E8" variant="Bold" />
                      <Text color="#464B50">To Do</Text>
                    </Menu.Item>
                    <Menu.Item
                      value="progress"
                      onSelect={() => setStatus("progress")}
                      p="2.5"
                      gap="3.5"
                      cursor="pointer"
                    >
                      <Status size="24" color="#F6BE38" variant="Bold" />
                      <Text color="#464B50">In Progress</Text>
                    </Menu.Item>
                    <Menu.Item
                      value="complete"
                      onSelect={() => setStatus("complete")}
                      p="2.5"
                      gap="3.5"
                      cursor="pointer"
                    >
                      <TickCircle size="24" color="#75C5C1" variant="Bold" />
                      <Text color="#464B50">Completed</Text>
                    </Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          </Flex>
          <Flex as="div" align="center" mb="30px">
            <Calendar size="24" color="#BAC1CC" />
            <Text
              color="#464B50"
              fontWeight="500"
              fontSize="16px"
              lineHeight="100%"
              width="140px"
              mx="3.5"
            >
              Dates
            </Text>
            <Calendar size="24" color="#BAC1CC" />
          </Flex>
          <Flex as="div" align="center" mb="30px">
            <ProfileCircle size="24" color="#BAC1CC" />
            <Text
              color="#464B50"
              fontWeight="500"
              fontSize="16px"
              lineHeight="100%"
              width="140px"
              mx="3.5"
            >
              Assignees
            </Text>
            <ProfileCircle size="24" color="#BAC1CC" />
          </Flex>
          <Flex as="div" align="center" mb="30px">
            <Flag size="24" color="#BAC1CC" />
            <Text
              color="#464B50"
              fontWeight="500"
              fontSize="16px"
              lineHeight="100%"
              width="140px"
              mx="3.5"
            >
              Priority
            </Text>
            <Flag size="24" color="#BAC1CC" />
          </Flex>
          <Flex as="div" align="center" mb="30px">
            <Stickynote size="24" color="#BAC1CC" />
            <Text
              color="#464B50"
              fontWeight="500"
              fontSize="16px"
              lineHeight="100%"
              width="140px"
              mx="3.5"
            >
              Description
            </Text>
            <Stickynote size="24" color="#BAC1CC" />
          </Flex>
        </Box>
      </Box>
    </Flex>
  );
};

export default TaskModal;
