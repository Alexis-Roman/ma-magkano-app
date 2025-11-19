import { Box, Text } from "@chakra-ui/react";

export default function Sidebar() {
  return (
    <Box
      w="250px"
      bg="gray.200"
      overflow="hidden"
      p={4}
    >
      <Text fontWeight="bold" color="black">
        Sidebar
      </Text>
    </Box>
  );
}
