import {
  Group,
  Burger,
  Drawer,
  Stack,
  Text,
  Box,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { NavLink } from 'react-router-dom';
import classes from './Navbar.module.css';

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const [drawerOpen, { open, close }] = useDisclosure(false);

  const navLinks = links.map((link) => (
    <NavLink
      key={link.href}
      to={link.href}
      end={link.href === '/'}
      className={({ isActive }) =>
        `${classes.link} ${isActive ? classes.linkActive : ''}`
      }
      onClick={close}
    >
      {link.label}
    </NavLink>
  ));

  return (
    <>
      <Box component="header" className={classes.header}>
        <div className={classes.inner}>
          <NavLink to="/" className={classes.logo}>
            <Text className="mono-title" size="lg">
              Tyler Johnston
            </Text>
          </NavLink>

          <Group gap="xs" visibleFrom="sm">
            <nav className={classes.navLinks}>{navLinks}</nav>
          </Group>

          <Group hiddenFrom="sm">
            <Burger
              opened={drawerOpen}
              onClick={open}
              size="sm"
              aria-label="Open navigation"
            />
          </Group>
        </div>
      </Box>

      <Drawer
        opened={drawerOpen}
        onClose={close}
        title={
          <Text className="mono-title">
            Tyler Johnston
          </Text>
        }
        position="right"
        size="xs"
        overlayProps={{ backgroundOpacity: 0.4, blur: 4 }}
      >
        <Stack gap="xs" mt="md">
          {navLinks}
        </Stack>
      </Drawer>
    </>
  );
}
