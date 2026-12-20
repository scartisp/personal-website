import './projects.css'
import harmoniaLogo from '../assets/harmoniaLogo.png'
import harmoniaGuitars from '../assets/harmonia-guitars.png'
import shopclone from '../assets/shopclone.png'
import voter from '../assets/voter.png'

const projects = [
    {
        title: 'Harmonia Guitars',
        file: 'harmonia-guitars.jsx',
        duration: 'Oct 2026 – Present',
        tools: ['React', 'Node.js', 'Express', 'MongoDB', 'Joi', 'Jest'],
        description: 'A full-stack guitar-practice app: a React 19 frontend and a 17-endpoint Express/MongoDB REST API, with song and technique libraries and a schedule builder that autosaves and exports to PDF.',
        highlights: [
            'Implemented typo-tolerant search, race-condition-safe ratings via atomic MongoDB updates, and token-based edit permissions without user accounts.',
            'Validated every request with Joi and compressed images client-side before storing them in MongoDB.',
            'Wrote 115 Jest/Supertest tests.',
        ],
        image: harmoniaGuitars,
        imageFit: 'cover',
        sourceCode: 'https://github.com/scartisp/harmonia-guitars-frontend',
        backendCode: 'https://github.com/scartisp/harmonia-guitars-backend',
        demo: 'https://scartisp.github.io/harmonia-guitars-frontend/',
        demoLabel: 'Live site',
    },
    {
        title: 'Harmonia Music',
        file: 'harmonia.jar',
        duration: 'Jan 2025 – May 2025',
        tools: ['Java', 'JavaFX', 'JUnit', 'JSON', 'XML'],
        description: 'A music-writing app where users compose, publish, and copy songs, with note and chord choices constrained by the song\'s key.',
        highlights: [
            'Built the song library, login, settings UI, and Song → Measure → Note/Chord editing logic.',
            'Designed the song ownership model: authors can edit, delete, copy, or publish their songs, and published songs are playable and copyable by everyone.',
            'Turned twice-weekly client meetings into prioritized requirements tracked in GitHub Projects.',
            'Wrote 100+ JUnit tests covering the song-library and song-creation backend.',
        ],
        image: harmoniaLogo,
        sourceCode: 'https://github.com/JIMorris/harmonia-music?tab=readme-ov-file',
        demo: 'https://www.youtube.com/watch?v=FEhAVRWip8Y',
        demoLabel: 'Watch demo',
    },
    {
        title: 'ShopClone: E-commerce Storefront',
        file: 'shopclone.js',
        duration: 'Jan 2026 – Apr 2026',
        tools: ['JavaScript', 'Jest', 'HTML5', 'CSS3'],
        description: 'A multi-page e-commerce app: search products, manage a cart, pick delivery dates, and track orders.',
        highlights: [
            'Implemented the JS for product, cart, order, and tracking pages, including delivery-date logic and a progress bar.',
            'Fetched product data asynchronously from a REST API with event-driven DOM updates.',
            'Persisted state with localStorage; covered core logic with 15 Jest tests.',
        ],
        image: shopclone,
        imageFit: 'cover',
        sourceCode: 'https://github.com/scartisp/amazon-project',
        demo: 'https://scartisp.github.io/amazon-project/amazon.html',
        demoLabel: 'Live site',
    },
    {
        title: 'Voter Turnout Visualization',
        file: 'turnout.py',
        duration: 'Apr 2026',
        tools: ['Python', 'Pandas', 'Plotly'],
        description: 'Interactive analysis of U.S. voter turnout from 1978 to 2024, built from three U.S. Census Bureau datasets.',
        highlights: [
            'Built a pipeline that cleans and merges 3 inconsistently formatted Excel exports (500+ records).',
            'Used regex to recover multi-level headers buried in a single column.',
            'Designed 7 animated Plotly charts on turnout by income and demographic group.',
        ],
        image: voter,
        sourceCode: 'https://github.com/scartisp/visualization-project',
        demo: 'https://scartisp.github.io/visualization-project/',
        demoLabel: 'Live site',
    },
];

const Projects = () => {
    return (
        <section id='projects' className='section-div'>
            <p className='section-label'>// 04</p>
            <h2 className='section-titles'>Projects</h2>
            <div className='projects-grid'>
                {projects.map((project) => (
                    <article key={project.title} className='win project-card'>
                        <div className='win-bar'>
                            <span className='dot'></span><span className='dot'></span><span className='dot'></span>
                            <span className='win-name'>{project.file}</span>
                        </div>
                        <a href={project.demo ?? project.sourceCode} target="_blank" rel="noreferrer" className='project-image-link'>
                            <img src={project.image} className={`project-image ${project.imageFit === 'cover' ? 'project-image-cover' : ''}`} alt={`${project.title} preview`} />
                        </a>
                        <div className='project-info'>
                            <p className='project-date'>{project.duration}</p>
                            <h3 className='project-title'>{project.title}</h3>
                            <p className='project-description'>{project.description}</p>
                            <ul className='project-highlights'>
                                {project.highlights.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                            <div className='tag-row'>
                                {project.tools.map((tool) => (
                                    <span key={tool} className='tag'>{tool}</span>
                                ))}
                            </div>
                            <div className='project-links'>
                                {project.demo && (
                                    <a href={project.demo} target="_blank" rel="noreferrer" className='project-link'>{project.demoLabel} ↗</a>
                                )}
                                <a href={project.sourceCode} target="_blank" rel="noreferrer" className='project-link'>
                                    {project.backendCode ? 'Frontend' : 'Source'} ↗
                                </a>
                                {project.backendCode && (
                                    <a href={project.backendCode} target="_blank" rel="noreferrer" className='project-link'>Backend ↗</a>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Projects;
