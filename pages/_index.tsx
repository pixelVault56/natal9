import React, { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { useScrollReveal } from "../helpers/useScrollReveal";
import styles from "./_index.module.css";

const INSTAGRAM_URL = "https://www.instagram.com/pixel_corestudios?fqnt=MXJhd2NwNmpvZHNxZw==";
const games = [
  { icon: "🐦", name: "Flappy Pro 12.0", note: "O arcade de voo da central de jogos.", tag: "Arcade" },
  { icon: "⭐", name: "Star Rush", note: "Aventura de plataforma em fases.", tag: "Plataforma" },
  { icon: "🏫", name: "Aula Bugada", note: "Uma dose de caos em clima escolar.", tag: "Aventura" },
  { icon: "🐍", name: "Snake Quest", note: "A clássica aventura da cobrinha.", tag: "Clássico" },
  { icon: "🌻", name: "Jardim vs Zumbis", note: "Um jardim que não vai se defender sozinho.", tag: "Estratégia" },
  { icon: "🎮", name: "Turno Morto", note: "A pizzaria fecha. O turno não.", tag: "Terror" },
];
const prizes = ["Uma estrela extra para sua coleção ⭐", "Você desbloqueou +100 de espírito natalino 🎄", "Achievement: Sobreviveu ao trenó turbo 🛷", "Um abraço pixelado da Pixel Vault 💚", "Presente lendário encontrado: boas festas! 🎁"];

function Countdown() {
  const [remaining, setRemaining] = useState(() => Math.max(0, new Date(2026, 11, 25, 0, 0, 0).getTime() - Date.now()));
  useEffect(() => {
    const update = () => setRemaining(Math.max(0, new Date(2026, 11, 25, 0, 0, 0).getTime() - Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (remaining === 0) {
    return <div className={`${styles.countdown} ${styles.countdownCelebration}`} role="status" aria-live="polite"><p>FELIZ NATAL! 🎄</p></div>;
  }
  return (
    <div className={styles.countdown} aria-label="Contagem regressiva para 25 de dezembro de 2026 à meia-noite">
      <div className={styles.countdownHeading}><span>⏳ CONTAGEM REGRESSIVA</span><span>ATÉ 25.12.2026 · 00:00</span></div>
      <div className={styles.countdownDigits}>
        {[["DIAS", days], ["HORAS", hours], ["MIN", minutes], ["SEG", seconds]].map(([label, value]) => (
          <div className={styles.countdownUnit} key={label}><strong>{String(value).padStart(2, "0")}</strong><small>{label}</small></div>
        ))}
      </div>
      <p>{remaining === 0 ? "CHEGOU O DIA DE NATAL! 🎄" : "O NATAL ESTÁ QUASE AÍ. PREPARE-SE!"}</p>
    </div>
  );
}

export default function HomePage() {
  const [prizeIndex, setPrizeIndex] = useState(-1);
  const [collectedStars, setCollectedStars] = useState<number[]>([]);
  const heroReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const gamesReveal = useScrollReveal();
  const funReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  function collectStar(index: number) {
    setCollectedStars(current => current.includes(index) || current.length >= 5 ? current : [...current, index]);
  }

  return (
    <main className={styles.site}>
      <div className={styles.topline}><span>PIXEL VAULT</span><span>EDIÇÃO ESPECIAL DE NATAL · 24 DE DEZEMBRO</span><span>🎄 2026</span></div>
      <header className={styles.header}>
        <a className={styles.brand} href="#inicio" aria-label="Pixel Vault Natal, início"><span className={styles.brandMark}>PV<span>✦</span></span><span>PIXEL VAULT<small>JOGOS & EXPERIÊNCIAS</small></span></a>
        <nav className={styles.nav} aria-label="Navegação principal"><a href="#sobre">Sobre</a><a href="#jogos">Universos</a><a href="#experiencias">Surpresas</a><a href="#depoimentos">Manifesto</a><a href="#contato">Contato</a></nav>
        <a className={styles.headerCta} href="#contato">Fale com a gente <span>↗</span></a>
      </header>

      <section className={styles.hero} id="inicio" ref={heroReveal}>
        <div className={styles.heroNoise} />
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}><span className={styles.liveDot} /> O PRIMEIRO NATAL DE VERDADE DA PIXEL VAULT</div>
          <h1>UM NATAL<br /><em>FORA DO</em><br /> <span>JOGO.</span></h1>
          <p className={styles.heroText}>O espírito natalino invadiu nossos universos. Prepare-se para uma celebração cheia de pixels, surpresas e aquele caos gostoso de fim de fase.</p>
          <div className={styles.heroActions}><a className={styles.primaryCta} href="#experiencias">Explorar o evento <span>↘</span></a><a className={styles.textCta} href="#jogos">Conhecer os jogos <span>→</span></a></div>
          <Countdown />
          <button type="button" className={`${styles.huntStar} ${collectedStars.includes(0) ? styles.starCollected : ''}`} onClick={() => collectStar(0)} disabled={collectedStars.includes(0)} aria-label="Coletar estrela secreta 1">{collectedStars.includes(0) ? "✓" : "✦"}</button><div className={styles.heroFoot}><span>24.12</span><span>UM EVENTO DA PIXEL VAULT</span><span>FEITO DE PIXELS E CARINHO</span></div>
        </div>
        <div className={styles.heroArt} aria-label="Ilustração de presente natalino em estilo arcade">
          <div className={`${styles.orbit} ${styles.orbitOne}`} /><div className={`${styles.orbit} ${styles.orbitTwo}`} />
          <span className={`${styles.floatEmoji} ${styles.emojiOne}`}>✦</span><span className={`${styles.floatEmoji} ${styles.emojiTwo}`}>❄</span><span className={`${styles.floatEmoji} ${styles.emojiThree}`}>★</span>
          <div className={styles.gift}><div className={styles.giftLid}><i /></div><div className={styles.giftBox}><div className={styles.ribbonVertical} /><div className={styles.ribbonHorizontal} /></div><div className={styles.giftShadow} /></div>
          <div className={styles.sticker}>PRESS<br />START <b>✦</b></div>
          <div className={styles.heroCaption}>A MAGIA ESTÁ<br />NO PRÓXIMO NÍVEL.</div>
        </div>
        <div className={styles.scrollHint}>ROLE PARA DESCOBRIR <span>↓</span></div>
      </section>

      <section className={styles.ticker} aria-label="Mensagem de boas festas"><div>🎁 BOAS FESTAS, PLAYER ONE <b>✳</b> MAIS JOGOS, MAIS MAGIA <b>✳</b> PIXEL VAULT CHRISTMAS <b>✳</b> BOAS FESTAS, PLAYER ONE <b>✳</b> MAIS JOGOS, MAIS MAGIA <b>✳</b> PIXEL VAULT CHRISTMAS <b>✳</b></div></section>

      <section className={styles.about} id="sobre" ref={aboutReveal}>
        <div className={styles.sectionLabel}><span>01 / SOBRE O EVENTO</span><span>UMA NOVA TRADIÇÃO COMEÇA</span></div>
        <div className={styles.aboutGrid}><div><p className={styles.kicker}>NÃO É SÓ MAIS UMA ATUALIZAÇÃO.</p><h2>É HORA DE<br /><span>JOGAR JUNTO.</span></h2></div><div className={styles.aboutBody}><p>O roadmap da Pixel Vault marca <strong>24/12</strong> como o primeiro evento de Natal de verdade do estúdio. E a ideia é simples: celebrar a comunidade que acompanha cada fase, cada ideia e cada mundo que a gente cria.</p><p>Este espaço reúne o clima da festa e os universos do estúdio. Os detalhes específicos do evento ainda estão em planejamento, então nada de inventar horário secreto ou recompensa que não foi anunciada. 👀</p><button type="button" className={`${styles.huntStar} ${collectedStars.includes(1) ? styles.starCollected : ''}`} onClick={() => collectStar(1)} disabled={collectedStars.includes(1)} aria-label="Coletar estrela secreta 2">{collectedStars.includes(1) ? "✓" : "✦"}</button><div className={styles.factStrip}><div><strong>24<span>/</span>12</strong><small>DATA DO EVENTO</small></div><div><strong>1º</strong><small>NATAL REAL DO ESTÚDIO</small></div><div><strong>PV<span>✦</span></strong><small>UMA COMUNIDADE</small></div></div></div></div>
      </section>

      <section className={styles.games} id="jogos" ref={gamesReveal}>
        <div className={`${styles.sectionLabel} ${styles.light}`}><span>02 / NOSSOS UNIVERSOS</span><span>SEIS PORTAS. MUITAS HISTÓRIAS.</span></div>
        <div className={styles.gamesHeading}><div><p className={styles.kicker}>UM ESTÚDIO, VÁRIOS MUNDOS</p><h2>QUAL VAI SER<br />SEU <span>PRÓXIMO</span><br />LEVEL?</h2></div><p>Uma espiada nos jogos e projetos que fazem parte do universo Pixel Vault. Cada um com sua própria personalidade. Todos convidados para a festa.</p></div>
        <button type="button" className={`${styles.huntStar} ${collectedStars.includes(2) ? styles.starCollected : ''}`} onClick={() => collectStar(2)} disabled={collectedStars.includes(2)} aria-label="Coletar estrela secreta 3">{collectedStars.includes(2) ? "✓" : "✦"}</button><div className={styles.gameGrid}>{games.map((game, index) => <article className={styles.gameCard} key={game.name}><div className={styles.gameCardTop}><span>0{index + 1} / PV</span><span>{game.tag}</span></div><div className={styles.gameIcon}>{game.icon}</div><h3>{game.name}</h3><p>{game.note}</p><div className={styles.gameCardBottom}><span>UNIVERSO PIXEL VAULT</span><span>↗</span></div></article>)}</div>
        <div className={styles.gamesNote}>* A presença dos jogos nesta página apresenta o catálogo do estúdio. Não significa que todos tenham conteúdo natalino confirmado.</div>
      </section>

      <section className={styles.experiences} id="experiencias" ref={funReveal}>
        <div className={styles.sectionLabel}><span>03 / SURPRESAS & SERVIÇOS</span><span>SEU INTERVALO DE NATAL</span></div>
        <div className={styles.experienceIntro}><div><p className={styles.kicker}>ABRA. JOGUE. REPITA.</p><h2>O PRESENTE<br />É <span>A SURPRESA.</span></h2></div><p>Uma pequena brincadeira de Natal para aquecer os dedos. O evento oficial está em planejamento; esta surpresa já está pronta para você testar.</p></div>
        <button type="button" className={`${styles.huntStar} ${collectedStars.includes(3) ? styles.starCollected : ''}`} onClick={() => collectStar(3)} disabled={collectedStars.includes(3)} aria-label="Coletar estrela secreta 4">{collectedStars.includes(3) ? "✓" : "✦"}</button><div className={styles.playArea}>
          <div className={styles.playCard}><div className={styles.playCardHeader}><span>MINIGAME 01</span><span className={styles.statusPill}>JOGÁVEL AGORA</span></div><div className={styles.presentIcon}>🎁</div><h3>Caixa misteriosa</h3><p>Clique para abrir um presente e descobrir sua mensagem secreta.</p><div className={styles.prizeBox} aria-live="polite">{prizeIndex < 0 ? "??? · UM PRESENTE TE ESPERA" : prizes[prizeIndex]}</div><Button onClick={() => setPrizeIndex((prizeIndex + 1) % prizes.length)} size="lg" className={styles.playButton}>{prizeIndex < 0 ? "ABRIR PRESENTE ✦" : "ABRIR OUTRO ↻"}</Button></div>
          <div className={`${styles.playCard} ${styles.scoreCard}`}><div className={styles.playCardHeader}><span>MINIGAME 02</span><span className={styles.statusPill}>TOQUE NAS ESTRELAS</span></div><div className={styles.starHuntIntro}><span>MISSÃO ESPECIAL</span><h3>Caça às 5 estrelas</h3><p>Elas estão escondidas em diferentes partes do site. Explore a página, encontre cada brilho e toque nele para coletar. Cada estrela só vale uma vez!</p></div><div className={styles.scoreCount}><strong>{collectedStars.length}</strong><span>/ 5 ESTRELAS</span></div><div className={styles.scoreTrack}><span style={{ width: `${collectedStars.length * 20}%` }} /></div>{collectedStars.length === 5 ? <p className={styles.starWin} role="status">DESAFIO CONCLUÍDO! ⭐</p> : <p className={styles.starHint}>ENCONTRE AS CINCO ESTRELAS</p>}<Button onClick={() => setCollectedStars([])} size="lg" variant="secondary" className={styles.playButton} disabled={collectedStars.length === 0}>{collectedStars.length === 5 ? "JOGAR DE NOVO ↻" : "REINICIAR DESAFIO ↻"}</Button></div>
        </div>
        <div className={styles.services}><div><span>✳</span><strong>EXPERIÊNCIAS DE JOGO</strong><p>Universos originais e experiências interativas.</p></div><div><span>✳</span><strong>EVENTOS TEMÁTICOS</strong><p>Datas especiais que aproximam os jogos da comunidade.</p></div><div><span>✳</span><strong>CRIAÇÃO PIXEL VAULT</strong><p>Ideias, protótipos e mundos em constante construção.</p></div></div>
      </section>

      <section className={styles.manifesto} id="depoimentos">
        <button type="button" className={`${styles.huntStar} ${collectedStars.includes(4) ? styles.starCollected : ''}`} onClick={() => collectStar(4)} disabled={collectedStars.includes(4)} aria-label="Coletar estrela secreta 5">{collectedStars.includes(4) ? "✓" : "✦"}</button><div className={styles.manifestoMark}>“</div><p className={styles.kicker}>04 / NOSSO MANIFESTO</p><h2>TODO GRANDE<br />JOGO COMEÇA<br />COM <span>ALGUÉM</span><br />QUE ACREDITA.</h2><p className={styles.manifestoText}>Não vamos inventar depoimentos para preencher espaço. Preferimos deixar o convite real: obrigado por fazer parte da jornada Pixel Vault. O próximo capítulo também é seu.</p><div className={styles.signature}>PIXEL VAULT <span>✦</span> DESDE O PRIMEIRO PIXEL</div>
      </section>

      <section className={styles.contact} id="contato" ref={contactReveal}>
        <div className={`${styles.sectionLabel} ${styles.light}`}><span>05 / CONTATO</span><span>VAMOS CONVERSAR?</span></div>
        <div className={styles.contactGrid}><div className={styles.contactCopy}><p className={styles.kicker}>SUA VEZ DE DAR START</p><h2>MANDA UM<br /><span>OI!</span></h2><p>Quer falar sobre os jogos, mandar uma ideia ou acompanhar as novidades? Nosso canal oficial de contato é o Instagram. Toque no botão e fale diretamente com a Pixel Core Studios.</p><div className={styles.contactStamp}>PIXEL<br />VAULT<br /><span>✦</span></div></div>
          <div className={styles.socialCard}><div className={styles.socialIcon}>◎</div><p className={styles.kicker}>CANAL OFICIAL</p><h3>PIXEL CORE<br />STUDIOS</h3><p>Acompanhe as novidades e envie sua mensagem pelo Instagram oficial.</p><a className={styles.instagramButton} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">ABRIR INSTAGRAM <span>↗</span></a><small>instagram.com/pixel_corestudios</small></div>
        </div>
      </section>

      <footer className={styles.footer}><a className={styles.brand} href="#inicio"><span className={styles.brandMark}>PV<span>✦</span></span><span>PIXEL VAULT<small>JOGOS & EXPERIÊNCIAS</small></span></a><p>UM NATAL DE OUTRO NÍVEL.</p><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">INSTAGRAM ↗</a><small>© 2026 PIXEL VAULT · FEITO COM ✦ E UM POUCO DE MAGIA.</small></footer>
    </main>
  );
}

