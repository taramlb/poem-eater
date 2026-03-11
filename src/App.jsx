import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
} from 'react-router-dom'
import './index.css'
import MemoriseScreen from './MemoriseScreen'

const poems = [
  {
    id: 'the-raven',
    title: 'The Raven',
    author: 'Edgar Allan Poe',
    firstLine: 'Once upon a midnight dreary, while I pondered, weak and weary,',
    lineCount: 108,
    lines: [
      "Once upon a midnight dreary, while I pondered, weak and weary,",
      'Over many a quaint and curious volume of forgotten lore—',
      'While I nodded, nearly napping, suddenly there came a tapping,',
      'As of some one gently rapping, rapping at my chamber door.',
      '“’Tis some visitor,” I muttered, “tapping at my chamber door—',
      'Only this and nothing more.”',
      '',
      'Ah, distinctly I remember it was in the bleak December;',
      'And each separate dying ember wrought its ghost upon the floor.',
      'Eagerly I wished the morrow;—vainly I had sought to borrow',
      'From my books surcease of sorrow—sorrow for the lost Lenore—',
      'For the rare and radiant maiden whom the angels name Lenore—',
      'Nameless here for evermore.',
      '',
      'And the silken, sad, uncertain rustling of each purple curtain',
      'Thrilled me—filled me with fantastic terrors never felt before;',
      'So that now, to still the beating of my heart, I stood repeating',
      '“’Tis some visitor entreating entrance at my chamber door—',
      'Some late visitor entreating entrance at my chamber door;—',
      'This it is and nothing more.”',
      '',
      'Presently my soul grew stronger; hesitating then no longer,',
      '“Sir,” said I, “or Madam, truly your forgiveness I implore;',
      'But the fact is I was napping, and so gently you came rapping,',
      'And so faintly you came tapping, tapping at my chamber door,',
      'That I scarce was sure I heard you”—here I opened wide the door;—',
      'Darkness there and nothing more.',
      '',
      'Deep into that darkness peering, long I stood there wondering, fearing,',
      'Doubting, dreaming dreams no mortal ever dared to dream before;',
      'But the silence was unbroken, and the stillness gave no token,',
      'And the only word there spoken was the whispered word, “Lenore?”',
      'This I whispered, and an echo murmured back the word, “Lenore!”—',
      'Merely this and nothing more.',
      '',
      'Back into the chamber turning, all my soul within me burning,',
      'Soon again I heard a tapping somewhat louder than before.',
      '“Surely,” said I, “surely that is something at my window lattice;',
      'Let me see, then, what thereat is, and this mystery explore—',
      'Let my heart be still a moment and this mystery explore;—',
      '’Tis the wind and nothing more!”',
      '',
      'Open here I flung the shutter, when, with many a flirt and flutter,',
      'In there stepped a stately Raven of the saintly days of yore;',
      'Not the least obeisance made he; not a minute stopped or stayed he;',
      'But, with mien of lord or lady, perched above my chamber door—',
      'Perched upon a bust of Pallas just above my chamber door—',
      'Perched, and sat, and nothing more.',
      '',
      'Then this ebony bird beguiling my sad fancy into smiling,',
      'By the grave and stern decorum of the countenance it wore,',
      '“Though thy crest be shorn and shaven, thou,” I said, “art sure no craven,',
      'Ghastly grim and ancient Raven wandering from the Nightly shore—',
      'Tell me what thy lordly name is on the Night’s Plutonian shore!”',
      'Quoth the Raven “Nevermore.”',
      '',
      'Much I marvelled this ungainly fowl to hear discourse so plainly,',
      'Though its answer little meaning—little relevancy bore;',
      'For we cannot help agreeing that no living human being',
      'Ever yet was blessed with seeing bird above his chamber door—',
      'Bird or beast upon the sculptured bust above his chamber door,',
      'With such name as “Nevermore.”',
      '',
      'But the Raven, sitting lonely on the placid bust, spoke only',
      'That one word, as if his soul in that one word he did outpour.',
      'Nothing farther then he uttered—not a feather then he fluttered—',
      'Till I scarcely more than muttered “Other friends have flown before—',
      'On the morrow he will leave me, as my Hopes have flown before.”',
      'Then the bird said “Nevermore.”',
      '',
      'Startled at the stillness broken by reply so aptly spoken,',
      '“Doubtless,” said I, “what it utters is its only stock and store',
      'Caught from some unhappy master whom unmerciful Disaster',
      'Followed fast and followed faster till his songs one burden bore—',
      'Till the dirges of his Hope that melancholy burden bore',
      'Of ‘Never—nevermore’.“',
      '',
      'But the Raven still beguiling all my fancy into smiling,',
      'Straight I wheeled a cushioned seat in front of bird, and bust and door;',
      'Then, upon the velvet sinking, I betook myself to linking',
      'Fancy unto fancy, thinking what this ominous bird of yore—',
      'What this grim, ungainly, ghastly, gaunt, and ominous bird of yore',
      'Meant in croaking “Nevermore.”',
      '',
      'This I sat engaged in guessing, but no syllable expressing',
      'To the fowl whose fiery eyes now burned into my bosom’s core;',
      'This and more I sat divining, with my head at ease reclining',
      'On the cushion’s velvet lining that the lamp-light gloated o’er,',
      'But whose velvet-violet lining with the lamp-light gloating o’er,',
      'She shall press, ah, nevermore!',
      '',
      'Then, methought, the air grew denser, perfumed from an unseen censer',
      'Swung by Seraphim whose foot-falls tinkled on the tufted floor.',
      '“Wretch,” I cried, “thy God hath lent thee—by these angels he hath sent thee',
      'Respite—respite and nepenthe from thy memories of Lenore;',
      'Quaff, oh quaff this kind nepenthe and forget this lost Lenore!”',
      'Quoth the Raven “Nevermore.”',
      '',
      '“Prophet!” said I, “thing of evil!—prophet still, if bird or devil!—',
      'Whether Tempter sent, or whether tempest tossed thee here ashore,',
      'Desolate yet all undaunted, on this desert land enchanted—',
      'On this home by Horror haunted—tell me truly, I implore—',
      'Is there—is there balm in Gilead?—tell me—tell me, I implore!”',
      'Quoth the Raven “Nevermore.”',
      '',
      '“Prophet!” said I, “thing of evil!—prophet still, if bird or devil!',
      'By that Heaven that bends above us—by that God we both adore—',
      'Tell this soul with sorrow laden if, within the distant Aidenn,',
      'It shall clasp a sainted maiden whom the angels name Lenore—',
      'Clasp a rare and radiant maiden whom the angels name Lenore.”',
      'Quoth the Raven “Nevermore.”',
      '',
      '“Be that word our sign of parting, bird or fiend!” I shrieked, upstarting—',
      '“Get thee back into the tempest and the Night’s Plutonian shore!',
      'Leave no black plume as a token of that lie thy soul hath spoken!',
      'Leave my loneliness unbroken!—quit the bust above my door!',
      'Take thy beak from out my heart, and take thy form from off my door!”',
      'Quoth the Raven “Nevermore.”',
      '',
      'And the Raven, never flitting, still is sitting, still is sitting',
      'On the pallid bust of Pallas just above my chamber door;',
      'And his eyes have all the seeming of a demon’s that is dreaming,',
      'And the lamp-light o’er him streaming throws his shadow on the floor;',
      'And my soul from out that shadow that lies floating on the floor',
      'Shall be lifted—nevermore!',
    ],
  },
  {
    id: 'no-coward-soul-is-mine',
    title: 'No Coward Soul Is Mine',
    author: 'Emily Brontë',
    firstLine: 'No coward soul is mine, no trembler in the world’s storm-troubled sphere,',
    lineCount: 32,
    lines: [
      'No coward soul is mine, no trembler in the world’s storm-troubled sphere,',
    ],
  },
  {
    id: 'charge-of-the-light-brigade',
    title: 'The Charge of the Light Brigade',
    author: 'Alfred, Lord Tennyson',
    firstLine: 'Half a league, half a league, half a league onward,',
    lineCount: 55,
    lines: ['Half a league, half a league, half a league onward,'],
  },
  {
    id: 'ozymandias',
    title: 'Ozymandias',
    author: 'Percy Bysshe Shelley',
    firstLine: 'I met a traveller from an antique land',
    lineCount: 14,
    lines: [
      'I met a traveller from an antique land',
      'Who said: "Two vast and trunkless legs of stone',
      'Stand in the desert. Near them on the sand,',
      'Half sunk, a shattered visage lies, whose frown',
      'And wrinkled lip and sneer of cold command',
      'Tell that its sculptor well those passions read',
      'Which yet survive, stamped on these lifeless things,',
      'The hand that mocked them and the heart that fed.',
      'And on the pedestal these words appear:',
      '"My name is Ozymandias, King of Kings:',
      'Look on my works, ye Mighty, and despair!"',
      'Nothing beside remains. Round the decay',
      'Of that colossal wreck, boundless and bare',
      'The lone and level sands stretch far away."',
    ],
  },
  {
    id: 'provide-provide',
    title: 'Provide, Provide',
    author: 'Robert Frost',
    firstLine: 'The witch that came (the withered hag) to wash the steps with pail and rag,',
    lineCount: 36,
    lines: [
      'The witch that came (the withered hag) to wash the steps with pail and rag,',
    ],
  },
  {
    id: 'a-little-learning',
    title: 'A Little Learning',
    author: 'Alexander Pope',
    firstLine: 'A little learning is a dangerous thing;',
    lineCount: 40,
    lines: ['A little learning is a dangerous thing;'],
  },
  {
    id: 'fern-hill',
    title: 'Fern Hill',
    author: 'Dylan Thomas',
    firstLine: 'Now as I was young and easy under the apple boughs,',
    lineCount: 60,
    lines: ['Now as I was young and easy under the apple boughs,'],
  },
  {
    id: 'anyone-lived-in-a-pretty-how-town',
    title: 'anyone lived in a pretty how town',
    author: 'E.E. Cummings',
    firstLine: 'anyone lived in a pretty how town',
    lineCount: 45,
    lines: ['anyone lived in a pretty how town'],
  },
  {
    id: 'do-not-go-gentle',
    title: 'Do Not Go Gentle into That Good Night',
    author: 'Dylan Thomas',
    firstLine: 'Do not go gentle into that good night,',
    lineCount: 19,
    lines: [
      'Do not go gentle into that good night,',
      'Old age should burn and rave at close of day;',
      'Rage, rage against the dying of the light.',
      'Though wise men at their end know dark is right,',
      'Because their words had forked no lightning they',
      'Do not go gentle into that good night.',
      'Good men, the last wave by, crying how bright',
      'Their frail deeds might have danced in a green bay,',
      'Rage, rage against the dying of the light.',
      'Wild men who caught and sang the sun in flight,',
      'And learn, too late, they grieved it on its way,',
      'Do not go gentle into that good night.',
      'Grave men, near death, who see with blinding sight',
      'Blind eyes could blaze like meteors and be gay,',
      'Rage, rage against the dying of the light.',
      'And you, my father, there on the sad height,',
      'Curse, bless, me now with your fierce tears, I pray.',
      'Do not go gentle into that good night.',
      'Rage, rage against the dying of the light.',
    ],
  },
  {
    id: 'a-bowl-of-roses',
    title: 'A Bowl of Roses',
    author: 'W.E. Henley',
    firstLine: 'How many thousand blossoms, blown,',
    lineCount: 40,
    lines: [
      'It was a bowl of roses:',
      'There in the light they lay,',
      'Languishing, glorying, glowing',
      'Their life away.',
      'And the soul of them rose like a presence,',
      'Into me crept and grew,',
      'And filled me with something—some one—',
      'O, was it you?',
    ],
  },
]

function Home() {
  return (
    <div className="pe-shell">
      <header className="pe-header">
        <div className="pe-logo-mark">PoemEater</div>
        <p className="pe-tagline">
          Commit great poems to memory with slow, attentive practice.
        </p>
      </header>

      <main className="pe-main">
        <section className="pe-section">
          <h1 className="pe-section-title">Your current table of contents</h1>
          <div className="pe-poem-grid">
            {poems.map((poem) => (
              <Link
                key={poem.id}
                to={`/poem/${poem.id}`}
                className="pe-poem-card"
              >
                <div className="pe-poem-meta">
                  <h2 className="pe-poem-title">{poem.title}</h2>
                  <p className="pe-poem-author">{poem.author}</p>
                </div>
                <p className="pe-poem-first-line">“{poem.firstLine}”</p>
                <div className="pe-poem-footer">
                  <span className="pe-poem-lines">
                    {poem.lineCount} lines
                  </span>
                  <span className="pe-poem-cta">Open poem →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

function PoemDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const poem = poems.find((p) => p.id === id)

  if (!poem) {
    return (
      <div className="pe-shell">
        <main className="pe-main">
          <p>Poem not found.</p>
          <button className="pe-button" onClick={() => navigate('/')}>
            Back home
          </button>
        </main>
      </div>
    )
  }

  return (
    <div className="pe-shell">
      <header className="pe-header pe-header--compact">
        <button className="pe-link-button" onClick={() => navigate(-1)}>
          ← All poems
        </button>
      </header>
      <main className="pe-main pe-main--narrow">
        <article className="pe-article-card">
          <h1 className="pe-article-title">{poem.title}</h1>
          <p className="pe-article-author">{poem.author}</p>
          <p className="pe-article-first-line">“{poem.firstLine}”</p>
          <p className="pe-article-lines">
            Approx. {poem.lineCount} lines in full text.
          </p>
          <button
            className="pe-button pe-button--primary"
            onClick={() => navigate(`/memorise/${poem.id}`)}
          >
            Start memorising
          </button>
        </article>
      </main>
    </div>
  )
}

function MemoriseSession() {
  const { id } = useParams()
  const navigate = useNavigate()
  const poem = poems.find((p) => p.id === id)

  if (!poem) {
    return (
      <div className="pe-shell">
        <main className="pe-main">
          <p>Poem not found.</p>
          <button className="pe-button" onClick={() => navigate('/')}>
            Back home
          </button>
        </main>
      </div>
    )
  }

  return (
    <div className="pe-shell">
      <header className="pe-header pe-header--compact">
        <button className="pe-link-button" onClick={() => navigate(-1)}>
          ← {poem.title}
        </button>
      </header>
      <main className="pe-main pe-main--narrow">
        <MemoriseScreen poem={poem} />
      </main>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/poem/:id" element={<PoemDetail />} />
        <Route path="/memorise/:id" element={<MemoriseSession />} />
      </Routes>
    </Router>
  )
}

export default App
