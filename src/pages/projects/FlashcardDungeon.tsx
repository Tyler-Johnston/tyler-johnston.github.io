import type { ReactNode } from 'react';
import {
  Container,
  Title,
  Text,
  Stack,
  SimpleGrid,
  Group,
  Button,
  Box,
} from '@mantine/core';
import { IconArrowLeft, IconExternalLink, IconShieldCheck, IconRefresh, IconFlask, IconArrowsShuffle, IconLock } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import {
  fdBattleHero,
  fdBattleHeroClip,
  fdBattleStandard,
  fdBattleMultipleChoice,
  fdBattleActiveRecall,
  fdBattleSpellSprint,
  fdBattleMatching,
  fdBattleWordSort,
  fdBestiary,
  fdMap,
  fdRoadmap,
  fdFighterSelect,
} from '../../data/imageAssets';
import { ProjectScreenshotGrid } from '../../components/ui/ProjectScreenshotGrid';
import { ZoomableProjectImage } from '../../components/ui/ZoomableProjectImage';

const techStack = ['Angular', 'TypeScript', 'IndexedDB', 'Supabase', 'PostgreSQL'];

const highlights = [
  {
    icon: IconRefresh,
    title: 'Study offline, sync later',
    text: 'Reviews are saved to IndexedDB first, so studying does not wait on a connection. Supabase then syncs decks and progress across devices.',
  },
  {
    icon: IconShieldCheck,
    title: 'Private by design',
    text: 'Row-level security scopes decks, cards, and progress to each user. Purchases run through server-side functions instead of trusting the browser.',
  },
  {
    icon: IconFlask,
    title: 'Tested down to the database',
    text: 'More than 500 Vitest files cover the Angular app, and pgTAP tests check the Postgres logic directly.',
  },
];

const researchHighlights = [
  {
    icon: IconArrowsShuffle,
    title: 'Randomized extra practice',
    text: 'Some cards that are not due yet are drawn at random for extra practice, so later recall can be compared with similar cards that were not drawn.',
  },
  {
    icon: IconLock,
    title: 'A schedule the research cannot touch',
    text: 'Extra practice is logged without rescheduling a card, and retries or reconnects never count the same review twice.',
  },
];

// When each answer in battle_hero.mp4 is on screen, until the next question. Pausing then
// goes back to just before that answer was picked, where the clip has a keyframe.
const heroAnswers = [
  { from: 1.6, until: 2.567, to: 1.41 },
  { from: 4.16, until: 5.167, to: 3.98 },
  { from: 6.73, until: 7.733, to: 6.54 },
  { from: 9.23, until: Infinity, to: 9.04 },
];

type Highlight = (typeof highlights)[number];

function HighlightCard({ item }: { item: Highlight }) {
  return (
    <Box
      style={{
        background: 'var(--surface-raised)',
        border: '1px solid var(--line)',
        padding: 22,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <Box
        style={{
          width: 38,
          height: 38,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          color: 'var(--accent)',
          flex: '0 0 auto',
        }}
      >
        <item.icon size={18} />
      </Box>
      <Text fw={700} size="sm">
        {item.title}
      </Text>
      <Text size="sm" c="dimmed" lh={1.6}>
        {item.text}
      </Text>
    </Box>
  );
}

interface Shot {
  src: string;
  label: string;
  note: string;
}

const reviewBattles: Shot[] = [
  { src: fdBattleStandard, label: 'Standard', note: 'Reveal the card, then grade your own recall. The grade sets when the card comes back.' },
  { src: fdBattleActiveRecall, label: 'Active Recall', note: 'No options to lean on. Type the answer from memory.' },
  { src: fdBattleSpellSprint, label: 'Spell Sprint', note: 'Spell the word from a tray of letters before the timer runs out.' },
];

const practiceBattles: Shot[] = [
  { src: fdBattleMultipleChoice, label: 'Multiple Choice', note: 'Pick the right answer out of four to land a hit.' },
  { src: fdBattleMatching, label: 'Matching Pairs', note: 'Match every prompt to its answer.' },
  { src: fdBattleWordSort, label: 'Word Sort', note: 'Tap the words into order to rebuild the translation.' },
];

const world: Shot[] = [
  { src: fdMap, label: 'The map', note: 'Clear a room, then choose where to go next: the chapel, the great hall, or on toward the keep.' },
  { src: fdBestiary, label: 'Bestiary', note: 'Four dungeons with seven enemies each. Every one you meet gets its own record.' },
  { src: fdRoadmap, label: 'Roadmaps', note: 'Guided courses laid out lesson by lesson, or build your own from your decks.' },
  { src: fdFighterSelect, label: 'Fighters', note: 'Unlock characters as you level up, each with perks that change a run.' },
];

function ShotGrid({ shots }: { shots: Shot[] }) {
  return (
    <ProjectScreenshotGrid itemCount={shots.length} baseColumns={1} smallColumns={2} spacing="lg">
      {shots.map((shot) => (
        <Box
          key={shot.label}
          style={{ overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--surface)' }}
        >
          <ZoomableProjectImage src={shot.src} alt={shot.label} fallbackSrc="https://placehold.co/600x726/181c26/3e7cb1?text=Project" />
          <Stack gap={6} p="md">
            <Text fw={700}>{shot.label}</Text>
            <Text size="sm" c="dimmed" lh={1.6}>
              {shot.note}
            </Text>
          </Stack>
        </Box>
      ))}
    </ProjectScreenshotGrid>
  );
}

function BattleGroup({ title, barColor, note, shots }: { title: string; barColor: string; note: string; shots: Shot[] }) {
  return (
    <Box>
      <Group gap="sm" mb={6}>
        <Box aria-hidden style={{ width: 44, height: 6, background: barColor }} />
        <Title order={3} size="h4">
          {title}
        </Title>
      </Group>
      <Text size="sm" c="dimmed" maw={680} lh={1.7} mb="md">
        {note}
      </Text>
      <ShotGrid shots={shots} />
    </Box>
  );
}

function Section({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <Box component="section" style={{ borderTop: '1px solid var(--line)' }} pt={56} mb={64}>
      <Stack gap={4} mb={24}>
        <Title order={2}>{title}</Title>
        <Text size="sm" c="dimmed" maw={680} lh={1.7}>
          {intro}
        </Text>
      </Stack>
      {children}
    </Box>
  );
}

export function FlashcardDungeon() {
  return (
    <Container size="lg" py={60}>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={36} mb={40} style={{ alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Stack gap="md">
              <Text
                size="sm"
                c="dimmed"
                className="project-tech-line-desktop"
                style={{ fontFamily: 'var(--mantine-font-family-monospace)', letterSpacing: '0.04em' }}
              >
                {techStack.join(' · ').toUpperCase()}
              </Text>

              <Title order={1} className="page-title">
                Flashcard Dungeon
              </Title>

              <Text
                size="sm"
                c="dimmed"
                className="project-tech-line-mobile"
                style={{ fontFamily: 'var(--mantine-font-family-monospace)', letterSpacing: '0.04em' }}
              >
                {techStack.join(' · ').toUpperCase()}
              </Text>

              <Box
                className="fd-hero-image-mobile"
                style={{
                  overflow: 'hidden',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                }}
              >
                <ZoomableProjectImage src={fdBattleHero} clipSrc={fdBattleHeroClip} clipPauseSkips={heroAnswers} alt="Flashcard Dungeon multiple choice battle" fallbackSrc="https://placehold.co/1200x780/181c26/3e7cb1?text=Flashcard+Dungeon" />
              </Box>

              <Text size="lg" c="dimmed" maw={720} lh={1.75} style={{ textWrap: 'pretty' }}>
                Flashcard Dungeon turns studying into a dungeon crawl. Every right answer strikes an
                enemy, and spaced repetition (FSRS-6) decides when each card comes back. I built it to
                learn Portuguese after moving to Portugal, and now hold a B1 certificate.
              </Text>

              <Group gap="sm" wrap="wrap">
                <Button
                  component="a"
                  href="https://flashcarddungeon.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="filled"
                  leftSection={<IconExternalLink size={16} />}
                >
                  Visit Live Site
                </Button>
              </Group>
            </Stack>
          </div>
        </div>

        <Box
          className="fd-hero-image-desktop"
          style={{
            overflow: 'hidden',
            border: '1px solid var(--line)',
            background: 'var(--surface)',
          }}
        >
          <ZoomableProjectImage src={fdBattleHero} clipSrc={fdBattleHeroClip} clipPauseSkips={heroAnswers} alt="Flashcard Dungeon multiple choice battle" fallbackSrc="https://placehold.co/1200x780/181c26/3e7cb1?text=Flashcard+Dungeon" />
        </Box>
      </SimpleGrid>

      <Section
        title="Every card is a fight"
        intro="Eight study modes, including two that work by ear, fall into two groups. The color of your health bar tells you which one you are in."
      >
        <Stack gap={48}>
          <BattleGroup
            title="Review: green health bar"
            barColor="#2f9e5b"
            note="These modes make you recall the answer yourself, so they count. Answering a card that is due sets when you see it next."
            shots={reviewBattles}
          />
          <BattleGroup
            title="Practice: blue health bar"
            barColor="#2f6fc4"
            note="Picking, matching, and rebuilding are easier than recalling, so these modes never change the schedule. The enemies and XP are the same, and you can play as much as you like."
            shots={practiceBattles}
          />
        </Stack>
      </Section>

      <Section
        title="A reason to come back"
        intro="Runs earn XP, fill in the bestiary, and lead deeper into the castle. Daily quests and achievements pay gold for the shop. You can write or import your own decks, add spoken audio and icons, and keep notes beside them."
      >
        <ShotGrid shots={world} />
      </Section>

      <Section
        title="Under the hood"
        intro="The game only works if people can trust it with their study history, so a lot of care goes into keeping that history safe and correct."
      >
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
          {highlights.map((item) => (
            <HighlightCard key={item.title} item={item} />
          ))}
        </SimpleGrid>
      </Section>

      <Section
        title="The platform for my thesis"
        intro="My MSc thesis at NOVA IMS asks whether extra practice, before a card is due, helps people remember it later. The app is being prepared to run that study."
      >
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
          {researchHighlights.map((item) => (
            <HighlightCard key={item.title} item={item} />
          ))}
        </SimpleGrid>
      </Section>

      <Group justify="center" mt={48}>
        <Button
          component={Link}
          to="/projects"
          variant="outline"
          leftSection={<IconArrowLeft size={16} />}
        >
          Back to Projects
        </Button>
      </Group>
    </Container>
  );
}
