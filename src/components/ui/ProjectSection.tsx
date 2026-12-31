import { Box, Flex, Group, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';

/** One titled part of a project page, with a line above it. */
export function ProjectSection({ title, intro, icon, children }: { title: string; intro: string; icon?: string; children: ReactNode }) {
  return (
    <Box component="section" style={{ borderTop: '1px solid var(--line)' }} pt={56} mb={64}>
      <Stack gap={12} mb={36}>
        <div className="section-heading" style={{ marginBottom: 0 }}>
          <Group gap={14} wrap="nowrap">
            {icon && <img src={icon} alt="" width={32} height={32} style={{ flex: 'none', imageRendering: 'pixelated' }} />}
            <Title order={2}>{title}</Title>
          </Group>
        </div>
        <Text c="dimmed" maw={720} lh={1.7}>
          {intro}
        </Text>
      </Stack>
      {children}
    </Box>
  );
}

/** Short points in two columns, each beside its icon. */
export function ProjectOverview({ items }: { items: { icon: ReactNode; name: string; text: string }[] }) {
  return (
    <SimpleGrid component="ul" cols={{ base: 1, sm: 2 }} spacing={48} verticalSpacing={32} m={0} p={0} style={{ listStyle: 'none', alignItems: 'start' }}>
      {items.map((item) => (
        <Flex component="li" key={item.name} gap={18} align="center">
          {item.icon}
          <div>
            <Text className="mono-title" size="lg" lh={1.3} mb={6}>
              {item.name}
            </Text>
            <Text size="sm" c="dimmed" lh={1.7}>
              {item.text}
            </Text>
          </div>
        </Flex>
      ))}
    </SimpleGrid>
  );
}

export function TechLine({ items }: { items: string[] }) {
  return (
    <Group component="ul" className="tech-list" gap="4px 16px" style={{ fontSize: 14 }}>
      {items.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </Group>
  );
}

/** Tells visitors the project is unfinished, and what is planned. */
export function WorkInProgress({ children }: { children: ReactNode }) {
  return (
    <Box p="md" maw={720} style={{ border: '1px solid var(--highlight)', background: 'var(--surface)' }}>
      <Text className="mono-title" c="var(--highlight)" lh={1.3} mb={6}>
        Work in progress
      </Text>
      <Text size="sm" lh={1.7}>
        {children}
      </Text>
    </Box>
  );
}
