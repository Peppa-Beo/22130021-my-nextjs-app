import React from 'react';
import PokemonFinder from './pokemonfinder';
import WeatherWidget from './weatherwidget';
import ExchangeRateConverter from './exchangerateconverter.js';


function Projects() {
    return (
        <div className="projects-section">
            <h2>💼 Projects</h2>

            <div className='projects'>
                <div><h3>🔍 Tra cứu Pokémon</h3>
                    <PokemonFinder /></div>
                <div className='projects-widget'><h3>🌍 Thời tiết hiện tại</h3>
                    <WeatherWidget /></div>
                <div className='projects-widget'><h3>💵 Chuyển đổi Tỷ giá (USD/VND)</h3>
                    <ExchangeRateConverter /></div>
            </div>

        </div>
    );
}

export default Projects;