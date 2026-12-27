import {
  Container,
  Title,
  Text,
  Group,
  Stack,
  SimpleGrid,
  Button,
  Box,
  Image,
  Anchor,
} from '@mantine/core';
import {
  IconArrowLeft,
  IconBriefcase,
  IconDownload,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { grad, usuLogo, novaImsLogo } from '../data/imageAssets';
import { skillGroups } from '../data/experience';
import { TechBadge } from '../components/ui/TechBadge';

export function About() {
  return (
    <Container size="lg" py={60}>
      <Stack gap={12} mb={52}>
        <Title order={1} className="page-title">
          Tyler Johnston
        </Title>
      </Stack>

      <Box className="about-photo-mobile" mb={24}>
        <Box
          p={{ base: 8, md: 16 }}
          style={{
            border: '1px solid var(--line)',
            background: 'var(--surface)',
          }}
        >
          <Box style={{ overflow: 'hidden', border: '1px solid var(--line)' }}>
            <Image
              src={grad}
              alt="Tyler Johnston at Utah State University in cap and gown"
              fallbackSrc="https://placehold.co/600x720/181c26/3e7cb1?text=Tyler+Johnston"
            />
          </Box>
        </Box>
      </Box>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={56} mb={72} style={{ alignItems: 'start' }}>
        <Stack gap="lg">
          <Text size="md" lh={1.85} c="dimmed">
            I’m a developer from Nashville, now based in Portugal, interested in building thoughtful
            software at the intersection of technology, data, and everyday learning.
          </Text>

          <Text size="md" lh={1.85} c="dimmed">
            I’m currently an Associate Back-End Engineer at WPP Enterprise Solutions, working mostly
            with Shopify for an e-commerce client. Alongside my role, I’m pursuing an MSc in Information Management at NOVA IMS, specializing in Business
            Intelligence.
          </Text>

          <Text size="md" lh={1.85} c="dimmed">
            My path has taken me through web development, research, teaching, and applied data work.
            I enjoy taking software from an early idea through implementation, testing, and the details
            that make it dependable in production.
          </Text>
          <Group gap="sm" wrap="wrap" mt={4}>
            <Button
              component="a"
              href="/cv.pdf"
              target="_blank"
              leftSection={<IconDownload size={16} />}
            >
              Download CV
            </Button>
            <Button
              component={Link}
              to="/experience"
              variant="outline"
              leftSection={<IconBriefcase size={16} />}
            >
              View Experience
            </Button>
          </Group>

          <Group gap="xs" mt={2}>
            <Anchor href="https://github.com/tyler-johnston" target="_blank" rel="noopener noreferrer" c="dimmed">
              <IconBrandGithub size={20} />
            </Anchor>
            <Anchor href="https://linkedin.com/in/tylerjohnstonn" target="_blank" rel="noopener noreferrer" c="dimmed">
              <IconBrandLinkedin size={20} />
            </Anchor>
            <Anchor href="mailto:contact.tylerjohnston@proton.me" c="dimmed">
              <IconMail size={20} />
            </Anchor>
          </Group>
        </Stack>

        <Box className="about-photo-desktop">
          <Box
            p={{ base: 8, md: 16 }}
            style={{
              border: '1px solid var(--line)',
              background: 'var(--surface)',
            }}
          >
            <Box style={{ overflow: 'hidden', border: '1px solid var(--line)' }}>
              <Image
                src={grad}
                alt="Tyler Johnston at Utah State University in cap and gown"
                fallbackSrc="https://placehold.co/600x720/181c26/3e7cb1?text=Tyler+Johnston"
              />
            </Box>
          </Box>
        </Box>
      </SimpleGrid>

      <Stack gap={4} mb={22}>
        <Title order={2}>
          Skills and certifications
        </Title>
      </Stack>

      <Box
        mb={56}
        py={4}
        style={{
          borderTop: '1px solid var(--line)',
        }}
      >
        <SimpleGrid className="about-skills-grid" cols={2} spacing={0}>
          {skillGroups.map((group) => (
            <Stack key={group.title} gap="sm" py={18}>
              <Text size="sm" c="dimmed">
                {group.title}
              </Text>
              <Group gap={6} wrap="wrap">
                {group.items.map((item) => (
                  <TechBadge key={item} label={item} size="lg" />
                ))}
              </Group>
            </Stack>
          ))}
        </SimpleGrid>
      </Box>

      <Stack gap={4} mb={22}>
        <Title order={2}>
          Academic background
        </Title>
      </Stack>

      <Box
        mb={56}
        style={{
          borderTop: '1px solid var(--line)',
        }}
      >
        <Stack gap={0}>
          <Box className="about-row" py={22} style={{ borderBottom: '1px solid var(--line)' }}>
            <Group className="about-row-inner" align="flex-start" gap={28} wrap="nowrap">
              <Anchor
                href="https://www.novaims.unl.pt/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit NOVA IMS website"
                style={{ display: 'block' }}
              >
                <Box
                  className="about-row-label"
                  style={{
                    minWidth: 150,
                    width: 150,
                    height: 88,
                    background: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 14,
                    flex: '0 0 auto',
                  }}
                >
                  <Image
                    src={novaImsLogo}
                    alt="Nova IMS logo"
                    style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto' }}
                  />
                </Box>
              </Anchor>
              <Stack className="about-row-content" gap={6}>
                <Title order={3} style={{ fontSize: 'clamp(1.15rem, 2vw, 1.35rem)' }}>
                  NOVA IMS
                </Title>
                <Text size="sm" c="dimmed">
                  Lisbon, Portugal
                </Text>
                <Text size="md" c="dimmed" lh={1.7}>
                  M.S. Information Management, Business Intelligence
                </Text>
                <Text size="sm" c="dimmed">
                  Currently enrolled, expected July 2027
                </Text>
              </Stack>
            </Group>
          </Box>

          <Box className="about-row" py={22}>
            <Group className="about-row-inner" align="flex-start" gap={28} wrap="nowrap">
              <Anchor
                href="https://www.usu.edu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Utah State University website"
                style={{ display: 'block' }}
              >
                <Box
                  className="about-row-label"
                  style={{
                    minWidth: 150,
                    width: 150,
                    height: 88,
                    background: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 14,
                    flex: '0 0 auto',
                  }}
                >
                  <Image
                    src={usuLogo}
                    alt="Utah State University logo"
                    style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto' }}
                  />
                </Box>
              </Anchor>
              <Stack className="about-row-content" gap={6}>
                <Title order={3} style={{ fontSize: 'clamp(1.15rem, 2vw, 1.35rem)' }}>
                  Utah State University
                </Title>
                <Text size="sm" c="dimmed">
                  Logan, Utah, USA
                </Text>
                <Text size="md" c="dimmed" lh={1.7}>
                  B.S. Computer Science, Mathematics minor
                </Text>
                <Text size="sm" c="dimmed">
                  Magna Cum Laude, GPA 3.92 / 4.00, Presidential Scholarship
                </Text>
              </Stack>
            </Group>
          </Box>
        </Stack>
      </Box>

      <Group justify="center" mt={48}>
        <Button
          component={Link}
          to="/"
          variant="outline"
          leftSection={<IconArrowLeft size={16} />}
        >
          Back to Home
        </Button>
      </Group>
    </Container>
  );
}
