import { useState } from 'react';
import { Box, Button, Container, Group, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import {
  IconArrowLeft,
  IconBrush,
  IconCards,
  IconChartBar,
  IconDice5,
  IconEye,
  IconListCheck,
  IconMasksTheater,
  IconStairsUp,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import {
  ppKing,
  ppSteve,
  ppAryll,
  ppBoyWizard,
  ppPrincess,
  ppCowboy,
  ppMalandro,
  ppOldWizard,
  ppAkalite,
  ppLooksKing,
  ppLooksSteve,
  ppLooksAryll,
  ppLooksBoyWizard,
  ppLooksPrincess,
  ppLooksCowboy,
  ppLooksMalandro,
  ppLooksOldWizard,
  ppLooksAkalite,
} from '../../data/imageAssets';
import { projects } from '../../data/projects';
import { ProjectOverview, ProjectSection, TechLine } from '../../components/ui/ProjectSection';
import { ZoomableProjectImage } from '../../components/ui/ZoomableProjectImage';

// The same tags as the project card.
const techStack = projects.find((project) => project.id === 'parallax-poker')?.techStack ?? [];

const pointIcon = { size: 40, stroke: 1.5, color: 'var(--highlight)', style: { flex: 'none' }, 'aria-hidden': true } as const;

const overview = [
  { icon: <IconCards {...pointIcon} />, name: 'Play', text: 'Texas Hold\u2019em, one opponent at a time. Take all their chips, or cash out while you are ahead.' },
  { icon: <IconEye {...pointIcon} />, name: 'Read', text: 'Watch their timing, animation, and table talk. Most opponents give something away, if you know where to look.' },
  { icon: <IconStairsUp {...pointIcon} />, name: 'Climb', text: 'Start with players who bet what they have, and work up to ones who hide everything.' },
  { icon: <IconDice5 {...pointIcon} />, name: 'Replay', text: 'Names, backgrounds, accessories, and personalities shift each run, so a familiar face can still surprise you.' },
];

const underTheTable = [
  { icon: <IconListCheck {...pointIcon} />, name: 'Rules you can trust', text: 'All-ins, reopened raises, and uncalled bets are all handled properly, even in messy hands.' },
  { icon: <IconMasksTheater {...pointIcon} />, name: 'Opponents with intent', text: 'They weigh their hand, their draws, and the board. Tilt can push them off their game.' },
  { icon: <IconChartBar {...pointIcon} />, name: 'Tested by simulation', text: 'I compared opponents over 288,000 simulated hands to balance how they play.' },
  { icon: <IconBrush {...pointIcon} />, name: 'Made by hand', text: 'I created the opponent art, accessories, dialogue, and tells myself.' },
];

interface Opponent {
  /** The game picks one of these at random. */
  names: string[];
  origin: string;
  text: string;
  shot: string;
  /** Sprite sheet with a row each for the face and two accessories, and a column for each of 16 colors. */
  looks: string;
}

/** Easiest table first. */
const circuits: { name: string; color: string; opponents: Opponent[] }[] = [
  {
    name: 'Green circuit',
    color: '#46b974',
    opponents: [
      {
        names: ['Lachlan', 'Lachie', 'Junior', 'Joseph', 'Noah', 'Nico', 'Lucas', 'Luke', 'Oliver', 'Ollie', 'Jack', 'Jacko', 'William', 'Willo', 'Steve', 'Stevo'],
        origin: 'Australian schoolkid',
        text: 'Honest to a fault. If he bets, he usually has it.',
        shot: ppSteve,
        looks: ppLooksSteve,
      },
      {
        names: ['Aryll', 'Ariel', 'Ari', 'Rielle', 'Zoe', 'Zoey', 'Chloe', 'Chloé', 'Lily', 'Liliane', 'Sophia', 'Sofia', 'Amelia', 'Amelie', 'Ava', 'Aveline'],
        origin: 'Canadian college student',
        text: 'Emotional, and hard to shake off. Keeps calling to see the next card.',
        shot: ppAryll,
        looks: ppLooksAryll,
      },
      {
        names: ['Boy Wizard', 'Wiz Kid', 'Abracadaniel', 'Apprentice', 'Dijkstra', 'Larry', 'Fibonacci', 'Cipher', 'Enigma', 'Mark II', 'David', 'Doctor', 'Beans', 'Tom', 'Scott'],
        origin: 'English boy wizard',
        text: 'A showman. Big bluffs and huge bets that look scarier than they are.',
        shot: ppBoyWizard,
        looks: ppLooksBoyWizard,
      },
    ],
  },
  {
    name: 'Red circuit',
    color: '#e0736b',
    opponents: [
      {
        names: ['Seoyeon', 'Minseo', 'Jimin', 'Princess', 'Minji', 'Jiwon', 'Yunseo', 'Yeeun', 'Jiyun', 'Subin', 'Jiu', 'Seoyun', 'Hyejin', 'Jihyeon', 'Jihye', 'Eunji'],
        origin: 'South Korean star',
        text: 'Solid, balanced poker, with a few bluffs mixed in.',
        shot: ppPrincess,
        looks: ppLooksPrincess,
      },
      {
        names: ['Jackson', 'Hunter', 'Drifter', 'Cowboy', 'Marshall', 'Austin', 'Dexter', 'Spencer', 'Doug', 'Jerry', 'George', 'Maxwolf', 'Andy', 'Tate', 'Trail', 'John'],
        origin: 'American cowboy',
        text: 'Relentless. Plays a wide range of hands and raises to bully the table.',
        shot: ppCowboy,
        looks: ppLooksCowboy,
      },
      {
        names: ['Malandro', 'Miguel', 'Gabriel', 'Gustavo', 'Bruno', 'Bento', 'Enzo', 'Ezequiel', 'Marcelo', 'Mateus', 'Raul', 'Roberto', 'Luís', 'Leonardo', 'André', 'Afonso'],
        origin: 'Brazilian malandro',
        text: 'Wild and unpredictable, and happy to bluff at any moment.',
        shot: ppMalandro,
        looks: ppLooksMalandro,
      },
    ],
  },
  {
    name: 'Blue circuit',
    color: '#6ba3ee',
    opponents: [
      {
        names: ['King', 'Hassan', 'Mohamed', 'Omar', 'Hamza', 'Brahim', 'Driss', 'Idrissa', 'Ismail', 'Kadin', 'Marrakech', 'Mustafa', 'Nabil', 'Nadim', 'Rayan', 'Youness'],
        origin: 'Moroccan king',
        text: 'Bluffs and strong hands in perfect balance. A pure test of skill.',
        shot: ppKing,
        looks: ppLooksKing,
      },
      {
        names: ['Dawa', 'Tashi', 'Tenzin', 'Gyatso', 'Dorji', 'Norbu', 'Sonam', 'Wangchuk', 'Ngawang', 'Jigme', 'Jamyang', 'Tshering', 'Passang', 'Dechen', 'Kunzang', 'Phuntsok'],
        origin: 'Nepali wizard',
        text: 'He studies your bets and your timing, and reads you right back.',
        shot: ppOldWizard,
        looks: ppLooksOldWizard,
      },
      {
        names: ['Akalite', 'Acolyte', 'Helga', 'Hild', 'Osa', 'Osk', 'Fridrika', 'Hrefna', 'Valdis', 'Selma', 'Unnr', 'Boga', 'Soley', 'Seena', 'Nuna', 'Havi'],
        origin: 'Icelandic aristocrat',
        text: 'Calls everything, reveals nothing, and has no tells at all.',
        shot: ppAkalite,
        looks: ppLooksAkalite,
      },
    ],
  },
];

const LOOKS = 16;
const SPRITE_SIZE = 72;

const roll = (sides: number) => Math.floor(Math.random() * sides);

/** Gives every opponent a random name and outfit, as each run of the game does. */
function dealCircuits() {
  return circuits.map((circuit) => ({
    ...circuit,
    opponents: circuit.opponents.map(({ names, ...opponent }) => ({
      ...opponent,
      name: names[roll(names.length)],
      outfit: [roll(LOOKS), roll(LOOKS)],
    })),
  }));
}

function OpponentSprite({ looks, outfit }: { looks: string; outfit: number[] }) {
  return (
    <span
      className="opponent-sprite"
      style={{
        width: SPRITE_SIZE,
        height: SPRITE_SIZE,
        backgroundImage: `url("${looks}"), url("${looks}"), url("${looks}")`,
        backgroundSize: `${LOOKS * SPRITE_SIZE}px ${3 * SPRITE_SIZE}px`,
        // The face goes on top of both accessories.
        backgroundPosition: [0, ...outfit].map((column, row) => `${-column * SPRITE_SIZE}px ${-row * SPRITE_SIZE}px`).join(', '),
      }}
    />
  );
}

function Opponents() {
  const [dealt] = useState(dealCircuits);
  const [picked, setPicked] = useState(dealt[0].opponents[0]);

  return (
    <div className="study-split opponents">
      <Stack gap={24}>
        {dealt.map((circuit) => (
          <div key={circuit.name}>
            <Group gap={12} mb={10}>
              <Box w={32} h={6} bg={circuit.color} />
              <Title order={3} fz={16}>
                {circuit.name}
              </Title>
            </Group>
            <div className="opponent-faces" role="group" aria-label={circuit.name}>
              {circuit.opponents.map((opponent) => (
                <button
                  key={opponent.origin}
                  type="button"
                  aria-pressed={opponent === picked}
                  onClick={() => setPicked(opponent)}
                >
                  <OpponentSprite looks={opponent.looks} outfit={opponent.outfit} />
                  {opponent.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </Stack>
      <Box className="opponent-card" aria-live="polite">
        <ZoomableProjectImage key={picked.origin} src={picked.shot} alt={`A hand against the ${picked.origin}`} fallbackSrc="https://placehold.co/1280x720/181c26/3e7cb1?text=Parallax+Poker" />
        <Stack gap={6} p="md">
          <Text className="mono-title" size="lg" lh={1.3}>
            {picked.name}
          </Text>
          <Text className="fighter-level">{picked.origin}</Text>
          <Text size="sm" c="dimmed" lh={1.6} mih="3.2em">
            {picked.text}
          </Text>
        </Stack>
      </Box>
    </div>
  );
}

function HeroImage({ className }: { className: string }) {
  return (
    <Box className={className} style={{ overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--surface)' }}>
      <ZoomableProjectImage src={ppKing} alt="A hand of poker against the King" fallbackSrc="https://placehold.co/1280x720/181c26/3e7cb1?text=Parallax+Poker" />
    </Box>
  );
}

export function ParallaxPoker() {
  return (
    <Container size="lg" py={60}>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={36} mb={40} style={{ alignItems: 'center' }}>
        <Stack gap="md">
          <div className="project-tech-line-desktop"><TechLine items={techStack} /></div>

          <Title order={1} className="page-title">
            Parallax Poker
          </Title>

          <div className="project-tech-line-mobile"><TechLine items={techStack} /></div>

          <HeroImage className="fd-hero-image-mobile" />

          <Text size="lg" c="dimmed" maw={720} lh={1.75} style={{ textWrap: 'pretty' }}>
            A poker roguelite where the real game is reading the character across the table. Inspired by
            Balatro and Poker Night at the Inventory.
          </Text>

          <Box p="md" maw={720} style={{ border: '1px solid var(--highlight)', background: 'var(--surface)' }}>
            <Text className="mono-title" c="var(--highlight)" lh={1.3} mb={6}>
              Work in progress
            </Text>
            <Text size="sm" lh={1.7}>
              This game is still being made, and what you see here may change. More is coming soon, and
              I&rsquo;ll post updates on this page. A Steam release is planned down the line.
            </Text>
          </Box>
        </Stack>

        <HeroImage className="fd-hero-image-desktop" />
      </SimpleGrid>

      <ProjectSection
        title="What is Parallax Poker?"
        intro="Poker against characters, not just cards. Each one bets, bluffs, and talks in their own way, and it is up to you to work them out."
      >
        <ProjectOverview items={overview} />
      </ProjectSection>

      <ProjectSection
        title="Know who you are playing"
        intro="The tables get harder from green to red to blue. Pick an opponent to see how they play. Names and outfits are random every run, and every time you open this page."
      >
        <Opponents />
      </ProjectSection>

      <ProjectSection
        title="Fair before flashy"
        intro="I made sure the rules and the opponents held up before making any of it look good."
      >
        <ProjectOverview items={underTheTable} />
      </ProjectSection>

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
