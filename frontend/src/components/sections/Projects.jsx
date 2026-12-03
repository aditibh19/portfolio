import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Search } from 'lucide-react';
import collection from '../../collection.json';

const github = 'https://github.com/aditibh19/';
const featured = [
  {
    title: 'Nudge', id: 'nudge', image: '/projects/nudge-retrieval.webp', repoUrl: github + 'Nudge',
    description: 'Retrieve a Windows file through Telegram. After checking the sender, Nudge validates Gemini’s chosen action before running its handler.',
    tech: ['Node.js', 'Gemini Flash', 'WebSocket'], alt: 'Nudge returning a requested file in Telegram',
  },
  {
    title: 'EV-OptiGrid', id: 'optigrid', repoUrl: github + 'ev-optigrid',
    description: 'Plan a charge around a target battery level and departure time. EV-OptiGrid ranks hours by rates and congestion, then applies charger limits.',
    tech: ['React', 'Node.js', 'MongoDB', 'Docker'], alt: 'EV-OptiGrid charging schedule with battery target, deadline and charger settings',
    version: 'The earlier Python planner used FastAPI. Version 2 runs the planner in Node.js.',
  },
  {
    title: 'Circle', id: 'circle', image: '/projects/circle-login.webp', repoUrl: github + 'SocialMedia',
    description: 'Share posts, follow friends and send direct messages. MongoDB stores posts and chats. Socket.IO delivers each new message after Express saves it.',
    tech: ['React', 'Express', 'MongoDB', 'Socket.IO'], alt: 'Circle login page with the Welcome back form',
    liveUrl: 'https://social-media-amber-nine.vercel.app/',
  },
];

function ProjectCard({ project, feature = false }) {
  const { title, description, tech, repoUrl, liveUrl, version } = project;
  const image = project.image || (feature ? '/projects/' + project.id + '.webp' : null);
  return (
    <article id={project.id} className="project-card">
      {image && <a className="project-preview" href={image} aria-label={'Open ' + title + (project.imageType ? ' photograph' : ' screenshot')}>
        <img src={image} alt={project.alt || title + ' interface'} loading={feature ? 'eager' : 'lazy'} />
      </a>}
      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>
        {version && <details><summary>Version history</summary><p>{version}</p>
          <a href={github + 'optigrid'}>Python source ↗</a></details>}
        <small className="stack">{tech.join(' · ')}</small>
        {repoUrl && <div className="project-actions">
          <a href={repoUrl} aria-label={title + ' source'}><Github size={14}/> Source</a>
          {liveUrl && <a href={liveUrl} aria-label={title + ' live demo'}>Live demo <ArrowUpRight size={14}/></a>}
        </div>}
      </div>
    </article>
  );
}

export default function Projects() {
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase().split(/\s+/);
  const visible = collection.filter(project => {
    const fields = [project.title, project.description, ...project.tech, project.repoUrl?.split('/').pop()].join(' ').toLowerCase();
    return words.every(word => fields.includes(word));
  });
  return (
    <section className="wrap section" id="projects" aria-labelledby="featured-heading">
      <div className="sectionhead">
        <h2 id="featured-heading">Featured <em>projects</em></h2>
        <a className="collection-jump" href="#collection">Browse collection <ArrowDown size={15}/></a>
      </div>
      <div className="cards">{featured.map(project => <ProjectCard key={project.id} project={project} feature/>)}</div>
      <div id="collection" className="indexhead" tabIndex="-1">
        <h2>Project <em>collection</em></h2>
        <label htmlFor="project-search">Find a project
          <span className="search-field"><Search size={16}/>
            <input id="project-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Name, technology or keyword"/>
          </span>
        </label>
      </div>
      <p className="result" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
      <div className="index">{visible.map(project => <ProjectCard key={project.title} project={project}/>)}</div>
      {!visible.length && <div className="empty-projects"><p>No projects match “{query}”.</p>
        <button onClick={() => { setQuery(''); document.getElementById('project-search').focus(); }}>Clear search</button>
      </div>}
    </section>
  );
}
