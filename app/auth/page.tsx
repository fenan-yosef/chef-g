"use client"

import { useState } from "react"
import {
  Box,
  Button,
  Card,
  CardBody,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  VStack,
  useToast,
  Divider,
} from "@chakra-ui/react"
import { signUp, signIn } from "@/actions/auth"
import { useRouter } from "next/navigation"

export default function AuthPage() {
  const toast = useToast()
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)

  const onSignUp = async () => {
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append("email", email)
      formData.append("password", password)
      formData.append("name", name)
      const result = await signUp(formData)
      if (result.success) {
        toast({ status: "success", title: result.message })
        router.push("/")
      } else {
        toast({ status: "error", title: "Sign up failed", description: result.message })
      }
    } catch (e: any) {
      toast({ status: "error", title: "Sign up failed", description: e?.message ?? "Try again" })
    } finally {
      setLoading(false)
    }
  }

  const onSignIn = async () => {
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append("email", email)
      formData.append("password", password)
      const result = await signIn(formData)
      if (result.success) {
        toast({ status: "success", title: result.message })
        router.push("/")
      } else {
        toast({ status: "error", title: "Sign in failed", description: result.message })
      }
    } catch (e: any) {
      toast({ status: "error", title: "Sign in failed", description: e?.message ?? "Try again" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box maxW="480px" mx="auto" px={4} py={8}>
      <Card>
        <CardBody>
          <VStack align="stretch" spacing={4}>
            <Heading size="md">Welcome to Sweet Crumbs</Heading>
            <Tabs isFitted>
              <TabList>
                <Tab>Sign In</Tab>
                <Tab>Sign Up</Tab>
              </TabList>
              <TabPanels>
                <TabPanel>
                  <VStack align="stretch" spacing={4}>
                    <FormControl>
                      <FormLabel>Email</FormLabel>
                      <Input name="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Password</FormLabel>
                      <Input name="password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
                    </FormControl>
                    <Button colorScheme="brand" onClick={onSignIn} isLoading={loading}>
                      Sign In
                    </Button>
                  </VStack>
                </TabPanel>
                <TabPanel>
                  <VStack align="stretch" spacing={4}>
                    <FormControl>
                      <FormLabel>Name</FormLabel>
                      <Input name="name" value={name} onChange={(e) => setName(e.target.value)} />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Email</FormLabel>
                      <Input name="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
                    </FormControl>
                    <FormControl>
                      <FormLabel>Password</FormLabel>
                      <Input name="password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
                    </FormControl>
                    <Button colorScheme="brand" onClick={onSignUp} isLoading={loading}>
                      Create Account
                    </Button>
                  </VStack>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </VStack>
        </CardBody>
      </Card>
    </Box>
  )
}
