import './about.css'
import coding from '../assets/code.jpg'

const About = () => {
    return (
        <section id='about' className='section-div'>
            <p className='section-label'>// 01</p>
            <h2 className='section-titles'>About</h2>
            <div className='about-content'>
                <div className='about-text'>
                    <p>
                        I'm a Computer Science senior at the University of South Carolina with a 4.0 GPA
                        and a concentration in Artificial Intelligence. I like work where the result has to
                        actually run: on a fleet of golf-cart tablets, or in a lab where every number an AI
                        reports has to trace back to its source.
                    </p>
                    <p>
                        I'm comfortable across the stack, from Android and C#/.NET services to Python
                        backends, React frontends, and Docker sandboxes, and I pick up new tools fast.
                        Android, ML, web, or a new guitar riff: if I don't know it yet, I'm learning it.
                    </p>
                    <p className='about-off'>
                        Off the keyboard: guitar, the gym, and a good book. Currently listening to Opeth
                        and reading <em>Frankenstein</em>.
                    </p>
                </div>
                <div className='win about-photo'>
                    <div className='win-bar'>
                        <span className='dot'></span><span className='dot'></span><span className='dot'></span>
                        <span className='win-name'>workspace.jpg</span>
                    </div>
                    <img src={coding} className='code-img' alt='Code on a monitor' />
                </div>
            </div>
        </section>
    );
}

export default About;
