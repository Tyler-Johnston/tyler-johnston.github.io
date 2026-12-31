import { useState, type ReactNode } from 'react';
import { Box, Button, Container, Group, Image, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import {
  IconArrowLeft,
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
  IconBarrierBlock,
  IconCircles,
  IconClockShield,
  IconPlugConnectedX,
  IconSkull,
  IconTestPipe,
  IconTrophy,
  IconUsers,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { msBurst, msGameOver, msGameplay, msGameplayClip, msMenu } from '../../data/imageAssets';
import { projects } from '../../data/projects';
import { ClipErrorBoundary } from '../../components/ui/ClipErrorBoundary';
import { LagDemo } from '../../components/ui/LagDemo';
import { LoopingClip } from '../../components/ui/LoopingClip';
import { PartsBanner } from '../../components/ui/PartsBanner';
import { ProjectOverview, ProjectSection, TechLine } from '../../components/ui/ProjectSection';
import { ZoomableProjectImage } from '../../components/ui/ZoomableProjectImage';

// The same tags as the project card.
const techStack = projects.find((project) => project.id === 'multiplayer-snake')?.techStack ?? [];

const RATIO = '1300 / 750';
const FALLBACK = 'https://placehold.co/1300x750/181c26/3e7cb1?text=Multiplayer+Snake';

const pointIcon = { size: 40, stroke: 1.5, color: 'var(--highlight)', style: { flex: 'none' }, 'aria-hidden': true } as const;

const overview = [
  { icon: <IconCircles {...pointIcon} />, name: 'Eat', text: 'Every orb makes you longer. Eat several in a row and the sound climbs a scale.' },
  { icon: <IconBarrierBlock {...pointIcon} />, name: 'Block', text: 'Your body is a wall to everyone else. Get another snake to run into it and the kill is yours.' },
  { icon: <IconSkull {...pointIcon} />, name: 'Burst', text: 'Hit a wall or another snake and you turn into orbs for whoever gets there first.' },
  { icon: <IconTrophy {...pointIcon} />, name: 'Lead', text: 'A live leaderboard shows who is ahead. Press Enter to jump back in and take it.' },
];

const shots = [
  { src: msBurst, alt: 'A green snake bursting into orbs', text: 'A crash bursts the whole snake, and leaves orbs along its body.' },
  { src: msMenu, alt: 'The main menu', text: 'Menus use the same pixel font and panels as the rest of the game.' },
  { src: msGameOver, alt: 'The game over screen', text: 'Your results, with your best place on the leaderboard.' },
];

const clientJobs = ['Reads your keys or mouse', 'Moves your own snake right away', 'Draws the arena and plays the sound'];
const serverJobs = ['Checks that each move is possible', 'Decides who ate and who crashed', 'Keeps score for everyone'];

const things = [
  { name: 'A snake', art: 'snakes', parts: ['Position', 'Size', 'Movement', 'Trail', 'Collision', 'Name', 'Score', 'KillCount', 'SnakeId', 'Input'] },
  { name: 'An orb', art: 'orbs', parts: ['Position', 'Size', 'Food', 'FoodId'] },
] as const;

const safeguards = [
  { icon: <IconClockShield {...pointIcon} />, name: 'No speeding', text: 'Players report how long they moved for, and the server never lets that run far ahead of real time.' },
  { icon: <IconPlugConnectedX {...pointIcon} />, name: 'Bad data stays contained', text: 'A garbled message disconnects whoever sent it. Everyone else keeps playing.' },
  { icon: <IconUsers {...pointIcon} />, name: 'One slow player is just one', text: 'Each player gets their own thread, so a frozen connection never holds up the others.' },
  { icon: <IconTestPipe {...pointIcon} />, name: 'Tested with lag', text: '31 automated tests cover crashes, scoring, and movement, with delays of up to half a second each way.' },
];

function HeroClip({ className }: { className: string }) {
  const [failed, setFailed] = useState(false);
  const showStill = () => setFailed(true);
  const alt = 'Three snakes racing for orbs';

  return (
    <Box className={className} style={{ overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--surface)' }}>
      {failed ? (
        <Image src={msGameplay} alt={alt} style={{ aspectRatio: RATIO }} />
      ) : (
        <ClipErrorBoundary onError={showStill}>
          <LoopingClip hasSound src={msGameplayClip} still={msGameplay} alt={alt} ratio={RATIO} onError={showStill} />
        </ClipErrorBoundary>
      )}
    </Box>
  );
}

function Side({ title, jobs }: { title: string; jobs: string[] }) {
  return (
    <div className="net-box">
      <Title order={3} fz={18} mb={12}>{title}</Title>
      <ul>
        {jobs.map((job) => (
          <li key={job}>{job}</li>
        ))}
      </ul>
    </div>
  );
}

function Network() {
  return (
    <div className="net">
      <Side title="Each player&rsquo;s game" jobs={clientJobs} />
      <div className="net-messages">
        <div>
          <Text size="sm">Your turns, every frame</Text>
          <IconArrowNarrowRight className="net-arrow" size={44} stroke={1.5} aria-label="to the server" />
        </div>
        <div>
          <IconArrowNarrowLeft className="net-arrow" size={44} stroke={1.5} aria-label="to each player" />
          <Text size="sm">Every snake, 20 times a second</Text>
        </div>
      </div>
      <Side title="The server" jobs={serverJobs} />
      <div className="net-box net-shared">
        <Title order={3} fz={18}>Shared by both</Title>
        <Text size="sm" c="dimmed" lh={1.7}>
          The movement code, the messages, and the parts every snake and orb is made of. Both sides run the same
          code, so they agree on where a turn ends up.
        </Text>
      </div>
    </div>
  );
}

function Part({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div>
      <Title order={3} mb={8}>{title}</Title>
      <Text c="dimmed" maw={720} lh={1.7} mb={28}>{intro}</Text>
      {children}
    </div>
  );
}

export function MultiplayerSnake() {
  return (
    <Container size="lg" py={60}>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={36} mb={40} style={{ alignItems: 'center' }}>
        <Stack gap="md">
          <div className="project-tech-line-desktop"><TechLine items={techStack} /></div>

          <Title order={1} className="page-title page-title--long">
            Multiplayer Snake
          </Title>

          <div className="project-tech-line-mobile"><TechLine items={techStack} /></div>

          <HeroClip className="fd-hero-image-mobile" />

          <Text size="lg" c="dimmed" maw={720} lh={1.75} style={{ textWrap: 'pretty' }}>
            Snake in one shared arena, in real time. It started as a college team assignment, and I kept building
            on it, with new networking, art, and sound.
          </Text>
        </Stack>

        <HeroClip className="fd-hero-image-desktop" />
      </SimpleGrid>

      <ProjectSection
        title="What is Multiplayer Snake?"
        intro="The snake you remember, except the most dangerous thing in the arena is everybody else."
      >
        <ProjectOverview items={overview} />
      </ProjectSection>

      <ProjectSection
        title="One server, no arguments"
        intro="Two players can never disagree about who crashed into whom, because only the server decides."
      >
        <Stack gap={64}>
          <Network />
          <Part
            title="Hiding the wait"
            intro="A message takes time to reach the server and come back. If your snake waited for that, every turn would feel late. Instead, your game moves it at once and remembers each move. If the server disagrees, it starts from the server&rsquo;s position and replays the moves the server hasn&rsquo;t seen."
          >
            <LagDemo />
          </Part>
          <Part
            title="Built from small parts"
            intro="The code follows the Entity-Component-System pattern. Snakes and orbs are only lists of parts, and each system looks for the parts it needs. Anything with a position and a size gets drawn, for example."
          >
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={28}>
              {things.map((thing) => (
                <div key={thing.name} className="net-box">
                  <PartsBanner art={thing.art} />
                  <Title order={4} fz={16} mb={14}>{thing.name}</Title>
                  <ul className="part-list">
                    {thing.parts.map((part) => (
                      <li key={part}>{part}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </SimpleGrid>
            <Text size="sm" c="dimmed" lh={1.7} mt={16} maw={720}>
              A snake&rsquo;s body is never sent over the network. Trail remembers where the head has been, and the
              body follows the same path.
            </Text>
          </Part>
        </Stack>
      </ProjectSection>

      <ProjectSection
        title="Hard to knock over"
        intro="The first version of the server could be crashed by a player who quit before joining. Now one bad connection is only that player&rsquo;s problem."
      >
        <ProjectOverview items={safeguards} />
      </ProjectSection>

      <ProjectSection
        title="Pixels, drawn by code"
        intro="There are no image files for the snakes, orbs, or arena. The game draws them on a small canvas and enlarges it three times, so everything lines up on the same pixel grid."
      >
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
          {shots.map((shot) => (
            <div key={shot.alt}>
              <Box style={{ overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--surface)' }}>
                <ZoomableProjectImage ratio={RATIO} src={shot.src} alt={shot.alt} fallbackSrc={FALLBACK} />
              </Box>
              <Text size="sm" c="dimmed" lh={1.6} mt={10}>{shot.text}</Text>
            </div>
          ))}
        </SimpleGrid>
      </ProjectSection>

      <Text size="xs" c="dimmed" lh={1.7}>
        Music: &ldquo;Skies Onward&rdquo; by Alec and Adam Weesner, from the{' '}
        <a className="inline-link" href="https://owl-theory-music.itch.io/retro-rpg-music-pack" target="_blank" rel="noopener noreferrer">
          Retro RPG Music Pack
        </a>
        . Sound effects by{' '}
        <a className="inline-link" href="https://leohpaz.itch.io/" target="_blank" rel="noopener noreferrer">
          Leohpaz
        </a>
        . Game font:{' '}
        <a className="inline-link" href="https://fonts.google.com/specimen/Jersey+10" target="_blank" rel="noopener noreferrer">
          Jersey 10
        </a>
        .
      </Text>

      <Group justify="center" mt={48}>
        <Button component={Link} to="/projects" variant="outline" leftSection={<IconArrowLeft size={16} />}>
          Back to Projects
        </Button>
      </Group>
    </Container>
  );
}
