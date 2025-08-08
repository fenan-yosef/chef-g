"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Box, Flex, HStack, Button, IconButton, Heading, Spacer, Avatar, Menu, MenuButton, MenuList, MenuItem, Badge } from "@chakra-ui/react"
import { ShoppingBag, User, LogOut, Shield } from 'lucide-react'
import { useAuth } from "./auth-provider"

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Button as={Link} href={href} variant={active ? "solid" : "ghost"} colorScheme="brand" size="sm">
      {children}
    </Button>
  )
}

export default function Navbar() {
  const { user, isAdmin, signOutUser, profile } = useAuth() // Removed loading
  return (
    <Box as="header" borderBottom="1px solid" borderColor="gray.200" bg="white" position="sticky" top={0} zIndex={10}>
      <Flex maxW="1200px" mx="auto" py={3} px={4} align="center" gap={3}>
        <HStack spacing={3}>
          <IconButton aria-label="Cart" icon={<ShoppingBag size={18} />} variant="ghost" colorScheme="brand" as={Link} href="/" />
          <Heading size="md">Sweet Crumbs</Heading>
          <Badge colorScheme="yellow" variant="subtle">
            Cakes &amp; Pastries
          </Badge>
        </HStack>
        <Spacer />
        <HStack spacing={2} display={{ base: "none", md: "flex" }}>
          <NavLink href="/">Home</NavLink>
          <NavLink href="/account">My Orders</NavLink>
          {isAdmin && (
            <Button as={Link} href="/admin" size="sm" leftIcon={<Shield size={16} />} colorScheme="brand" variant="outline">
              Admin
            </Button>
          )}
        </HStack>
        <Spacer display={{ base: "none", md: "block" }} />
        {!user ? (
          <Button as={Link} href="/auth" size="sm" leftIcon={<User size={16} />} colorScheme="brand">
            Sign in
          </Button>
        ) : (
          <Menu>
            <MenuButton as={Button} size="sm" variant="ghost" leftIcon={<Avatar size="xs" name={user.displayName ?? user.email ?? "User"} />}>
              {user.displayName ?? user.email}
            </MenuButton>
            <MenuList>
              <MenuItem as={Link} href="/account">
                Account
              </MenuItem>
              {isAdmin && (
                <MenuItem as={Link} href="/admin" icon={<Shield size={16} />}>
                  Admin
                </MenuItem>
              )}
              <MenuItem onClick={signOutUser} icon={<LogOut size={16} />}>
                Sign out
              </MenuItem>
            </MenuList>
          </Menu>
        )}
      </Flex>
    </Box>
  )
}
