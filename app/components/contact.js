import React from 'react';


function Contact() {
    return (
        <div className="contact-section">
            <h2>📞 Contact</h2>

            {/* Container sẽ được chia làm 2 cột bằng CSS */}
            <div className="contact-grid-container">

                {/* Cột 1: Thông tin/Lời mời hợp tác */}
                <div className="contact-message-col">
                    <div className="contact-message-edit">
                        <img src="/pin.svg" width="25" alt="Icon Vị trí" />
                        <span>
                            Kha Van Can Street, Hiep Binh Ward, Ho Chi Minh City, Vietnam 71315
                        </span>
                    </div>
                    <div className="contact-message-edit">
                        <img src="/phone.svg" width="25" alt="Icon Điện thoại" />
                        <span>+84353754071</span>
                    </div>
                </div>

                {/* Cột 2: Danh sách liên hệ */}
                <div className="contact-links-col">
                    {/* Cung cấp các liên kết để người dùng dễ dàng truy cập */}
                    <p>
                        📧 Email: <a href="mailto:22130021@student.hcmus.edu.vn">22130021@student.hcmus.edu.vn</a>
                    </p>
                    <p>
                        📘 Facebook: <a href="https://facebook.com/Luulaby" target="_blank" rel="noopener noreferrer">Luulaby</a>
                    </p>
                    <p>
                        🐙 GitHub: <a href="https://github.com/Peppa-Beo" target="_blank" rel="noopener noreferrer">Peppa Beo</a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Contact;