import { Anchor, Box, Button, Container, Group, Image, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { IconArrowLeft, IconBriefcase, IconDownload, IconMail } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { grad } from '../data/imageAssets';
import { skillGroups } from '../data/experience';

const education = [
  {
    school: 'NOVA IMS',
    url: 'https://www.novaims.unl.pt/',
    location: 'Lisbon, Portugal',
    degree: 'M.S. Information Management, Business Intelligence',
    detail: 'Currently enrolled, expected July 2027',
  },
  {
    school: 'Utah State University',
    url: 'https://www.usu.edu/',
    location: 'Logan, Utah, USA',
    degree: 'B.S. Computer Science, Mathematics minor',
    detail: 'Magna Cum Laude, GPA 3.92 / 4.00, Presidential Scholarship',
  },
];

export function About() {
  return (
    <Container size="lg" py={60}>
      <Title order={1} className="page-title" mb={{ base: 28, md: 52 }}>
        About me
      </Title>

      <SimpleGrid
        cols={{ base: 1, md: 2 }}
        spacing={{ base: 28, md: 56 }}
        mb={{ base: 64, md: 88 }}
        style={{ alignItems: 'start' }}
      >
        <Stack gap="lg">
          <Text size="xl" lh={1.6}>
            I’m a back-end engineer from Nashville, now living in Porto, Portugal.
          </Text>
          <Text lh={1.8} c="dimmed">
            I work at WPP Enterprise Solutions, mostly with Shopify for an e-commerce client. I’m also
            finishing an MSc in Information Management at NOVA IMS, specializing in Business
            Intelligence.
          </Text>
          <Text lh={1.8} c="dimmed">
            Before that, I built workflow applications for aerospace and steel-manufacturing teams,
            worked on computer vision research, and helped teach C++ at Utah State. Outside of work, I
            build learning tools and games like{' '}
            <Link to="/projects/flashcard-dungeon" className="inline-link">Flashcard Dungeon</Link> and{' '}
            <Link to="/projects/parallax-poker" className="inline-link">Parallax Poker</Link>.
          </Text>
          <Group gap="sm" mt={4}>
            <Button component="a" href="/cv.pdf" target="_blank" leftSection={<IconDownload size={16} />}>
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
            <Button
              component="a"
              href="mailto:contact.tylerjohnston@proton.me"
              variant="outline"
              leftSection={<IconMail size={16} />}
            >
              Email me
            </Button>
          </Group>
        </Stack>

        <Box
          className="about-photo"
          p={{ base: 8, md: 16 }}
          style={{ border: '1px solid var(--line)', background: 'var(--surface)' }}
        >
          <Image
            src={grad}
            alt="Tyler Johnston at Utah State University in cap and gown"
            style={{ border: '1px solid var(--line)', aspectRatio: '3 / 2' }}
            fallbackSrc="https://placehold.co/600x720/181c26/3e7cb1?text=Tyler+Johnston"
          />
        </Box>
      </SimpleGrid>

      <Box component="section" mb={{ base: 64, md: 88 }}>
        <div className="section-heading">
          <Title order={2}>Skills and certifications</Title>
        </div>
        <dl className="detail-list">
          {skillGroups.map((group) => (
            <div key={group.title} className="detail-row">
              <dt>{group.title}</dt>
              <dd>
                <ul className="skill-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Box>

      <Box component="section">
        <div className="section-heading">
          <Title order={2}>Academic background</Title>
        </div>
        <dl className="detail-list">
          {education.map((entry) => (
            <div key={entry.school} className="detail-row">
              <dt>
                <Anchor href={entry.url} target="_blank" rel="noopener noreferrer" inherit c="inherit">
                  {entry.school}
                </Anchor>
                <br />
                {entry.location}
              </dt>
              <dd>
                <Text className="mono-title" lh={1.5} mb={4}>
                  {entry.degree}
                </Text>
                <Text size="sm" c="dimmed">
                  {entry.detail}
                </Text>
              </dd>
            </div>
          ))}
        </dl>
      </Box>

      <Group justify="center" mt={48}>
        <Button component={Link} to="/" variant="outline" leftSection={<IconArrowLeft size={16} />}>
          Back to Home
        </Button>
      </Group>
    </Container>
  );
}
