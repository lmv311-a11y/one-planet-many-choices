const Footer = () => {

    let thisYear = new Date().getFullYear();
    
    return (
        <footer>
            <div className="footer">&copy;{thisYear} One Planet, Many Choices</div>
        </footer>
    )
}

export default Footer;