"use client";
import React, { useState, useEffect } from 'react';

// Vị trí mặc định (Hà Nội) nếu Geolocation thất bại
const DEFAULT_LAT = 21.0285;
const DEFAULT_LON = 105.8542;

// Hàm ánh xạ WMO Code sang mô tả và icon (copy từ JS thuần)
function getWeatherDescription(code) {
    let description;
    let icon;

    if (code === 0) {
        description = 'Trời quang mây';
        icon = '☀️';
    } else if (code >= 1 && code <= 3) {
        description = 'Chủ yếu quang mây đến nhiều mây';
        icon = '🌤️';
    } else if (code >= 45 && code <= 48) {
        description = 'Sương mù/Khói bụi';
        icon = '🌫️';
    } else if (code >= 51 && code <= 55) {
        description = 'Mưa phùn (nhẹ đến dày)';
        icon = '🌧️';
    } else if (code >= 61 && code <= 65) {
        description = 'Mưa (nhẹ đến lớn)';
        icon = '☔';
    } else if (code >= 71 && code <= 75) {
        description = 'Tuyết (nhẹ đến dày)';
        icon = '❄️';
    } else if (code >= 95 && code <= 99) {
        description = 'Giông bão';
        icon = '⚡⛈️';
    } else {
        description = 'Thời tiết khác (Code: ' + code + ')';
        icon = '❓';
    }
    return { description, icon };
}


function WeatherWidget() {
    // 1. STATE MANAGEMENT
    const [weather, setWeather] = useState(null);
    const [location, setLocation] = useState({ lat: null, lon: null });
    const [loading, setLoading] = useState('Đang tìm kiếm vị trí...');
    const [error, setError] = useState(null);

    // Hàm gọi API thời tiết
    const fetchWeather = async (latitude, longitude) => {
        setLoading('Đang tải dữ liệu thời tiết...');
        setError(null);

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Lỗi HTTP: ${response.status}`);
            }
            const data = await response.json();

            // Xử lý và lưu dữ liệu vào state
            const currentWeather = data.current_weather;
            const { description, icon } = getWeatherDescription(currentWeather.weathercode);

            setWeather({
                temp: currentWeather.temperature,
                wind: currentWeather.windspeed,
                description,
                icon,
            });
            setLocation({ lat: latitude, lon: longitude });
        } catch (err) {
            setError(`Không thể tải dữ liệu thời tiết. (${err.message})`);
            setWeather(null);
        } finally {
            setLoading(null); // Kết thúc tải
        }
    };

    // Hàm lấy vị trí (thay thế getLocationAndFetchWeather)
    const getLocationAndFetchWeather = () => {
        setLoading('🌍 Đang tìm kiếm vị trí...');

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Thành công: dùng vị trí thực
                    const { latitude, longitude } = position.coords;
                    setLoading('📡 Đã tìm thấy vị trí. Đang tải dữ liệu...');
                    fetchWeather(latitude, longitude);
                },
                () => {
                    // Thất bại/Từ chối: dùng vị trí mặc định
                    setError('⚠️ Lỗi truy cập vị trí. Đang dùng vị trí mặc định (Hà Nội)...');
                    fetchWeather(DEFAULT_LAT, DEFAULT_LON);
                }
            );
        } else {
            // Trình duyệt không hỗ trợ: dùng vị trí mặc định
            setError('❌ Trình duyệt không hỗ trợ Geolocation. Đang dùng vị trí mặc định (Hà Nội)...');
            fetchWeather(DEFAULT_LAT, DEFAULT_LON);
        }
    };

    // EFFECT HOOK (Tải dữ liệu khi component mount)
    useEffect(() => {
        getLocationAndFetchWeather();
    }, []); // [] đảm bảo chỉ chạy một lần (Mounted)


    // RENDER CHÍNH
    return (
        <div className="weather-widget-container">
            {/* Hiển thị trạng thái tải/lỗi */}
            {loading && <p className="weather-status-loading">
                {loading === 'Đang tìm kiếm vị trí...' ? '🌍' : '📡'} {loading}
            </p>}
            {error && <p className="weather-status-error" style={{ color: 'red' }}>❌ {error}</p>}

            {/* Hiển thị dữ liệu thời tiết */}
            {weather && (
                <div className="weather-data-output" style={{ textAlign: 'center' }}>
                    <div id="weather-icon" style={{ fontSize: '3em' }}>{weather.icon}</div>

                    <div id="weather-details">
                        <p><strong>Vị trí:</strong> Vĩ độ: {location.lat.toFixed(2)} / Kinh độ: {location.lon.toFixed(2)}</p>
                        <p><strong>Tình trạng:</strong> {weather.description}</p>
                        <p><strong>Nhiệt độ:</strong> {weather.temp} °C</p>
                        <p><strong>Tốc độ gió:</strong> {weather.wind} km/h</p>
                    </div>

                    {/* Tùy chọn: Thêm nút Refresh */}
                    <button onClick={getLocationAndFetchWeather} disabled={!!loading} style={{ marginTop: '10px' }}>
                        Cập nhật
                    </button>
                </div>
            )}
        </div>
    );
}

export default WeatherWidget;