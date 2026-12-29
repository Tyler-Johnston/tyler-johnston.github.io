import {
  Container,
  Title,
  Text,
  Button,
  Group,
  Stack,
  SimpleGrid,
  Box,
  Image,
} from '@mantine/core';
import { IconArrowRight, IconMail } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { roles } from '../data/experience';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/ui/ProjectCard';
import { TextLink } from '../components/ui/TextLink';
import { headshot } from '../data/imageAssets';

const quickFacts = [
  { label: 'Based in', value: 'Porto', detail: 'Portugal' },
  { label: 'Works with', value: 'C#, TypeScript', detail: 'React, Angular, SQL' },
  { label: 'Studying', value: 'MSc at NOVA IMS', detail: 'Finishing Jul 2027' },
  { label: 'Languages', value: 'English (native)', detail: 'Portuguese (B1)' },
];
const featuredProjects = projects.filter((project) => project.featured);
const recentRoles = roles.slice(0, 3);

export function Landing() {
  return (
    <Box>
      <Box pt={{ base: 48, md: 72 }} pb={48}>
        <Container size="lg">
          <Box
            className="landing-hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.1fr) minmax(380px, 0.9fr)',
              gap: '52px',
              alignItems: 'stretch',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  height: '100%',
                  maxWidth: 720,
                }}
              >
                <Stack gap="lg">
                  <Title
                    order={1}
                    className="landing-hero-title"
                    style={{
                      fontSize: 'clamp(2rem, 3.6vw, 3.1rem)',
                      lineHeight: 1.12,
                    }}
                  >
                    I build production software, data tools, and games.
                  </Title>

                  <Text size="lg" c="dimmed" maw={720} lh={1.8}>
                    I’m Tyler Johnston, a back-end engineer at WPP Enterprise Solutions, working mostly
                    with Shopify. Before that, I built workflow applications for aerospace and
                    steel-manufacturing teams.
                  </Text>

                  <Group gap="sm" wrap="wrap">
                    <Button
                      component={Link}
                      to="/projects"
                      size="md"
                      rightSection={<IconArrowRight size={16} />}
                    >
                      See Projects
                    </Button>
                    <Button
                      component="a"
                      href="/cv.pdf"
                      target="_blank"
                      size="md"
                      variant="outline"
                    >
                      Download CV
                    </Button>
                    <Button
                      component="a"
                      href="mailto:contact.tylerjohnston@proton.me"
                      size="md"
                      variant="outline"
                      leftSection={<IconMail size={16} />}
                    >
                      Email me
                    </Button>
                  </Group>
                </Stack>
              </div>
            </div>

            <div>
              <Box
                className="landing-hero-image"
                style={{
                  padding: '16px',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                }}
              >
                <Box
                  style={{
                    overflow: 'hidden',
                    border: '1px solid var(--line)',
                  }}
                >
                  <Image
                    src={headshot}
                    alt="Tyler Johnston"
                    // Reserves the photo's space so the centred copy doesn't jump when it loads.
                    style={{ aspectRatio: '4 / 5' }}
                    fallbackSrc="https://placehold.co/600x720/181c26/3e7cb1?text=Tyler+Johnston"
                  />
                </Box>
              </Box>
            </div>
          </Box>

          <dl className="landing-facts" aria-label="Quick facts">
            {quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
                <dd className="landing-facts-detail">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Box>

      <Container size="lg" component="section" pb={{ base: 72, md: 96 }}>
        <div className="section-heading">
          <Title order={2}>Featured projects</Title>
          <TextLink to="/projects">All projects</TextLink>
        </div>
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} large />
          ))}
        </SimpleGrid>
      </Container>

      <Container size="lg" component="section" pb={{ base: 24, md: 48 }}>
        <div className="section-heading">
          <Title order={2}>Experience</Title>
          <TextLink to="/experience">Full experience</TextLink>
        </div>
        <ul className="role-list">
          {recentRoles.map((role) => (
            <li key={role.id}>
              <Link to="/experience" state={{ scrollTo: role.id }} className="role-row">
                <span className="role-row-period">{role.period}</span>
                <span className="mono-title">{role.title}</span>
                <span className="role-row-org">{role.organization}</span>
                <IconArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Box>
  );
}
