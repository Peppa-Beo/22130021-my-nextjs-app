"use client";
import React, { useState, useEffect } from 'react';

// Dùng một biến để lưu tên Pokémon cuối cùng được tìm kiếm (mặc định là 'pikachu')
const DEFAULT_POKEMON = 'Pikachu';

function PokemonFinder() {
    // ... (Phần State Management và Fetch Function không thay đổi)

    // 1. STATE MANAGEMENT
    const [pokemonInput, setPokemonInput] = useState(DEFAULT_POKEMON);
    const [pokemonData, setPokemonData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // 2. FETCH FUNCTION
    const fetchPokemon = async (name) => {
        setLoading(true);
        setError(null);
        setPokemonData(null); // Xóa dữ liệu cũ khi tìm kiếm mới

        const url = `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Không tìm thấy Pokémon ${name}!`);
            }
            const data = await response.json();
            setPokemonData(data); // Cập nhật state dữ liệu
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false); // Kết thúc tải
        }
    };

    // 3. EFFECT HOOK
    useEffect(() => {
        fetchPokemon(DEFAULT_POKEMON);
    }, []);

    // 4. HANDLERS
    const handleInputChange = (e) => {
        setPokemonInput(e.target.value);
    };

    const handleSearch = () => {
        if (pokemonInput.trim()) {
            fetchPokemon(pokemonInput.trim());
        }
    };

    // 5. Khai báo biến *SAU* khi kiểm tra lỗi/loading
    let pokemonDetails = null;
    if (pokemonData) {
        pokemonDetails = {
            name: pokemonData.name,
            id: pokemonData.id,
            types: pokemonData.types,
            stats: pokemonData.stats,
            sprites: pokemonData.sprites
        };
    }

    // 6. RENDER CHÍNH
    return (
        <div>
            <div className="pokemon-finder-widget">
                <div className="search-controls">
                    <input
                        type="text"
                        id="pokemon-name-input"
                        value={pokemonInput}
                        onChange={handleInputChange}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSearch();
                        }}
                        placeholder="Nhập tên Pokémon..."
                        disabled={loading}
                    />
                    <button onClick={handleSearch} disabled={loading}>
                        {loading ? 'Đang tìm...' : 'Tra cứu'}
                    </button>
                </div>

                <div className="pokemon-output">
                    {/* Luôn render Loading và Error để thông báo cho người dùng */}
                    {loading && <p>🔍 Đang tải dữ liệu...</p>}
                    {error && <p style={{ color: 'red' }}>❌ Lỗi: {error}</p>}
                </div>
            </div>

            {/* Chỉ render chi tiết khi KHÔNG loading, KHÔNG error VÀ có dữ liệu */}
            {!loading && !error && pokemonDetails && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: "center" }} className="pokemon-data">
                    <div style={{ width: '200px', marginTop: "20px" }}>
                        <img
                            src={pokemonDetails.sprites.other.showdown.front_default}
                            alt={pokemonDetails.name}
                            style={{ width: '80px', marginLeft: '65px' }}
                        />
                        <div><strong>{pokemonDetails.name.toUpperCase()}</strong> </div>
                        <div><strong>ID:</strong> #{pokemonDetails.id}</div>
                        <div><strong>Element:</strong> {pokemonDetails.types[0].type.name.toUpperCase()}</div>
                    </div>

                    <div>
                        <p><strong>Stats</strong></p>
                        <ul>
                            {pokemonDetails.stats.slice(0, 3).map((stat, index) => (
                                <li key={index}>
                                    {stat.stat.name.toUpperCase()}: {stat.base_stat}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PokemonFinder;