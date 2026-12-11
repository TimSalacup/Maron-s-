import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animate, inView } from 'motion'
import heroFilm from './assets/plate.mp4'
import poster from './assets/poster.webp'
import bilao from './assets/bilao.webp'
import meal from './assets/meal.webp'
import soup from './assets/soup.webp'
import './App.css'

const order = 'https://www.foodpanda.ph/restaurant/dpk3/marons-filipino-cuisine-food-house';
const directions = 'https://www.google.com/maps/dir/?api=1&destination=14.7162208,121.0420298&destination_place_id=ChIJHegdJvuwlzMRdBuGX9z81ag';
const dishes = [
  ['Ulam & rice','Crispy tilapia, pork sisig and beef tapa for a plate of your own.',meal,'A rice meal with vegetables and dipping sauce'],
  ['Sabaw & noodles','Sinigang, nilagang baka and Batangas lomi for a spoonful of comfort.',soup,'Fish and vegetables in broth'],
  ['For sharing','Gather around pancit luglug by the bilao, fried chicken or a tray of sisig.',bilao,'Rice, meats and sides on a platter']
];
const quotes = [
  ['Their food remains consistently delicious, and it feels like a real chef is behind the dishes.','RP Ambito · Google Maps'],
  ['bet ko yung fried rice saka yung pakbet♥️','Lai · foodpanda'],
  ["We're glad it was really a value for our money.", 'Rhea · foodpanda'],
  ['mainit pa ng dumating.', 'Art · foodpanda'],
  ['Food is Great. Will order again', 'Brenan · foodpanda']
];
gsap.registerPlugin(ScrollTrigger);


function Label({children}) {
  return <p className="eyebrow"><i aria-hidden="true" />{children}</p>
}

function Header() {
  return <header><div className="bar wrap flex items-center justify-between">
    <a className="brand" href="#top" aria-label="Maron’s home">Maron’s<span>.</span></a>
    <nav aria-label="Main navigation"><a href="#menu">Menu</a><a href="#about">About</a><a href="#visit">Visit us</a></nav>
    <a className="pill order" href={order}>Order online ↗</a>
  </div></header>
}

function Hero({enabled}) {
  const section = useRef(null);
  const film = useRef(null);
  const [blocked,setBlocked] = useState(false);
  const [retry,setRetry] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const el = section.current;
    const context = gsap.context(() => {
      const scroll = {trigger:el,start:'top top',end:'bottom top',scrub:0.35,invalidateOnRefresh:true};
      const timeline = gsap.timeline({scrollTrigger:scroll, defaults:{ease:'none',duration:1}});
      timeline.fromTo('.scene video',{scale:1},{scale:1.025,transformOrigin:'right center'},0)
        .fromTo('.herocopy',{y:0},{y:()=>Math.min(el.clientHeight*.09,68)},0);
    },el);
    return () => context.revert();
  },[enabled]);
  useEffect(() => {
    const video = film.current;
    let active = true, visible = false;
    function sync() {
      if (!enabled || !visible || document.hidden) {video.pause(); return;}
      if (!video.hasAttribute('src')) video.src = heroFilm;
      video.play().then(()=>{if(active)setBlocked(false);}).catch(error=>{
        if (active && error.name !== 'AbortError') setBlocked(true);
      });
    }
    const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
    observer.observe(section.current);
    document.addEventListener('visibilitychange',sync);
    sync();
    return () => {active=false;observer.disconnect();document.removeEventListener('visibilitychange',sync);video.pause();};
  },[enabled,retry]);

  return <section className="hero grid overflow-hidden" ref={section}>
    <div className="intro flex items-center"><div className="herocopy">
      <Label>Filipino food house</Label>
      <h1>Kain<br /><em>tayo!</em></h1>
      <p className="lead">Ulam, garlic rice and a little space for merienda. Pull up a chair at Maron’s in Novaliches.</p>
      <a className="pill butter" href="#menu">Explore the menu ↓</a>
    </div></div>
    <figure className="plate relative overflow-hidden">
      <div className="scene absolute"><video ref={film} muted loop playsInline preload="none" poster={poster} aria-hidden="true" /></div>
      {blocked && enabled && <button className="retry" onClick={() => setRetry(n => n + 1)}>Retry video</button>}
    </figure>
  </section>
}

function About() {
  return <section id="about" className="about story"><div className="wrap story-layout">
    <figure className="table-scene" data-depth="" aria-label="A Maron’s rice meal on a checkered table">
      <div className="tablecloth" aria-hidden="true" /><div className="platter-shadow" aria-hidden="true" />
      <img className="table-platter" src={meal} alt="Rice meal with vegetables and dipping sauce" loading="lazy" />
      <span className="citrus citrus-one" aria-hidden="true" /><span className="citrus citrus-two" aria-hidden="true" />
    </figure>
    <div className="story-copy"><Label>About Maron’s</Label><h2>A table in<br /><em>Novaliches.</em></h2>
      <p>On Forest Hill Drive, Maron’s Filipino-Cuisine Food House brings together everyday rice meals and dishes made for sharing. Come for lunch, pick out merienda, or choose a bilao for the whole table.</p>
    </div>
  </div></section>
}

function Menu() {
  return <section id="menu" className="menu-board"><div className="wrap section">
    <Label>On the menu</Label>
    <div className="sectionhead"><h2>What’s cooking?</h2><a className="link" href={order}>Full menu on foodpanda ↗</a></div>
    <div className="dish-grid grid">{dishes.map(([name, description, image, alt], i) =>
      <article className="dish-card" data-depth="" key={name}>
        <div className={'dish-stage motif-' + i}><div className="liner" aria-hidden="true" />
          <img className="dish-photo" src={image} alt={alt} loading="lazy" /><span className="food-shadow" aria-hidden="true" />
        </div>
        <div className="dish-copy"><h3>{name}</h3><p>{description}</p></div>
      </article>
    )}</div>
  </div></section>
}

function Reviews({autoRotate}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  function move(step) {
    setDirection(step);
    setIndex(current => (current + step + quotes.length) % quotes.length);
  }

  useEffect(() => {
    if (!autoRotate) return;
    const timer = window.setTimeout(() => move(1), 7000);
    return () => window.clearTimeout(timer);
  }, [autoRotate, index]);

  return <section className="wrap section" aria-labelledby="reviews-title" aria-roledescription="carousel">
    <Label>From the table</Label><h2 id="reviews-title">In their words.</h2>
    <div className="quotes review-carousel" style={{'--entry-offset': direction * 32 + 'px'}}>
      {quotes.map(([words, by], position) =>
        <figure key={by} aria-hidden={position !== index} inert={position !== index}>
          <blockquote>“{words}”</blockquote>
          <figcaption>{by.endsWith('foodpanda') ? <a href={order + '/reviews'}>{by}</a> : by}</figcaption>
        </figure>
      )}
    </div>
    <div className="review-controls">
      <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}>←</button>
      <span>{index + 1} / {quotes.length}</span>
      <button type="button" aria-label="Next testimonial" onClick={() => move(1)}>→</button>
    </div>
  </section>
}

function Visit() {
  return <footer id="visit"><div className="wrap section"><Label>Find Maron’s</Label>
    <div className="footcols grid">
      <div><h2>See you on<br />Forest Hill Drive.</h2><a className="link" href={directions}>9 Forest Hill Dr, Novaliches, Quezon City ↗</a></div>
      <div><h3>Delivery hours</h3><p>Daily · 11:00 AM – midnight</p><small>Listed by foodpanda for online orders.</small>
        <a className="pill butter" href={order}>Order on foodpanda ↗</a>
      </div>
    </div>
    <div className="end flex items-center justify-between"><span>Maron’s · Filipino Food House</span><a href="#top">Back to top ↑</a></div>
  </div></footer>
}

export default function App() {
  const [reduced,setReduced] = useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const enabled = !reduced && !navigator.connection?.saveData;
  useEffect(()=>{
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    media.addEventListener('change',update);
    return () => media.removeEventListener('change',update);
  },[]);
  useEffect(()=>{
    if (!enabled) return;
    const animations = new Set();
    const depth = gsap.context(() => {
      document.querySelectorAll('[data-depth]').forEach(stage => {
        const isDish = stage.classList.contains('dish-card');
        gsap.fromTo(stage,{'--depth':-1},{
          '--depth':1,ease:'none',
          scrollTrigger:{trigger:stage,start:isDish ? 'top 90%' : 'top bottom',end:isDish ? 'bottom 30%' : 'bottom top',scrub:isDish ? 0.16 : 0.35}
        });
      });
    });
    const nodes = document.querySelectorAll('.dish-copy');
    const stop = inView(nodes,element=>{
      const effect = animate(element,{opacity:[0.75,1]},{duration:.45,ease:'easeOut'});
      animations.add(effect);
    });
    return () => {depth.revert();stop();animations.forEach(effect=>effect.cancel());};
  },[enabled]);

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <Hero enabled={enabled} />
      <div className="strip" aria-hidden="true" />
      <About /><Menu /><Reviews autoRotate={enabled} />
    </main>
    <Visit />
  </>
}
