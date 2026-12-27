import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  Container,
  Flex,
  Group,
  List,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { Link, useLocation } from 'react-router-dom';
import { IconArrowRight, IconBriefcase, IconCircleCheck } from '@tabler/icons-react';
import { roles } from '../data/experience';
import { TechBadge } from '../components/ui/TechBadge';

export function Experience() {
  const location = useLocation();
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!scrollTo) return;
    const el = document.getElementById(scrollTo);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setHighlightedId(scrollTo);
        setTimeout(() => setHighlightedId(null), 1800);
      }, 100);
    }
  }, [location.state]);

  return (
    <Container size="lg" py={60}>
      <Stack gap={4} mb={40}>
        <Title order={1} className="page-title">
          Career timeline
        </Title>
      </Stack>

      <Stack gap={0}>
        {roles.map((role, i) => (
          <Box
            key={role.id}
            id={role.id}
            mb={i < roles.length - 1 ? 'xl' : 0}
            style={{ display: 'flex' }}
          >
            {/* Icon centered on its card, with a line on each side joining it to its neighbors.
                Hidden on phones, where the cards need the full width. */}
            <Box
              visibleFrom="sm"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: '0 0 40px' }}
            >
              <Box style={{ width: 2, flex: 1, background: i > 0 ? 'var(--line)' : undefined }} />
              <ThemeIcon color="accent" variant="light" size="md" radius="xl">
                <IconBriefcase size={14} />
              </ThemeIcon>
              <Box
                style={{
                  width: 2,
                  flex: 1,
                  background: i < roles.length - 1 ? 'var(--line)' : undefined,
                  // Reach across the space between cards to the next role's line.
                  marginBottom: i < roles.length - 1 ? 'calc(-1 * var(--mantine-spacing-xl))' : 0,
                }}
              />
            </Box>

            <Card
              ml={{ base: 0, sm: 'md' }}
              className={highlightedId === role.id ? 'role-highlighted' : undefined}
              style={{
                flex: 1,
                minWidth: 0,
                border: '1px solid var(--line)',
                background: 'var(--surface)',
              }}
            >
              <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
                <Stack gap="sm">
                  <Box>
                    <Flex
                      direction={{ base: 'column', sm: 'row' }}
                      align={{ base: 'flex-start', sm: 'center' }}
                      justify="space-between"
                      wrap="wrap"
                      gap="xs"
                    >
                      <Text className="mono-title" size="lg">
                        {role.title}
                      </Text>
                      <Text size="xs" c="dimmed" fw={500}>
                        {role.period}
                      </Text>
                    </Flex>
                    <Text c="accent" size="sm" fw={600}>
                      {role.organization}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {role.location}
                    </Text>
                  </Box>

                  {role.description.map((para) => (
                    <Text key={para} size="sm" c="dimmed" lh={1.7}>
                      {para}
                    </Text>
                  ))}

                  <Group gap={6} wrap="wrap" mt={4}>
                    {role.techStack.map((tech) => (
                      <TechBadge key={tech} label={tech} size="lg" />
                    ))}
                  </Group>
                </Stack>

                <Stack gap="sm">
                  <Text fw={600} size="sm">
                    Key contributions
                  </Text>
                  <List
                    spacing={6}
                    icon={
                      <ThemeIcon color="accent" variant="light" size="xs" radius="xl">
                        <IconCircleCheck size={10} />
                      </ThemeIcon>
                    }
                  >
                    {role.highlights.map((h) => (
                      <List.Item key={h}>
                        <Text size="sm" c="dimmed" lh={1.55}>
                          {h}
                        </Text>
                      </List.Item>
                    ))}
                  </List>
                </Stack>
              </SimpleGrid>
            </Card>
          </Box>
        ))}
      </Stack>

      <Group justify="center" mt={48}>
        <Button
          component={Link}
          to="/about"
          variant="outline"
          rightSection={<IconArrowRight size={16} />}
        >
          See About Me
        </Button>
      </Group>
    </Container>
  );
}
