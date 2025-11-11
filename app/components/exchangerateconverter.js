"use client";
import React, { useState, useEffect } from 'react';

function ExchangeRateConverter() {
    // State để lưu tỷ giá, trạng thái tải và số tiền USD
    const [vndRate, setVndRate] = useState(0);
    const [usdAmount, setUsdAmount] = useState(1); // Mặc định 1 USD
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Hàm gọi API tỷ giá
    const fetchExchangeRate = async () => {
        setLoading(true);
        setError(null);
        const url = 'https://v6.exchangerate-api.com/v6/50cae54a97545dfca07872f9/latest/USD';

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`Lỗi HTTP: ${response.status}`);
            const data = await response.json();
            const rate = data.conversion_rates.VND;

            if (rate) {
                setVndRate(rate);
            } else {
                throw new Error("Không tìm thấy tỷ giá VND.");
            }
        } catch {
            setError("Không thể tải tỷ giá.");
            setVndRate(0);
        } finally {
            setLoading(false);
        }
    };

    // useEffect thay thế document.addEventListener('DOMContentLoaded')
    // Sẽ chạy một lần khi component được render lần đầu
    useEffect(() => {
        fetchExchangeRate();
    }, []); // [] đảm bảo hàm chỉ chạy một lần (Mounted)

    // Hàm xử lý khi input USD thay đổi
    const handleUsdChange = (e) => {
        // React tự động quản lý giá trị input
        const value = parseFloat(e.target.value);
        setUsdAmount(isNaN(value) ? 0 : value);
    };

    // Tính toán kết quả
    const vndAmount = usdAmount * vndRate;

    // Định dạng kết quả VND
    const formattedVND = vndAmount.toLocaleString('vi-VN', {
        style: 'currency',
        currency: 'VND'
    });

    return (
        <div>
            {/* Hiển thị Tỷ giá */}
            <div className="exchange-rate-data">
                {loading && <p>🔄 Đang tải tỷ giá...</p>}
                {error && <p style={{ color: 'red' }}>❌ {error}</p>}
                {vndRate > 0 && (
                    <p><strong>1$</strong> = <strong>{vndRate.toFixed(0)}₫</strong></p>
                )}
            </div>

            {/* Input và Kết quả */}
            <div className="converter-controls" style={{ margin: '10px 0px 10px 0px' }}>
                <input
                    type="number"
                    value={usdAmount}
                    onChange={handleUsdChange} // Gắn sự kiện qua Props
                    min="0"
                    placeholder="Nhập USD"
                />
                <p>→ **{formattedVND}**</p>
            </div>

            <button onClick={fetchExchangeRate} disabled={loading}>
                {loading ? 'Đang cập nhật...' : 'Cập nhật Tỷ giá'}
            </button>
        </div>
    );
}

export default ExchangeRateConverter;