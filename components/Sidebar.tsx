"use client";

import { Flex, Box, Image, Stack, Text, Switch } from "@chakra-ui/react";
import {
  Element3,
  Stickynote,
  Folder2,
  People,
  Note1,
  Document,
  Call,
  TaskSquare,
  NotificationBing,
  MenuBoard,
  MessageEdit,
  Edit,
  ArrowDown2,
} from "iconsax-reactjs";

import SidebarItem from "./SidebarItem";

const Sidebar = () => {
  return (
    <Flex
      as="aside"
      direction="column"
      backgroundColor="white"
      w="250px"
      borderRight="1px solid"
      borderColor="#CDD6E9"
      position="fixed"
      top={0}
      left={0}
      height="100vh"
      overflowY="auto"
      css={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          display: "none",
        },
      }}
    >
      <Box pt="3" pl="10" mb="60px">
        <Image src="/logo.svg" alt="logo" />
      </Box>
      <Stack gap="30px" px="20px" mb="60px">
        <SidebarItem
          icon={<Element3 size="18" color="#7988A9" />}
          text="Home"
        />
        <SidebarItem
          icon={<Stickynote size="18" color="#7988A9" />}
          text="MKVanBinnen"
        />
        <SidebarItem
          icon={<Folder2 size="18" color="#7988A9" />}
          text="Document Management"
        />
        <SidebarItem
          icon={<People size="18" color="#7988A9" />}
          text="Patient Information"
        />
        <SidebarItem icon={<Note1 size="18" color="#7988A9" />} text="Agenda" />
        <SidebarItem
          icon={<Document size="18" color="#7988A9" />}
          text="My Department"
          items={[
            { text: "News" },
            { text: "Members" },
            { text: "To - Do", selected: true },
            { text: "Form Task" },
            { text: "Agenda" },
            { text: "Follow Up System" },
            { text: "Group Settings", more: true },
          ]}
        />
        <SidebarItem
          icon={<Call size="18" color="#7988A9" />}
          text="Phone Numbers"
        />
        <SidebarItem
          icon={<TaskSquare size="18" color="#7988A9" />}
          text="My To Do Protocols"
        />
        <SidebarItem
          icon={<NotificationBing size="18" color="#7988A9" />}
          text="My Notifications"
        />
        <SidebarItem
          icon={<MenuBoard size="18" color="#7988A9" />}
          text="Knowledge Base"
        />
        <SidebarItem
          icon={<MessageEdit size="18" color="#7988A9" />}
          text="Super Admin"
        />
        <SidebarItem
          icon={<Edit size="18" color="#7988A9" />}
          text="Admin"
          items={[
            { text: "Agenda" },
            { text: "News" },
            { text: "Poll" },
            { text: "Department Rules" },
            { text: "Follow Up System" },
          ]}
        />
      </Stack>
      <Box p="30px">
        <Box
          border="1px solid"
          borderColor="#CDD6E9"
          borderRadius="10px"
          backgroundColor="#F7F7F7"
          py="2.5"
          px="3.5"
        >
          <Flex
            as="div"
            borderRadius="6px"
            backgroundColor="white"
            py="5px"
            px="10px"
            align="center"
            justify="space-between"
            mb="2.5"
            cursor="pointer"
          >
            <Flex as="div" align="center" gap="2.5">
              <Image src="/flag.svg" alt="flag" />
              <Text
                color="#6C7278"
                fontWeight="600"
                fontSize="12px"
                lineHeight="140%"
              >
                English
              </Text>
            </Flex>
            <ArrowDown2 size="14" color="#464B50" />
          </Flex>
          <Flex
            as="div"
            borderRadius="6px"
            backgroundColor="white"
            py="5px"
            px="10px"
            align="center"
            justify="space-between"
          >
            <Text
              color="#6C7278"
              fontWeight="500"
              fontSize="12px"
              lineHeight="140%"
            >
              Dark Mode
            </Text>
            <Switch.Root disabled>
              <Switch.HiddenInput />
              <Switch.Control />
            </Switch.Root>
          </Flex>
        </Box>
      </Box>
    </Flex>
  );
};

export default Sidebar;
