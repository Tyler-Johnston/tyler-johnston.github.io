import { renderLazyImage } from './lazyImage';
import { Card, Image, Text, Group, Stack } from '@mantine/core';
import { Project } from '../../data/projects';
import { TextLink } from './TextLink';

interface ProjectCardProps {
  project: Project;
  /** Taller image for the home page, where every project shown is a featured one. */
  large?: boolean;
}

export function ProjectCard({ project, large = false }: ProjectCardProps) {
  return (
    <Card
      h="100%"
      style={{
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid var(--line)',
        background: 'var(--surface)',
      }}
      className="project-card"
    >
      {project.imageUrl && (
        <Card.Section>
          <Image
            src={project.imageUrl}
            h={large ? { base: 210, sm: 240, md: 310 } : 180}
            alt={project.title}
            renderRoot={renderLazyImage}
            fallbackSrc="https://placehold.co/400x180/181c26/3e7cb1?text=Project"
            style={{ objectPosition: project.imagePosition ?? 'center' }}
          />
        </Card.Section>
      )}

      <Stack gap="sm" mt="md" style={{ flex: 1 }}>
        <Group justify="space-between" align="baseline" gap="xs" wrap="nowrap">
          <Text className="mono-title" size={large ? 'xl' : 'md'} lh={1.3}>
            {project.title}
          </Text>
          {project.featured && !large && <span className="featured-label">Featured</span>}
        </Group>
        <Text size={large ? 'md' : 'sm'} c="dimmed" lh={1.65} style={{ flex: 1 }}>
          {project.description}
        </Text>
        <Group component="ul" className="tech-list" gap="4px 14px">
          {project.techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </Group>
        <Group gap="lg" mt={4}>
          {project.projectUrl && <TextLink to={project.projectUrl}>View project</TextLink>}
          {project.liveUrl && <TextLink to={project.liveUrl}>Live site</TextLink>}
        </Group>
      </Stack>
    </Card>
  );
}
