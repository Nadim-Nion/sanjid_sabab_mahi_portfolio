import portrait from '../assets/sanjid-dp.webp';
import { ngoWebsite } from '../data';
export const Story = () => (
  <section id="Story" className="wrap blockspace editorial" data-reveal>
    <figure className="story-portrait"><img src={portrait} alt="Sanjid Sabab Mahi" loading="lazy" width={211} height={269}/><figcaption>01 — The person behind the journey</figcaption></figure>
    <div><div className="label">Chapter 01 / My story</div><h2>Curiosity meets <em>compassion.</em></h2><p className="lead">My journey connects scientific curiosity with community service.</p><p>I am a science student from Tangail, Bangladesh. My academic interests in computer science, mathematics and astrophysics have taken me beyond the classroom into international competitions and robotics.</p><p>Working with volunteers at the science carnival and organizing community initiatives through One Day One Hope has given me opportunities to put teamwork and leadership into practice.</p><a className="text-link" href="#Education">Discover my academic journey ↘</a></div>
  </section>
);
export const Vision = () => (
  <section className="manifesto" data-reveal><div className="wrap blockspace"><div className="label">Chapter 02 / A sense of purpose</div><h2>Learning with curiosity.<br/><em>Leading with compassion.</em></h2><p>Science and service are two complementary ways to engage with the world. My portfolio brings together academic exploration, collaborative leadership and community action.</p><a className="text-link" href={ngoWebsite.url}>Discover One Day One Hope ↗</a></div></section>
);
