import { useMemo, useState } from 'react';
import { Button, Container, Group, SimpleGrid, Stack, Tabs, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { categoryLabels, projects, ProjectCategory } from '../data/projects';
import { ProjectCard } from '../components/ui/ProjectCard';

type ProjectTab = 'all' | 'archive' | ProjectCategory;

const tabValues: Array<'all' | ProjectCategory> = ['all', 'webDev', 'gameDev', 'dataAnalytics', 'machineLearning'];
const archiveOrder = ['cartpole-rl', 'lunar-lander', 'customer-behavior', 'maze-game'];

// Manual strength ranking (proudest work first within each category); featured projects
// are pinned ahead of this via the featured sort key below.
const projectOrder = [
  'flashcard-dungeon',
  'parallax-poker',
  'vinyl-tracker',
  'aws-widget-requests',
  'multiplayer-snake',
  'absentee-analysis',
  'utah-job-market',
  'beehive-weight',
  'facial-expression',
];

export function Projects() {
  const [activeTab, setActiveTab] = useState<ProjectTab>('all');

  const orderedProjects = useMemo(
    () =>
      projects
        .filter((project) => !project.archived)
        .sort((a, b) => {
          const featuredDiff = Number(!!b.featured) - Number(!!a.featured);
          return featuredDiff !== 0 ? featuredDiff : projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id);
        }),
    [],
  );

  const archivedProjects = useMemo(
    () => projects
      .filter((project) => project.archived)
      .sort((a, b) => archiveOrder.indexOf(a.id) - archiveOrder.indexOf(b.id)),
    [],
  );

  const filtered = activeTab === 'archive'
    ? archivedProjects
    : activeTab === 'all'
      ? orderedProjects
      : orderedProjects.filter((project) => project.category === activeTab);

  return (
    <Container size="lg" py={60}>
      <Stack gap={4} mb={36}>
        <Title order={1} className="page-title">
          Selected projects
        </Title>
      </Stack>

      <Tabs unstyled value={activeTab} onChange={(v) => setActiveTab((v as ProjectTab) ?? 'all')}>
        <Tabs.List className="projects-tabs" aria-label="Filter projects">
          {tabValues.map((tab) => (
            <Tabs.Tab key={tab} value={tab} className="site-button projects-tab">
              {tab === 'all' ? 'All' : categoryLabels[tab]}
            </Tabs.Tab>
          ))}
          <Tabs.Tab value="archive" className="site-button projects-tab projects-tab-archive">
            Archive
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </SimpleGrid>

      <Group justify="center" mt={48}>
        <Button
          component={Link}
          to="/experience"
          variant="outline"
          rightSection={<IconArrowRight size={16} />}
        >
          See Experience
        </Button>
      </Group>
    </Container>
  );
}
