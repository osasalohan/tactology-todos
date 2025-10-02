"use client";

import dayjs from "dayjs";
import {
  Table,
  Box,
  Flex,
  Text,
  Center,
  Circle,
  Stack,
} from "@chakra-ui/react";
import { Flag, ArrowLeft2, ArrowRight2, ArrowDown2 } from "iconsax-reactjs";

import Assignees from "./Assignees";

import { Todo, TodoStatus } from "@/types";

const priorityColorMap = {
  low: "#BAC1CC",
  normal: "#75C5C1",
  important: "#F6BE38",
  urgent: "#FF515D",
};

const PageNumber = ({ num }: { num: number }) => (
  <Circle
    width="29px"
    height="29px"
    border="1px solid #75C5C1"
    color="#75C5C1"
    fontWeight="600"
    fontSize="13px"
    lineHeight="100%"
  >
    {num}
  </Circle>
);

const CustomTable = ({ todos, tab }: { todos: Todo[]; tab: TodoStatus }) => {
  return (
    <Box border="1px solid #CDD6E9" borderRadius="10px" overflow="hidden">
      <Table.Root borderTopRadius="10px" variant="line">
        <Table.Header>
          <Table.Row backgroundColor="#F7F7F7" borderBottom="1px solid #CDD6E9">
            <Table.ColumnHeader
              width="30%"
              pl="10"
              py="30px"
              color="#1A1C1E"
              fontWeight="700"
              fontSize="14px"
              lineHeight="100%"
              borderRight="1px solid #CDD6E999"
              borderBottom="1px solid #CDD6E9"
            >
              Name
            </Table.ColumnHeader>
            <Table.ColumnHeader
              width="23%"
              pl="3.5"
              py="30px"
              color="#1A1C1E"
              fontWeight="700"
              fontSize="14px"
              lineHeight="100%"
              borderRight="1px solid #CDD6E999"
              borderBottom="1px solid #CDD6E9"
            >
              Date
            </Table.ColumnHeader>
            <Table.ColumnHeader
              width="18%"
              pl="3.5"
              py="30px"
              color="#1A1C1E"
              fontWeight="700"
              fontSize="14px"
              lineHeight="100%"
              borderRight="1px solid #CDD6E999"
              borderBottom="1px solid #CDD6E9"
            >
              Assignee
            </Table.ColumnHeader>
            <Table.ColumnHeader
              pl="3.5"
              py="30px"
              color="#1A1C1E"
              fontWeight="700"
              fontSize="14px"
              lineHeight="100%"
              borderBottom="1px solid #CDD6E9"
            >
              Priority
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {todos.map(
            (todo) =>
              todo.status === tab && (
                <Table.Row key={todo.id} backgroundColor="white">
                  <Table.Cell
                    pl="10"
                    py="30px"
                    color="#464B50"
                    fontWeight="600"
                    fontSize="14px"
                    lineHeight="100%"
                    borderBottom="1px solid #CDD6E9"
                  >
                    {todo.name}
                  </Table.Cell>
                  <Table.Cell
                    pl="3.5"
                    py="30px"
                    color="#464B50"
                    fontWeight="500"
                    fontSize="14px"
                    lineHeight="100%"
                    borderBottom="1px solid #CDD6E9"
                  >
                    {dayjs(todo.date).format("DD/MM/YYYY")}
                  </Table.Cell>
                  <Table.Cell
                    pl="3.5"
                    py="30px"
                    borderBottom="1px solid #CDD6E9"
                  >
                    <Assignees items={[1, 2, 3]} />
                  </Table.Cell>
                  <Table.Cell
                    pl="3.5"
                    pr="5"
                    py="30px"
                    color="#464B50"
                    fontWeight="400"
                    fontSize="14px"
                    lineHeight="100%"
                    borderBottom="1px solid #CDD6E9"
                  >
                    <Flex as="div" align="center" justify="space-between">
                      <Flex as="div" align="center" gap="3.5">
                        <Flag
                          size="18"
                          color={priorityColorMap[todo.priority]}
                          variant="Bold"
                        />
                        <Text
                          color="#464B50"
                          fontWeight="400"
                          fontSize="14px"
                          lineHeight="100%"
                          textTransform="capitalize"
                        >
                          {todo.priority}
                        </Text>
                      </Flex>
                      <Center
                        width="40px"
                        height="30px"
                        gap="1"
                        backgroundColor="#F7F7F7"
                        borderRadius="6px"
                      >
                        <Circle
                          backgroundColor="#6C7278"
                          width="4px"
                          height="4px"
                        />
                        <Circle
                          backgroundColor="#6C7278"
                          width="4px"
                          height="4px"
                        />
                        <Circle
                          backgroundColor="#6C7278"
                          width="4px"
                          height="4px"
                        />
                      </Center>
                    </Flex>
                  </Table.Cell>
                </Table.Row>
              )
          )}
        </Table.Body>
      </Table.Root>
      <Flex
        as="div"
        align="center"
        justify="space-between"
        p="5"
        pl="30px"
        fontFamily="Montserrat"
      >
        <Stack
          direction="row"
          align="center"
          gap="3.5"
          backgroundColor="#F7F7F7"
          borderRadius="20px"
          py="5px"
          px="2.5"
        >
          <ArrowLeft2 size="16" color="#1A1C1E" />
          <Circle
            width="30px"
            height="30px"
            backgroundColor="#75C5C1"
            color="white"
            fontWeight="600"
            fontSize="13px"
            lineHeight="100%"
          >
            1
          </Circle>
          <PageNumber num={2} />
          <PageNumber num={3} />
          <PageNumber num={4} />
          <PageNumber num={5} />
          <Circle
            width="29px"
            height="29px"
            color="#75C5C1"
            fontWeight="600"
            fontSize="13px"
            lineHeight="100%"
            border="1px solid #75C5C1"
            gap="0.5"
          >
            <Circle width="4px" height="4px" backgroundColor="#75C5C1" />
            <Circle width="4px" height="4px" backgroundColor="#75C5C1" />
            <Circle width="4px" height="4px" backgroundColor="#75C5C1" />
          </Circle>
          <PageNumber num={100} />
          <ArrowRight2 size="16" color="#1A1C1E" />
        </Stack>
        <Stack direction="row" align="center" gap="3.5">
          <Text
            color="#1A1C1E"
            fontWeight="600"
            fontSize="16px"
            lineHeight="100%"
          >
            Rows Per Page:
          </Text>
          <Flex
            as="div"
            backgroundColor="#F7F7F7"
            border="1px solid #75C5C1"
            py="11px"
            px="5"
            borderRadius="20px"
            gap="13px"
            direction="row"
          >
            <Text
              color="#1A1C1E"
              fontWeight="600"
              fontSize="16px"
              lineHeight="100%"
            >
              10
            </Text>
            <ArrowDown2 size="18" color="#1A1C1E" />
          </Flex>
        </Stack>
      </Flex>
    </Box>
  );
};

export default CustomTable;
