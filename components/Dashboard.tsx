"use client";

import { useState, useEffect } from "react";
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

import { TodoStatus, Todo } from "@/types";

const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState<TodoStatus>("todo");
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const persistedTodos = localStorage.getItem("todos");
    if (persistedTodos) {
      let parsedTodos: Todo[] = JSON.parse(persistedTodos);
      parsedTodos = parsedTodos.map((todo) => ({
        ...todo,
        date: new Date(todo.date),
      }));
      setTodos(parsedTodos);
    } else {
      setTodos([
        {
          id: 1,
          name: "First Todo",
          date: new Date(),
          priority: "low",
          status: "todo",
        },
        {
          id: 2,
          name: "Another Todo",
          date: new Date(),
          priority: "urgent",
          status: "todo",
        },
        {
          id: 3,
          name: "More Todos",
          date: new Date(),
          priority: "normal",
          status: "progress",
        },
        {
          id: 4,
          name: "Another Todo",
          date: new Date(),
          priority: "important",
          status: "progress",
        },
        {
          id: 5,
          name: "Completed Todo",
          date: new Date(),
          priority: "urgent",
          status: "complete",
        },
        {
          id: 6,
          name: "Done Todo",
          date: new Date(),
          priority: "important",
          status: "complete",
        },
      ]);
    }
  }, []);

  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos]);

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
              onClick={() => setOpen(true)}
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
              icon={
                <TaskSquare
                  size="24"
                  color={selectedTab === "todo" ? "white" : "#CFB7E8"}
                  variant="Bold"
                />
              }
              text="To Do"
              countColor="#F9F3FF"
              count={todos.filter((t) => t.status === "todo").length}
              backgroundColor="#CFB7E8"
              selected={selectedTab === "todo"}
              onClick={() => setSelectedTab("todo")}
            />
            <Tab
              icon={
                <Status
                  size="24"
                  color={selectedTab === "progress" ? "white" : "#F6BE38"}
                  variant="Bold"
                />
              }
              text="In Progress"
              countColor="#FBF4E4"
              count={todos.filter((t) => t.status === "progress").length}
              backgroundColor="#F6BE38"
              selected={selectedTab === "progress"}
              onClick={() => setSelectedTab("progress")}
            />
            <Tab
              icon={
                <TickCircle
                  size="24"
                  color={selectedTab === "complete" ? "white" : "#75C5C1"}
                  variant="Bold"
                />
              }
              text="Completed"
              countColor="#E9F5F7"
              count={todos.filter((t) => t.status === "complete").length}
              backgroundColor="#75C5C1"
              selected={selectedTab === "complete"}
              onClick={() => setSelectedTab("complete")}
            />
          </Flex>
          <CustomTable todos={todos} setTodos={setTodos} tab={selectedTab} />
        </Stack>
      </Box>
      <TaskModal
        open={open}
        setOpen={setOpen}
        todos={todos}
        setTodos={setTodos}
      />
    </Box>
  );
};

export default Dashboard;
