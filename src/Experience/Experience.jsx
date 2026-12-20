import './experience.css'

const workExperience = [
    {
        title: 'Undergraduate Researcher',
        company: 'University of South Carolina · MLEG Laboratory',
        duration: 'Sep 2026 – Present',
        location: 'Columbia, SC',
        team: 'Python backend · React frontend',
        work: [
            'Built MatSynAgent, a multi-agent LLM system where planner, critic, and engineer agents design materials-science experiments and write Python that calls 4 research databases and ML simulation services.',
            'Won a USC Magellan Scholar Grant (competitive undergraduate research funding) to extend MatSynAgent toward autonomous materials discovery; leading its tool-harness development through 2027.',
            'Sandboxed agent-generated code in an isolated Docker runtime (no network or credentials, syscall filtering, CPU/memory/time limits), routing every tool call through validated, budgeted backend code.',
            'Built provenance checks that trace every reported number back to its source output, backed by 540+ automated tests.',
        ],
        tools: ['Python', 'React', 'Docker', 'LLM agents'],
    },
    {
        title: 'Software Engineer Intern',
        company: 'Textron Specialized Vehicles · E-Z-GO',
        duration: 'Jun 2026 – Aug 2026',
        location: 'Augusta, GA',
        team: 'Android team · Java/Kotlin Android & C#/.NET server · 6-person Agile team',
        work: [
            'Built a "plays like" golf-distance feature that adjusts tablet-to-hole yardage for elevation using Android\'s LocationManager.',
            'Co-wrote a LINQ query returning per-pin altitude across sites, courses, and holes, keeping pins with no altitude data.',
            'Extended the UDP tablet-server pipeline to serve hourly Perry Weather wind speed and direction on request.',
            'Took over a half-finished beverage-cart map tracker and refactored it with another intern to team standards.',
        ],
        tools: ['Java', 'Kotlin', 'C#/.NET', 'LINQ', 'Azure DevOps'],
    },
];

const education = {
    university: 'University of South Carolina',
    degree: 'B.S. in Computer Science · Artificial Intelligence concentration',
    expectedGrad: 'Expected May 2027',
    location: 'Columbia, SC',
    GPA: '4.0 / 4.0',
    coursework: ['Software Engineering', 'Web Development', 'Data Structures & Algorithms', 'Artificial Intelligence', 'Operating Systems', 'Machine Learning Systems'],
};

const Experience = () => {
    return (
        <section id='experience' className='section-div'>
            <p className='section-label'>// 03</p>
            <h2 className='section-titles'>Experience</h2>

            <ol className='timeline'>
                {workExperience.map((job) => (
                    <li key={job.company} className='timeline-item'>
                        <article className='win experience-card'>
                            <div className='win-bar'>
                                <span className='dot'></span><span className='dot'></span><span className='dot'></span>
                                <span className='win-name'>{job.duration} · {job.location}</span>
                            </div>
                            <div className='experience-body'>
                                <h3 className='experience-title'>{job.title}</h3>
                                <p className='experience-company'>{job.company}</p>
                                <p className='experience-team'>{job.team}</p>
                                <ul className='work-description'>
                                    {job.work.map((bullet) => (
                                        <li key={bullet}>{bullet}</li>
                                    ))}
                                </ul>
                                <div className='tag-row'>
                                    {job.tools.map((tool) => (
                                        <span key={tool} className='tag'>{tool}</span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    </li>
                ))}
            </ol>

            <h3 className='section-subtitles'>Education</h3>
            <article className='win experience-card'>
                <div className='win-bar'>
                    <span className='dot'></span><span className='dot'></span><span className='dot'></span>
                    <span className='win-name'>{education.expectedGrad} · {education.location}</span>
                </div>
                <div className='experience-body education-body'>
                    <div>
                        <h3 className='experience-title'>{education.university}</h3>
                        <p className='experience-company'>{education.degree}</p>
                        <div className='tag-row'>
                            {education.coursework.map((course) => (
                                <span key={course} className='tag'>{course}</span>
                            ))}
                        </div>
                    </div>
                    <div className='gpa'>
                        <span className='gpa-value'>{education.GPA}</span>
                        <span className='gpa-label'>GPA</span>
                    </div>
                </div>
            </article>
        </section>
    );
};

export default Experience;
