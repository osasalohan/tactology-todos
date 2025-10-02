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
  Textarea,
} from "@chakra-ui/react";
import {
  Status,
  Calendar,
  ProfileCircle,
  Flag,
  Stickynote,
  TaskSquare,
  TickCircle,
  Slash,
} from "iconsax-reactjs";
import { IoClose } from "react-icons/io5";

import DatePicker from "./DatePicker";
import Assignees from "./Assignees";

import { TodoStatus, Priority, Todo } from "@/types";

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

const TaskModal = ({
  open,
  setOpen,
  todos,
  setTodos,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  todos: Todo[];
  setTodos: (todos: Todo[]) => void;
}) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState<Date>();
  const [priority, setPriority] = useState<Priority>();
  const [status, setStatus] = useState<TodoStatus>("todo");

  if (!open) return null;

  return (
    <Flex
      zIndex={100}
      position="fixed"
      inset="0"
      backgroundColor="blackAlpha.600"
      align="center"
      justify="center"
      backdropFilter="blur(6px)"
    >
      <Box backgroundColor="white" borderRadius="20px" width="800px">
        <Flex as="div" direction="row-reverse" p="2.5" pb="15px">
          <Circle
            height="45px"
            width="45px"
            backgroundColor="#F6F6FA"
            cursor="pointer"
            onClick={() => setOpen(false)}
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
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            <DatePicker date={date} setDate={setDate} />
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
            <Assignees items={[1, 2, 3]} lg />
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
            <Menu.Root>
              <Menu.Trigger asChild>
                <Text
                  color={priority ? "#464B50" : "#BAC1CC"}
                  fontWeight="500"
                  fontSize={priority ? "18px" : "16px"}
                  lineHeight="100%"
                  textTransform="capitalize"
                >
                  {priority || "Select Priority"}
                </Text>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content
                    backgroundColor="white"
                    border="1px solid #CDD6E9"
                    p="2.5"
                    fontWeight="400"
                    fontSize="16px"
                    lineHeight="100px"
                  >
                    <Menu.Item
                      value="urgent"
                      onSelect={() => setPriority("urgent")}
                      p="2.5"
                      gap="2.5"
                      cursor="pointer"
                    >
                      <Flag size="24" color="#FF515D" variant="Bold" />
                      <Text color="#464B50">Urgent</Text>
                    </Menu.Item>
                    <Menu.Item
                      value="important"
                      onSelect={() => setPriority("important")}
                      p="2.5"
                      gap="2.5"
                      cursor="pointer"
                    >
                      <Flag size="24" color="#F6BE38" variant="Bold" />
                      <Text color="#464B50">Important</Text>
                    </Menu.Item>
                    <Menu.Item
                      value="normal"
                      onSelect={() => setPriority("normal")}
                      p="2.5"
                      gap="2.5"
                      cursor="pointer"
                    >
                      <Flag size="24" color="#75C5C1" variant="Bold" />
                      <Text color="#464B50">Normal</Text>
                    </Menu.Item>
                    <Menu.Item
                      value="low"
                      onSelect={() => setPriority("low")}
                      p="2.5"
                      gap="2.5"
                      cursor="pointer"
                    >
                      <Flag size="24" color="#BAC1CC" variant="Bold" />
                      <Text color="#464B50">Low</Text>
                    </Menu.Item>
                    <Menu.Item
                      value="none"
                      onSelect={() => setPriority(undefined)}
                      p="2.5"
                      gap="2.5"
                      cursor="pointer"
                    >
                      <Slash size="24" color="#7988A9" />
                      <Text color="#464B50">Clear</Text>
                    </Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          </Flex>
          <Flex as="div" align="center" mb="5">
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
          </Flex>
          <Textarea
            borderRadius="10px"
            border="1px solid #EEF1F9"
            backgroundColor="#F7F7F7"
            width="720px"
            height="150px"
            color="#464B50"
            fontWeight="500"
            fontSize="16px"
            lineHeight="100%"
            p="5"
            _focusVisible={{ outline: "none" }}
            mb="50px"
          />
          <Flex as="div" direction="row-reverse">
            <Button
              borderRadius="10px"
              backgroundColor="#75C5C1"
              width="250px"
              p="4"
              _focusVisible={{ outline: "none" }}
              color="white"
              fontWeight="600"
              fontSize="16px"
              lineHeight="100%"
              disabled={!name || !priority || !date || !status}
              onClick={() => {
                setTodos([
                  ...todos,
                  {
                    id: todos.length + 1,
                    name,
                    priority: priority as Priority,
                    date: date as Date,
                    status,
                  },
                ]);
                setName("");
                setDate(undefined);
                setPriority(undefined);
                setStatus("todo");
                setOpen(false);
              }}
            >
              Create Task
            </Button>
          </Flex>
        </Box>
      </Box>
    </Flex>
  );
};

export default TaskModal;
