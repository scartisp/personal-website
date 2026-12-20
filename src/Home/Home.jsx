// Written by: Simion Cartis

import './home.css'

const stats = [
    { value: '4.0', label: 'GPA · CS @ USC' },
    { value: 'E-Z-GO', label: 'SWE intern · summer 2026' },
    { value: 'May 2027', label: 'graduation' },
];

const Home = () => {
    return (
        <section id='home' className='home'>
            <div className='home-inner'>
                <div className='home-text'>
                    <p className='home-status'>
                        <span className='status-dot'></span>
                        Open to new-grad software engineering roles
                    </p>
                    <h1 className='home-name'>
                        Simion <span className='last-name'>Cartis</span>
                    </h1>
                    <h2 className='adjectives'>Software Engineer · AI Researcher</h2>
                    <p className='blurb'>
                        I ship production features and build AI systems that hold up.
                        Last summer I built Android features at <strong>Textron E-Z-GO</strong>;
                        now I'm building MatSynAgent, a sandboxed multi-agent LLM platform, at USC's MLEG Lab
                        on a Magellan Scholar Grant.
                    </p>
                    <div className='home-cta'>
                        <a href='#experience' className='btn btn-primary'>See my work</a>
                        <a href='#contact' className='btn'>Get in touch</a>
                    </div>
                </div>

                <div className='win home-terminal' aria-hidden='true'>
                    <div className='win-bar'>
                        <span className='dot'></span><span className='dot'></span><span className='dot'></span>
                        <span className='win-name'>simion@usc:~</span>
                    </div>
                    <pre className='terminal-body'>
<span className='prompt'>$</span> whoami{'\n'}
simion cartis — cs senior, ai concentration{'\n\n'}
<span className='prompt'>$</span> cat experience.log{'\n'}
[2026] swe intern     textron e-z-go{'\n'}
[2026] researcher     usc mleg lab{'\n\n'}
<span className='prompt'>$</span> ls stack/{'\n'}
python  javascript  java{'\n'}
react  github  claude-code{'\n\n'}
<span className='prompt'>$</span> <span className='term-cursor'>█</span>
                    </pre>
                </div>
            </div>

            <ul className='home-stats'>
                {stats.map((stat) => (
                    <li key={stat.label}>
                        <span className='stat-value'>{stat.value}</span>
                        <span className='stat-label'>{stat.label}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Home;
