import './skills.css'

const skillGroups = [
    {
        name: 'Languages',
        items: ['Python', 'JavaScript', 'Java', 'C#', 'Kotlin', 'C++', 'SQL', 'HTML/CSS', 'XML'],
    },
    {
        name: 'Databases',
        items: ['MySQL', 'MongoDB'],
    },
    {
        name: 'Frameworks & Libraries',
        items: ['PyTorch', '.NET', 'React', 'Node.js', 'Express', 'Jest', 'JUnit', 'JavaFX'],
    },
    {
        name: 'Tools',
        items: ['Git/GitHub', 'Docker', 'Azure DevOps', 'Linux', 'Bash', 'PowerShell', 'Claude Code'],
    },
    {
        name: 'Practices',
        items: ['Agile/Scrum', 'REST APIs', 'Android development', 'Unit testing', 'OOP', 'LLM agents'],
    },
];

const Skills = () => {
    return (
        <section id='skills' className='section-div'>
            <p className='section-label'>// 02</p>
            <h2 className='section-titles'>Skills</h2>
            <div className='skills-grid'>
                {skillGroups.map((group) => (
                    <div key={group.name} className='win skill-group'>
                        <div className='win-bar'>
                            <span className='dot'></span><span className='dot'></span><span className='dot'></span>
                            <span className='win-name'>{group.name.toLowerCase()}</span>
                        </div>
                        <ul className='skills-pill-div'>
                            {group.items.map((skill) => (
                                <li key={skill} className='skill-pill'>{skill}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;
