import './footer.css'

const Footer = () => {
    return (
        <div className='footer-inner'>
            <a href='#home' className='footer-logo'>Simion Cartis</a>
            <span className='footer-copy'>&copy; {new Date().getFullYear()} Simion Cartis · Built with React</span>
        </div>
    );
}

export default Footer;
