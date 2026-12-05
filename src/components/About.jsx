import { useMemo, useState } from 'react';
import { Layers, MonitorSmartphone, Sparkles } from 'lucide-react';
import { aboutData, skillCategories } from '../data/portfolioData.js';
import { SkillIcon } from './Icons.jsx';
import { Reveal } from './Reveal.jsx';

const PILLAR_ICONS = [MonitorSmartphone, Sparkles, Layers];

export function About({ skills }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'all') return skills;
    return skills.filter((skill) => skill.category === selectedCategory);
  }, [skills, selectedCategory]);

  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">{aboutData.eyebrow}</span>
            <h2 className="section-title">{aboutData.title}</h2>
            <p className="section-subtitle">{aboutData.description}</p>
          </div>
        </Reveal>

        <div className="pillars-grid">
          {aboutData.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.title} delay={index * 75}>
                <article className="pillar-card">
                  <div className="pillar-card__icon">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={100}>
          <div className="skills-header">
            <div>
              <h3 className="skills-heading">My Skills &amp; Tech Stack</h3>
              <p className="skills-caption">
                Core web technologies and programming languages I work with.
              </p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter skills by category">
              {skillCategories.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <Reveal key={skill.id} delay={(index % 6) * 55}>
              <article
                className="skill-card"
                style={{ '--skill-accent': skill.color }}
              >
                <div className="skill-card__top">
                  <span className="skill-card__icon">
                    <SkillIcon id={skill.id} />
                  </span>
                  <span className="skill-card__level">{skill.level}</span>
                </div>
                <h4 className="skill-card__title">{skill.name}</h4>
                <p className="skill-card__desc">{skill.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
