import './navigation.css'
import githubLogo from '../assets/github-logo.png'
import liLogo from '../assets/li-logo.png'

const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
];

const Navigation = () => {
    return (
        <header className='site-header'>
            <nav className='site-header-inner'>
                <a href='#home' className='nav-logo'>
                    SC<span className='nav-cursor'>_</span>
                </a>
                <ul className='header-nav'>
                    {links.map((link, index) => (
                        <li key={link.href}>
                            <a href={link.href} className='a-link'>
                                <span className='nav-num'>0{index + 1}</span>{link.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <ul className='header-link-icons'>
                    <li>
                        <a href='https://github.com/scartisp' target="_blank" rel="noreferrer" aria-label='GitHub'>
                            <img src={githubLogo} className='link-icons' alt='GitHub' />
                        </a>
                    </li>
                    <li>
                        <a href='https://www.linkedin.com/in/simioncartis' target="_blank" rel="noreferrer" aria-label='LinkedIn'>
                            <img src={liLogo} className='link-icons' alt='LinkedIn' />
                        </a>
                    </li>
                    <li>
                        <a href='/Simion_Cartis_Resume.pdf' target="_blank" rel="noreferrer" className='btn btn-primary nav-resume'>
                            Resume
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Navigation;
