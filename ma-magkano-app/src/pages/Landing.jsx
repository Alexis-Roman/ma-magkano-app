import { Flex, Box, Text } from "@chakra-ui/react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Landing() {
    return (
        <Flex direction="column" minH="100vh">
            <Box position="relative" zIndex={1}>
                <Navbar />
            </Box>

            {/* EVERYTHING BELOW NAVBAR */}
            <Flex flex="1" overflow="hidden">
                {/* SIDEBAR */}
                <Box
                    display={{ base: "none", md: "block" }}
                    w="250px"
                    bg="gray.200"
                    overflow="hidden"    
                    flexShrink={0}
                >
                    <Sidebar />
                </Box>

                {/* MAIN CONTENT AREA */}
                <Box flex="1" p={4} overflowY="auto" >
                    <Text>
                        Welcome to the Landing Page!
                    </Text>
                </Box>

            </Flex>
        </Flex>
    );
}