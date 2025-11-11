import React from 'react';

function Header() {
    return (
        <header className="header">
            <div className="logo">
                <h2>Bao Nguyen</h2>
            </div>
            <nav>
                <ul className="nav-links">
                    <li className="logo"><a href="#about">About</a></li>
                    <li className="logo"><a href="#projects">Projects</a></li>
                    <li className="logo"><a href="#contact">Contact</a></li>
                    <li className="logo"><a href="https://peppa-beo.github.io/22130021-APIPokeWeather/" target="_blank" rel="noopener noreferrer" className="cv-btn">CV</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;