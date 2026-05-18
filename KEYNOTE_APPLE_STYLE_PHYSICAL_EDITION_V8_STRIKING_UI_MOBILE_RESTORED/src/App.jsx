import React, { useEffect, useState } from 'react';

const VIDEO_ASSETS = {
  jayz: '/assets/jayz-keynote.mp4',
  serena: '/assets/serena-keynote.mp4',
};

const ASSETS = {
  jayz: 'https://i.imgur.com/vuETHhi.jpeg',
  eddie: 'https://i.imgur.com/huxSYRg.jpeg',
  serena: 'https://i.imgur.com/dp5zYxk.jpeg',
  blackstreet: 'https://i.imgur.com/EO5XMX2.jpeg',
  blackstreetDraft: 'https://i.imgur.com/MLEYhxZ.jpeg',
  timberlandCloseup: 'https://i.imgur.com/4kLMEyi.jpeg',
  eddieMakingOf: 'https://i.imgur.com/B3oU2i8.jpeg',
  jayzAlbums: [
    'https://i.imgur.com/wHfcnFr.jpeg',
    'https://i.imgur.com/yNRDUfk.jpeg',
    'https://i.imgur.com/sr8GAEY.jpeg',
    'https://i.imgur.com/g6B1gmH.jpeg',
    'https://i.imgur.com/WUfVUm3.jpeg',
    'https://i.imgur.com/KWqcHx4.png',
  ],
  serenaNike: ['https://i.imgur.com/0xVm0BW.png', 'https://i.imgur.com/DpSHT6l.jpeg'],
};

const artworks = [
  {
    id: 'jayz',
    title: 'JAY-Z — Physical Edition',
    shortTitle: 'JAY-Z',
    vertical: 'Music',
    partner: 'Spotify',
    partnerColor: '#1DB954',
    partnerText: '#06140a',
    image: ASSETS.jayz,
    makingOf: ASSETS.jayz,
    video: VIDEO_ASSETS.jayz,
    subtitle: 'authorship, legacy and cultural power',
    reason: 'Yann chose JAY-Z because he embodies authorship, strategic vision, ambition and cultural power.',
    anecdote: 'The piece opens a conversation about artists who become entrepreneurs, symbols and long-term cultural institutions.',
    layers: ['Voice-over', 'Cultural anecdotes', 'Studio making-of', 'Album references'],
    sponsorFeature: 'Discover the sound layer behind the artwork.',
    collectionTitle: 'Discover JAY-Z Discography',
    sponsorItems: [
      { title: 'Album archive', image: ASSETS.jayzAlbums[0] },
      { title: 'Blueprint era', image: ASSETS.jayzAlbums[1] },
      { title: 'Legacy catalog', image: ASSETS.jayzAlbums[2] },
      { title: 'Cultural references', image: ASSETS.jayzAlbums[3] },
      { title: 'Music layer', image: ASSETS.jayzAlbums[4] },
      { title: 'Sound memory', image: ASSETS.jayzAlbums[5] },
    ],
  },
  {
    id: 'eddie',
    title: 'Eddie Murphy — Physical Edition',
    shortTitle: 'Eddie Murphy',
    vertical: 'Movies',
    partner: 'Netflix',
    partnerColor: '#E50914',
    partnerText: '#ffffff',
    image: ASSETS.eddie,
    makingOf: ASSETS.eddieMakingOf,
    subtitle: 'comedy, cinema and Black entertainment legacy',
    reason: 'Yann chose Eddie Murphy because his career connects stand-up, cinema, charisma and global pop culture impact.',
    anecdote: 'The work reframes Eddie Murphy as one of the defining entertainment architects of modern Black cinema.',
    layers: ['Scene references', 'Career timeline', 'Making-of video', 'Cultural impact notes'],
    sponsorFeature: 'Discover Eddie Murphy filmography.',
    collectionTitle: 'Discover Eddie Murphy Filmography',
    sponsorItems: [
      { title: 'Beverly Hills Cop', image: 'https://i.imgur.com/hNCMl3b.jpeg' },
      { title: 'Nutty Professor', image: 'https://i.imgur.com/lxZ0YNS.jpeg' },
      { title: 'Coming to America', image: 'https://i.imgur.com/VIeo4St.jpeg' },
      { title: 'Raw', image: 'https://i.imgur.com/Zxtm5UA.jpeg' },
      { title: '48 Hours', image: 'https://i.imgur.com/0siFc0G.jpeg' },
      { title: 'Dolemite Is My Name', image: 'https://i.imgur.com/ngalR7O.jpeg' },
    ],
  },
  {
    id: 'serena',
    title: 'Serena Williams — Physical Edition',
    shortTitle: 'Serena Williams',
    vertical: 'Sport',
    partner: 'Nike',
    partnerColor: '#111111',
    partnerText: '#ffffff',
    image: ASSETS.serena,
    makingOf: ASSETS.serena,
    video: VIDEO_ASSETS.serena,
    subtitle: 'performance, dominance and legacy',
    reason: 'Yann chose Serena because she represents excellence under pressure: sport, style, identity and global cultural influence.',
    anecdote: 'The work positions Serena as a cultural icon beyond trophies — power, discipline and self-definition.',
    layers: ['Performance archive', 'Voice narration', 'Legacy timeline', 'Making-of clip'],
    sponsorFeature: 'Explore performance, style and legacy.',
    collectionTitle: 'Explore Serena x Nike Legacy',
    sponsorItems: [
      { title: 'Nike archive', image: ASSETS.serenaNike[0] },
      { title: 'Performance style', image: ASSETS.serenaNike[1] },
    ],
  },
  {
    id: 'blackstreet',
    title: 'Blackstreet — Physical Edition',
    shortTitle: 'Blackstreet',
    vertical: 'Fashion',
    partner: 'Timberland',
    partnerColor: '#9B5A2E',
    partnerText: '#ffffff',
    image: ASSETS.blackstreet,
    makingOf: ASSETS.blackstreetDraft,
    subtitle: 'style, identity and fashion culture',
    reason: 'Yann chose Blackstreet because sound, silhouette and streetwear became one cultural language.',
    anecdote: 'The fashion layer reframes Timberland as a cultural marker connected to music, identity and urban style codes.',
    layers: ['Fashion story', 'Materials', 'Brand culture', 'Boot detail'],
    sponsorFeature: 'Explore style, identity and fashion culture.',
    collectionTitle: 'Explore Timberland Culture',
    sponsorItems: [
      { title: 'Blackstreet artwork', image: ASSETS.blackstreet },
      { title: 'Studio draft', image: ASSETS.blackstreetDraft },
      { title: 'Boot detail', image: ASSETS.timberlandCloseup },
      { title: 'Material culture', image: ASSETS.blackstreet },
    ],
  },
];

const scenes = [
  { id: 'intro', artworkIndex: 0, label: 'A new cultural OS', side: 'right', duration: 3000 },
  { id: 'universe', artworkIndex: 0, label: 'Music. Movies. Sport. Fashion.', side: 'left', duration: 4600 },
  { id: 'scan', artworkIndex: 0, label: 'Scan JAY-Z', side: 'right', duration: 3600 },
  { id: 'reveal', artworkIndex: 0, label: 'JAY-Z unlocked', side: 'left', duration: 3000 },
  { id: 'experience', artworkIndex: 0, label: 'Cultural layer unlocked', side: 'right', duration: 4200 },
  { id: 'makingof', artworkIndex: 0, label: 'JAY-Z making-of', side: 'left', duration: 3900 },
  { id: 'partner', artworkIndex: 0, label: 'Spotify becomes contextual', side: 'right', duration: 4600 },
  { id: 'universe', artworkIndex: 1, label: 'Same system. New vertical.', side: 'left', duration: 2500 },
  { id: 'reveal', artworkIndex: 1, label: 'Eddie Murphy unlocked', side: 'left', duration: 3000 },
  { id: 'partner', artworkIndex: 1, label: 'Netflix layer integrated', side: 'right', duration: 4600 },
  { id: 'reveal', artworkIndex: 2, label: 'Sport vertical: Serena', side: 'left', duration: 3000 },
  { id: 'makingof', artworkIndex: 2, label: 'Serena making-of', side: 'left', duration: 3900 },
  { id: 'partner', artworkIndex: 2, label: 'Nike performance layer', side: 'right', duration: 4600 },
  { id: 'reveal', artworkIndex: 3, label: 'Fashion vertical: Blackstreet', side: 'left', duration: 3000 },
  { id: 'fashion', artworkIndex: 3, label: 'Style codes become culture', side: 'right', duration: 3900 },
  { id: 'partner', artworkIndex: 3, label: 'Timberland layer integrated', side: 'right', duration: 4600 },
  { id: 'memory', artworkIndex: 0, label: 'The visit becomes portable', side: 'left', duration: 3600 },
  { id: 'proof', artworkIndex: 0, label: 'Sponsor proof generated', side: 'right', duration: 4200 },
  { id: 'close', artworkIndex: 0, label: 'Scan the artwork. Unlock the culture.', side: 'left', duration: 3800 },
];

function Img({ src, alt, className = '' }) {
  return <img src={src} alt={alt} className={`img ${className}`} draggable={false} />;
}

function PhoneFrame({ children }) {
  return (
    <div className="phoneFrame">
      <div className="phoneInner">
        <div className="speaker" />
        <div className="screen">{children}</div>
      </div>
    </div>
  );
}

function Pill({ children, dark = false, style }) {
  return <div className={dark ? 'pill darkPill' : 'pill'} style={style}>{children}</div>;
}

function IntroScreen() {
  return (
    <div className="panel introPanel">
      <div>
        <div className="topRow"><Pill>Physical Edition</Pill><span>Keynote Preview</span></div>
        <h1>Not a museum app.<br />A culture operating layer.</h1>
        <p>Scan an artwork. Unlock story, video, memory and sponsor proof.</p>
      </div>
      <div className="introCard"><strong>The category exists. The taste does not.</strong><p>Physical Edition makes visitor technology cultural, desirable and scalable across entertainment.</p></div>
    </div>
  );
}

function UniverseScreen({ activeIndex }) {
  return (
    <div className="panel universePanel v8Universe">
      <div className="sectionLabel">Entertainment universe</div>
      <h2 className="desktopUniverseTitle">One system.<br />Four cultural worlds.</h2>
      <h2 className="mobileUniverseTitle">One system.<br />Four cultural<br />worlds.</h2>
      <p className="desktopUniverseCopy">Music, movies, sport and fashion become premium interactive cultural objects inside the same companion logic.</p>
      <p className="mobileUniverseCopy">Music, movies, sport and fashion become interactive cultural objects inside the same companion logic.</p>

      <div className="v8UniverseGrid">
        {artworks.map((artwork, index) => (
          <div key={artwork.id} className={`v8UniverseCard ${index === activeIndex ? 'active' : ''}`}>
            <Img src={artwork.image} alt={artwork.title} />
            <div className="v8Shade" />
            <div className="v8UniverseCopy">
              <span style={{ color: artwork.partnerColor }}>{artwork.vertical} / {artwork.partner}</span>
              <strong>{artwork.shortTitle}</strong>
              <small>{artwork.subtitle}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="mobileUniverseList">
        {artworks.map((artwork, index) => (
          <div key={artwork.id} className={`mobileUniverseItem ${index === activeIndex ? 'active' : ''}`}>
            <div className="mobileUniverseThumb"><Img src={artwork.image} alt={artwork.title} /></div>
            <div className="mobileUniverseText">
              <span style={{ color: artwork.partnerColor }}>{artwork.vertical} / {artwork.partner}</span>
              <strong>{artwork.title}</strong>
              <small>{artwork.subtitle}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScanScreen({ artwork, scanPhase }) {
  const status = scanPhase === 0 ? 'Scanning…' : scanPhase === 1 ? 'Analyzing visual signature…' : 'Match found';
  const recognized = scanPhase >= 2;
  return (
    <div className="scanScreen">
      <Img src={artwork.image} alt={artwork.title} />
      <div className="shade" />
      <div className="scanFrame" />
      <div className="scanLine" />
      <div className="corner topLeft" /><div className="corner topRight" /><div className="corner bottomLeft" /><div className="corner bottomRight" />
      <div className="cameraPill">Camera active</div>
      <div className="statusPill" style={recognized ? { backgroundColor: artwork.partnerColor, color: artwork.partnerText } : undefined}>{status}</div>
      <div className="glassCard"><span>{recognized ? 'Recognized artwork' : 'Recognition in progress'}</span><strong>{recognized ? artwork.title : 'Hold camera on artwork'}</strong></div>
    </div>
  );
}

function RevealScreen({ artwork }) {
  return (
    <div className="revealScreen">
      <Img src={artwork.image} alt={artwork.title} />
      <div className="revealGradient" />
      <div className="revealCopy">
        <Pill dark style={{ backgroundColor: artwork.partnerColor, color: artwork.partnerText }}>{artwork.partner} unlocked</Pill>
        <h2>{artwork.shortTitle}</h2>
        <p>{artwork.subtitle}</p>
      </div>
    </div>
  );
}

function ExperienceScreen({ artwork }) {
  return (
    <div className="panel experiencePanel">
      <div className="sectionLabel">Experience layer</div>
      <h2>Not information.<br />Cultural access.</h2>
      <div className="whiteBlock"><strong>Why Yann chose this work</strong><p>{artwork.reason}</p></div>
      <div className="whiteBlock small"><strong>Cultural anecdote</strong><p>{artwork.anecdote}</p></div>
      <div className="chipGrid">{artwork.layers.map((layer) => <span key={layer}>{layer}</span>)}</div>
    </div>
  );
}

function MakingOfScreen({ artwork }) {
  const hasVideo = Boolean(artwork.video);
  return (
    <div className="videoScreen">
      {hasVideo ? <video src={artwork.video} poster={artwork.image} muted autoPlay playsInline loop preload="auto" /> : <Img src={artwork.makingOf || artwork.image} alt={`${artwork.shortTitle} making-of`} />}
      <div className="videoGradient" />
      <div className="videoLabel"><span>{hasVideo ? 'Live making-of' : 'Making-of layer'}</span><strong>{artwork.shortTitle}</strong><p>{artwork.id === 'serena' ? 'materials / painting / detail' : 'studio process / objects / memory'}</p></div>
    </div>
  );
}

function PartnerScreen({ artwork }) {
  return (
    <div className={`panel partnerPanel v8Partner v8Partner-${artwork.id}`}>
      <div className="v8PartnerHero" style={{ backgroundColor: artwork.partnerColor, color: artwork.partnerText }}>
        <div className="v8PartnerKicker">Partner layer</div>
        <h2>Powered by<br />{artwork.partner}.</h2>
        <p>{artwork.sponsorFeature}</p>
      </div>
      <div className="v8Collection">
        <div className="v8CollectionHeader">{artwork.collectionTitle}</div>
        <div className="v8CollectionGrid">
          {artwork.sponsorItems.map((item) => (
            <div className="v8CollectionItem" key={`${artwork.id}-${item.title}`}>
              <Img src={item.image} alt={item.title} />
              <div className="v8Shade" />
              <span>{item.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mobilePartnerLegacy">
        <div className="sectionLabel">Partner layer</div>
        <h2>Powered by<br />{artwork.partner}.</h2>
        <div className="mobilePartnerHero" style={{ backgroundColor: artwork.partnerColor, color: artwork.partnerText }}>
          <span>{artwork.vertical} / {artwork.partner}</span>
          <strong>{artwork.sponsorFeature}</strong>
        </div>
        <div className="mobileCollectionHeader">{artwork.collectionTitle}</div>
        <div className={`mobileCollectionGrid mobileGrid${artwork.collectionGrid}`}>
          {artwork.sponsorItems.map((item) => (
            <div className="mobileCollectionItem" key={`mobile-${artwork.id}-${item.title}`}>
              <Img src={item.image} alt={item.title} />
              <span>{item.title}</span>
            </div>
          ))}
        </div>
        <div className="chipGrid mobilePartnerChips">{artwork.layers.slice(0, 4).map((layer) => <span key={layer}>{layer}</span>)}</div>
      </div>
    </div>
  );
}

function FashionScreen() {
  return (
    <div className="panel fashionPanel">
      <div className="sectionLabel">Fashion / Timberland</div>
      <h2>Blackstreet.<br />Style as culture.</h2>
      <div className="fashionGrid"><div className="big"><Img src={ASSETS.blackstreet} alt="Blackstreet" /></div><Img src={ASSETS.blackstreetDraft} alt="Blackstreet draft" /><Img src={ASSETS.timberlandCloseup} alt="Timberland detail" /></div>
      <div className="chipGrid two"><span>Fashion story</span><span>Boot detail</span></div>
    </div>
  );
}

function MemoryScreen() {
  return (
    <div className="panel memoryPanel">
      <div><div className="sectionLabel">Memory pass</div><h2>A visit<br />people keep.</h2><p>Artwork, story, making-of, partner layer and recap become a saved digital object.</p></div>
      <div className="memoryCard"><span>Physical Edition Pass</span><strong>4 worlds unlocked</strong><small>Music • Movies • Sport • Fashion</small></div>
    </div>
  );
}

function ProofScreen() {
  const data = [['Visitors', '12.4K'], ['Scan rate', '68%'], ['Avg session', '04:18'], ['CRM opt-in', '37%'], ['Sponsor recall', '71%'], ['Memory saves', '5.8K']];
  return <div className="panel proofPanel"><div className="sectionLabel">Operator proof</div><h2>Measurable<br />engagement.</h2><div className="metricGrid">{data.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div>;
}

function CloseScreen() {
  return <div className="closeScreen"><div className="sectionLabel light">Physical Edition Interactive</div><h2>Scan the artwork.<br />Unlock the culture.</h2><p>A premium companion for physical art, brands and cities.</p></div>;
}

function CurrentScreen({ scene, scanPhase }) {
  const artwork = artworks[scene.artworkIndex];
  if (scene.id === 'intro') return <IntroScreen />;
  if (scene.id === 'universe') return <UniverseScreen activeIndex={scene.artworkIndex} />;
  if (scene.id === 'scan') return <ScanScreen artwork={artwork} scanPhase={scanPhase} />;
  if (scene.id === 'reveal') return <RevealScreen artwork={artwork} />;
  if (scene.id === 'experience') return <ExperienceScreen artwork={artwork} />;
  if (scene.id === 'makingof') return <MakingOfScreen artwork={artwork} />;
  if (scene.id === 'partner') return <PartnerScreen artwork={artwork} />;
  if (scene.id === 'fashion') return <FashionScreen />;
  if (scene.id === 'memory') return <MemoryScreen />;
  if (scene.id === 'proof') return <ProofScreen />;
  return <CloseScreen />;
}

function SideBubble({ scene }) {
  return (
    <>
      <div className={`sideBubble desktopBubble ${scene.side === 'left' ? 'bubbleLeft' : 'bubbleRight'}`}><div key={`${scene.id}-${scene.label}`}>{scene.label}</div></div>
      <div className="mobileBubble"><div key={`mobile-${scene.id}-${scene.label}`}>{scene.label}</div></div>
    </>
  );
}

export default function PhysicalEditionKeynoteV8StrikingUI() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [scanPhase, setScanPhase] = useState(0);
  const scene = scenes[sceneIndex];

  useEffect(() => {
    const timer = setTimeout(() => setSceneIndex((prev) => (prev + 1) % scenes.length), scene.duration);
    return () => clearTimeout(timer);
  }, [sceneIndex, scene.duration]);

  useEffect(() => {
    setScanPhase(0);
    if (scene.id !== 'scan') return undefined;
    const t1 = setTimeout(() => setScanPhase(1), 900);
    const t2 = setTimeout(() => setScanPhase(2), 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [sceneIndex, scene.id]);

  return (
    <div className="keynoteRoot">
      <style>{css}</style>
      <div className="brand desktopOnly">Physical Edition Interactive</div>
      <div className="version desktopOnly">Keynote V13</div>
      <SideBubble scene={scene} />
      <div key={`${scene.id}-${sceneIndex}`} className="phoneCamera"><PhoneFrame><CurrentScreen scene={scene} scanPhase={scanPhase} /></PhoneFrame></div>
      <div className="dots">{scenes.map((item, index) => <button key={`${item.id}-${index}`} aria-label={item.label} onClick={() => setSceneIndex(index)} className={index === sceneIndex ? 'activeDot' : ''} />)}</div>
    </div>
  );
}

const css = `
  :root{--cream:#f6f0e7;--ink:#0b0a08;--muted:#756d65;--brown:#9b5a2e;}
  *{box-sizing:border-box} body{margin:0;background:var(--cream)}
  .keynoteRoot{position:relative;display:flex;min-height:100svh;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(circle at 22% 0%,rgba(255,255,255,.95),transparent 30%),radial-gradient(circle at 85% 70%,rgba(155,90,46,.14),transparent 30%),#f6f0e7;color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;padding:14px;}
  .img{width:100%;height:100%;object-fit:cover}.brand,.version{position:absolute;top:28px;font-size:11px;font-weight:800;letter-spacing:.28em;text-transform:uppercase;color:rgba(30,25,20,.42)}.brand{left:30px}.version{right:30px}.desktopOnly{display:block}.phoneCamera{animation:phoneCamera 2.9s ease-out forwards;will-change:transform,opacity}@keyframes phoneCamera{0%{opacity:0;transform:translateY(18px) scale(.982)}16%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:1;transform:translateY(-4px) scale(1.018)}}
  .phoneFrame{width:min(78vw,390px);height:min(78svh,760px);min-height:560px;border-radius:56px;background:#050505;padding:12px;box-shadow:0 42px 120px rgba(10,8,6,.24)}.phoneInner{position:relative;height:100%;overflow:hidden;border-radius:44px;background:#f6f0e7}.speaker{position:absolute;z-index:10;left:50%;top:18px;width:90px;height:7px;transform:translateX(-50%);border-radius:999px;background:#d8d2cb}.screen{height:100%;overflow:hidden}.panel{height:100%;display:flex;flex-direction:column;background:#f6f0e7;padding:56px 24px 24px}.introPanel,.memoryPanel{justify-content:space-between}.sectionLabel{display:inline-flex;width:max-content;color:var(--brown);font-size:10px;font-weight:950;letter-spacing:.28em;text-transform:uppercase}.light{color:rgba(255,255,255,.46)}.pill{display:inline-flex;border-radius:999px;background:#fff;padding:8px 12px;color:var(--muted);font-size:9px;font-weight:950;letter-spacing:.22em;text-transform:uppercase;box-shadow:0 10px 25px rgba(20,16,11,.07)}.darkPill{color:#fff}.topRow{display:flex;align-items:center;justify-content:space-between}.topRow span{font-size:12px;font-weight:700;color:#aaa39b}.panel h1,.panel h2{margin:18px 0 12px;font-size:43px;line-height:.88;letter-spacing:-.08em;font-weight:950}.panel h2{font-size:39px}.panel p{margin:0;color:var(--muted);font-size:15px;line-height:1.42}.introCard,.whiteBlock{border-radius:26px;background:#fff;padding:18px;box-shadow:0 10px 28px rgba(20,16,11,.08)}.introCard strong,.whiteBlock strong{font-size:15px}.introCard p,.whiteBlock p{margin-top:8px;font-size:13px;line-height:1.38}.whiteBlock{margin-top:12px}.whiteBlock.small p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.chipGrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px}.chipGrid span{border-radius:999px;background:#fff;padding:13px 9px;text-align:center;font-size:9px;font-weight:950;letter-spacing:.13em;text-transform:uppercase;box-shadow:0 8px 22px rgba(20,16,11,.06)}
  .v8Universe{padding:40px 20px 20px;gap:0}.v8Universe h2{margin:12px 0 8px;font-size:33px;line-height:.88;letter-spacing:-.085em}.v8Universe p{max-width:96%;font-size:12.5px;line-height:1.26;color:var(--muted)}.v8UniverseGrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;flex:1;min-height:0}.v8UniverseCard{position:relative;overflow:hidden;min-height:0;border-radius:24px;background:#111;box-shadow:0 14px 34px rgba(20,16,11,.16);transform:translateZ(0)}.v8UniverseCard.active{outline:2px solid #050505;outline-offset:2px;transform:scale(1.012)}.v8UniverseCard .img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.v8Shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 28%,rgba(0,0,0,.82) 100%)}.v8UniverseCopy{position:absolute;left:11px;right:10px;bottom:11px;color:#fff}.v8UniverseCopy span{display:block;font-size:6.5px;font-weight:950;letter-spacing:.18em;text-transform:uppercase}.v8UniverseCopy strong{display:block;margin-top:4px;font-size:18px;line-height:.95;letter-spacing:-.055em}.v8UniverseCopy small{display:-webkit-box;margin-top:4px;color:rgba(255,255,255,.72);font-size:10.5px;line-height:1.15;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .scanScreen,.revealScreen,.videoScreen{position:relative;height:100%;background:#050505;overflow:hidden}.shade{position:absolute;inset:0;background:rgba(0,0,0,.26)}.scanFrame{position:absolute;inset:92px 34px 154px;border:2px solid rgba(255,255,255,.95);border-radius:30px}.scanLine{position:absolute;left:48px;right:48px;top:22%;height:2px;background:#fff;box-shadow:0 0 24px #fff;animation:scanline 1.35s linear infinite}@keyframes scanline{0%{top:22%;opacity:.35}50%{opacity:1}100%{top:70%;opacity:.35}}.corner{position:absolute;width:42px;height:42px;border-color:#fff}.topLeft{left:70px;top:86px;border-left:2px solid;border-top:2px solid}.topRight{right:70px;top:86px;border-right:2px solid;border-top:2px solid}.bottomLeft{left:70px;bottom:154px;border-left:2px solid;border-bottom:2px solid}.bottomRight{right:70px;bottom:154px;border-right:2px solid;border-bottom:2px solid}.cameraPill,.statusPill{position:absolute;top:58px;border-radius:999px;background:rgba(0,0,0,.65);color:white;padding:10px 12px;font-size:8px;font-weight:950;letter-spacing:.16em;text-transform:uppercase}.cameraPill{left:18px}.statusPill{right:18px}.glassCard{position:absolute;left:18px;right:18px;bottom:20px;border-radius:26px;background:rgba(0,0,0,.72);backdrop-filter:blur(16px);color:#fff;padding:16px}.glassCard span{display:block;color:rgba(255,255,255,.55);font-size:8px;font-weight:950;letter-spacing:.22em;text-transform:uppercase}.glassCard strong{display:block;margin-top:7px;font-size:18px;line-height:1.08}.revealGradient,.videoGradient{position:absolute;inset:0;background:linear-gradient(180deg,transparent 35%,rgba(0,0,0,.84) 100%)}.revealCopy,.videoLabel{position:absolute;left:22px;right:22px;bottom:26px;color:#fff}.revealCopy h2{margin:13px 0 7px;font-size:50px;line-height:.85;letter-spacing:-.085em}.revealCopy p,.videoLabel p{margin:0;color:rgba(255,255,255,.72);font-size:15px;line-height:1.35}.videoScreen video{width:100%;height:100%;object-fit:cover}.videoLabel span{display:block;color:rgba(255,255,255,.55);font-size:9px;font-weight:950;letter-spacing:.22em}.videoLabel strong{display:block;margin:7px 0 4px;font-size:42px;letter-spacing:-.08em}
  .v8Partner{padding:40px 20px 20px;gap:14px}.v8PartnerHero{border-radius:30px;padding:20px 22px;min-height:150px;display:flex;flex-direction:column;justify-content:center;box-shadow:0 14px 34px rgba(20,16,11,.13)}.v8PartnerKicker{font-size:8px;font-weight:950;letter-spacing:.24em;text-transform:uppercase;opacity:.68}.v8PartnerHero h2{margin:11px 0 0!important;font-size:34px!important;line-height:.86!important;letter-spacing:-.09em!important;color:inherit}.v8PartnerHero p{margin:10px 0 0!important;font-size:14px!important;line-height:1.18!important;color:inherit;opacity:.72}.v8Collection{flex:1;min-height:0;border-radius:30px;background:#fff;padding:16px;box-shadow:0 18px 42px rgba(20,16,11,.12);display:flex;flex-direction:column}.v8CollectionHeader{font-size:21px;font-weight:950;line-height:1;letter-spacing:-.06em;color:#050505}.v8CollectionGrid{display:grid;gap:10px;margin-top:13px;flex:1;min-height:0}.v8Partner-jayz .v8CollectionGrid,.v8Partner-eddie .v8CollectionGrid{grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr)}.v8Partner-serena .v8CollectionGrid{grid-template-columns:repeat(2,1fr);grid-template-rows:1fr}.v8Partner-blackstreet .v8CollectionGrid{grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(2,1fr)}.v8CollectionItem{position:relative;overflow:hidden;min-height:0;border-radius:20px;background:#111;box-shadow:0 10px 26px rgba(20,16,11,.14)}.v8CollectionItem .img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.v8CollectionItem span{position:absolute;z-index:2;left:9px;right:8px;bottom:9px;color:#fff;font-size:8px;font-weight:950;line-height:1.05;letter-spacing:.06em;text-transform:uppercase;text-shadow:0 2px 10px rgba(0,0,0,.4)}.v8Partner-serena .v8CollectionItem span,.v8Partner-blackstreet .v8CollectionItem span{font-size:9px}.v8Partner-serena .v8CollectionHeader,.v8Partner-blackstreet .v8CollectionHeader{font-size:22px}
  .fashionGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.fashionGrid img{height:122px;border-radius:20px}.fashionGrid .big{grid-column:1/-1;height:184px;border-radius:22px;overflow:hidden}.memoryCard{border-radius:30px;background:#050505;color:#fff;padding:22px}.memoryCard span{font-size:9px;font-weight:950;letter-spacing:.22em;color:rgba(255,255,255,.45);text-transform:uppercase}.memoryCard strong{display:block;margin-top:14px;font-size:34px;line-height:.92;letter-spacing:-.07em}.memoryCard small{display:block;margin-top:12px;color:rgba(255,255,255,.62);font-size:13px}.metricGrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px}.metricGrid div{border-radius:21px;background:#fff;padding:14px;box-shadow:0 10px 25px rgba(20,16,11,.07)}.metricGrid span{font-size:8px;font-weight:950;letter-spacing:.16em;color:var(--muted);text-transform:uppercase}.metricGrid strong{display:block;margin-top:6px;font-size:27px;letter-spacing:-.06em}.closeScreen{height:100%;display:flex;flex-direction:column;justify-content:center;background:#050505;color:#fff;padding:30px}.closeScreen h2{margin:18px 0 14px;font-size:50px;line-height:.88;letter-spacing:-.08em}.closeScreen p{margin:0;color:rgba(255,255,255,.62);font-size:16px;line-height:1.45}.sideBubble{pointer-events:none;position:absolute;top:50%;z-index:5;transform:translateY(-50%)}.sideBubble div,.mobileBubble div{animation:bubble .45s ease-out forwards;background:#fff;color:#0b0a08;box-shadow:0 20px 50px rgba(0,0,0,.14)}.sideBubble div{border-radius:24px;padding:18px 22px;font-size:16px;font-weight:800}.bubbleLeft{left:7vw}.bubbleRight{right:7vw}.mobileBubble{display:none;pointer-events:none;position:absolute;left:50%;bottom:58px;z-index:20;transform:translateX(-50%)}.mobileBubble div{white-space:nowrap;border-radius:999px;padding:12px 18px;font-size:13px;font-weight:800}@keyframes bubble{0%{opacity:0;transform:translateY(14px) scale(.96)}100%{opacity:1;transform:translateY(0) scale(1)}}.dots{position:absolute;left:50%;bottom:22px;z-index:25;display:flex;gap:6px;transform:translateX(-50%)}.dots button{border:0;height:6px;width:8px;border-radius:999px;background:#d0c9c1;transition:.25s}.dots .activeDot{width:34px;background:#0b0a08}

  /* Mobile safety fallback: restores the validated V5 mobile composition while keeping V8 desktop striking UI. */
  .mobileUniverseTitle,.mobileUniverseCopy,.mobileUniverseList,.mobilePartnerLegacy{display:none}
  .mobileUniverseList{gap:6px;margin-top:9px}.mobileUniverseItem{display:flex;gap:7px;align-items:center;padding:6px;border-radius:16px;background:#fff;box-shadow:0 10px 25px rgba(20,16,11,.08);transition:.25s}.mobileUniverseItem.active{outline:2px solid #050505;outline-offset:2px}.mobileUniverseThumb{width:43px;height:43px;overflow:hidden;border-radius:10px;flex:0 0 auto}.mobileUniverseText{min-width:0}.mobileUniverseText span{display:block;font-size:5.5px;font-weight:950;letter-spacing:.16em;text-transform:uppercase}.mobileUniverseText strong{display:block;margin-top:3px;font-size:12px;line-height:1.03;letter-spacing:-.045em}.mobileUniverseText small{display:-webkit-box;margin-top:1px;color:var(--muted);font-size:9px;line-height:1.18;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
  .mobilePartnerLegacy{height:100%;flex-direction:column}.mobilePartnerHero{border-radius:24px;padding:18px 20px;margin-top:12px;min-height:122px;display:flex;flex-direction:column;justify-content:center}.mobilePartnerHero span{font-size:7px;font-weight:950;letter-spacing:.18em;text-transform:uppercase;opacity:.65}.mobilePartnerHero strong{display:block;margin-top:8px;font-size:21px;line-height:1;letter-spacing:-.05em}.mobileCollectionHeader{margin-top:12px;font-size:17px;font-weight:950;line-height:1;letter-spacing:-.055em;color:var(--ink)}.mobileCollectionGrid{display:grid;gap:7px;margin-top:10px}.mobileGrid3{grid-template-columns:repeat(3,1fr)}.mobileGrid2{grid-template-columns:repeat(2,1fr)}.mobileCollectionItem{position:relative;min-height:62px;overflow:hidden;border-radius:14px;background:#111;box-shadow:0 8px 20px rgba(20,16,11,.12)}.mobileCollectionItem:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 34%,rgba(0,0,0,.66) 100%)}.mobileCollectionItem span{position:absolute;z-index:2;left:6px;right:6px;bottom:6px;color:#fff;font-size:6px;font-weight:900;line-height:1.1;letter-spacing:.04em;text-transform:uppercase}.mobilePartnerChips{margin-top:10px}.mobilePartnerChips span{font-size:7px;padding:8px 6px}

  @media(max-width:860px){.keynoteRoot{padding:10px 8px 68px}.desktopOnly{display:none}.phoneFrame{width:min(86vw,340px);height:min(72svh,650px);min-height:500px;border-radius:46px;padding:10px}.phoneInner{border-radius:36px}.speaker{top:14px;width:72px;height:6px}.panel{padding:46px 18px 18px}.panel h1{font-size:35px}.panel h2{font-size:31px}.panel p{font-size:14px}.v8Universe{padding:36px 14px 14px}.v8Universe h2{font-size:28px;margin:9px 0 6px}.v8Universe p{font-size:10.8px;line-height:1.22}.v8UniverseGrid{gap:7px;margin-top:10px}.v8UniverseCard{border-radius:18px}.v8UniverseCopy{left:8px;right:8px;bottom:8px}.v8UniverseCopy span{font-size:5.4px;letter-spacing:.15em}.v8UniverseCopy strong{font-size:14px}.v8UniverseCopy small{font-size:8.5px;-webkit-line-clamp:2}.scanFrame{inset:78px 28px 130px;border-radius:24px}.scanLine{left:40px;right:40px}.cameraPill,.statusPill{top:50px;font-size:7px;padding:8px 10px}.cameraPill{left:14px}.statusPill{right:14px}.corner{display:none}.glassCard{left:14px;right:14px;bottom:16px;border-radius:22px;padding:14px}.glassCard strong{font-size:16px}.revealCopy,.videoLabel{left:18px;right:18px;bottom:22px}.revealCopy h2{font-size:42px}.videoLabel strong{font-size:36px}.whiteBlock{padding:14px;border-radius:21px}.whiteBlock p{font-size:12px}.chipGrid span{font-size:8px;padding:11px 8px}.v8Partner{padding:36px 14px 14px;gap:10px}.v8PartnerHero{min-height:114px;border-radius:24px;padding:16px 18px}.v8PartnerKicker{font-size:6.5px}.v8PartnerHero h2{font-size:28px!important}.v8PartnerHero p{font-size:11.5px!important;margin-top:8px!important}.v8Collection{padding:12px;border-radius:24px}.v8CollectionHeader{font-size:17px}.v8CollectionGrid{gap:7px;margin-top:9px}.v8CollectionItem{border-radius:15px}.v8CollectionItem span{font-size:6px}.v8Partner-serena .v8CollectionItem span,.v8Partner-blackstreet .v8CollectionItem span{font-size:6.5px}.fashionGrid .big{height:150px}.fashionGrid img{height:92px}.sideBubble{display:none}.mobileBubble{display:block}.dots{bottom:24px}.metricGrid div{padding:12px}.metricGrid strong{font-size:23px}.closeScreen h2{font-size:42px}}
  @media(max-width:390px){.phoneFrame{width:min(88vw,318px);height:min(70svh,600px);min-height:468px}.panel h1{font-size:31px}.panel h2{font-size:28px}.panel{padding-left:15px;padding-right:15px}.v8Universe{padding-top:34px}.v8Universe h2{font-size:25px}.v8Universe p{font-size:10px}.v8UniverseGrid{gap:6px}.v8UniverseCopy strong{font-size:12.5px}.v8UniverseCopy small{font-size:7.8px}.revealCopy h2{font-size:37px}.videoLabel strong{font-size:32px}.mobileBubble{bottom:54px}.mobileBubble div{font-size:12px;padding:11px 15px}.v8Partner{padding-top:34px}.v8PartnerHero{min-height:104px;padding:14px 16px}.v8PartnerHero h2{font-size:25px!important}.v8PartnerHero p{font-size:10.5px!important}.v8CollectionHeader{font-size:15px}.v8CollectionGrid{gap:6px}.v8CollectionItem span{font-size:5.5px}.fashionGrid .big{height:128px}.fashionGrid img{height:78px}}
  @media(max-width:860px){.phoneFrame{width:min(86vw,340px)!important;height:min(72svh,650px)!important;min-height:500px!important;border-radius:46px!important;padding:10px!important}.phoneCamera{transform:none!important}.v8Universe{padding:38px 15px 14px!important}.desktopUniverseTitle,.desktopUniverseCopy,.v8UniverseGrid{display:none!important}.mobileUniverseTitle,.mobileUniverseCopy{display:block!important}.mobileUniverseTitle{font-size:28px!important;margin:10px 0 7px!important;line-height:.88!important;letter-spacing:-.08em!important}.mobileUniverseCopy{font-size:11.5px!important;line-height:1.25!important;max-width:94%!important;color:var(--muted)!important}.mobileUniverseList{display:grid!important}.v8Partner{padding:38px 15px 16px!important;gap:0!important}.v8PartnerHero,.v8Collection{display:none!important}.mobilePartnerLegacy{display:flex!important}}
  @media(max-width:390px){.phoneFrame{width:min(88vw,318px)!important;height:min(70svh,600px)!important;min-height:468px!important}.v8Universe{padding-top:36px!important}.mobileUniverseTitle{font-size:26px!important}.mobileUniverseThumb{width:40px;height:40px}.mobileUniverseText strong{font-size:11px}.mobileUniverseText small{font-size:8.5px}.mobilePartnerHero{min-height:104px;padding:14px 16px}.mobilePartnerHero strong{font-size:18px}.mobileCollectionItem{min-height:55px}.mobileCollectionItem span{font-size:5.5px}.mobileCollectionHeader{font-size:15px}}

`;
