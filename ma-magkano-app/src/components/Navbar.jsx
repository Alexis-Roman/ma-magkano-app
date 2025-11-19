import { Flex, Box, Button, HStack, Text } from "@chakra-ui/react";
import SearchBar from "./SearchBar.jsx"

export default function Navbar() {
  return (
    <Flex 
      w="full"
      h="60px"
      bg="black"
      color="gray.800"
      align="center"
      justify="space-between"
      px={10}
      py={1}
      boxShadow="md"
      flexShrink={0}
    >
      {/* LOGO */}
      <Flex>
        {/* BOX THAT FORMS AS A SQUARE */}
        <Box 
          py={3}
          px={5}
          bg="white"
          rounded="15px"
        >
          <Text fontWeight="bold">
            R
          </Text>
        </Box>
      </Flex>

      <Flex>
        <SearchBar />
      </Flex>


      <HStack> 
        <Box p={4}>
          <Button colorScheme="blue" rounded="10px">Admin</Button>
        </Box>
      </HStack>
    </Flex>
  );
}