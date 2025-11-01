document.addEventListener('DOMContentLoaded', () => {
    const quizPage = document.getElementById('quiz-page');
    const birthdayPage = document.getElementById('birthday-page');
    const noButton = document.getElementById('noButton');
    const yesButton = document.getElementById('yesButton');
    const buttonGroup = document.querySelector('.button-group');

    // Hàm để di chuyển nút "Hog" ngẫu nhiên
    const moveNoButton = () => {
        if (quizPage.classList.contains('hidden-page')) return; 
        
        // Đặt nút "Hog" về vị trí absolute nếu chưa có
        if (!noButton.classList.contains('no-button-absolute')) {
            noButton.classList.add('no-button-absolute');
        }

        const buttonGroupRect = buttonGroup.getBoundingClientRect();
        const noButtonRect = noButton.getBoundingClientRect();
        const yesButtonRect = yesButton.getBoundingClientRect();

        // Tính toán giới hạn tối đa cho vị trí Left và Top
        const maxLeft = buttonGroupRect.width - noButtonRect.width;
        const maxTop = buttonGroupRect.height - noButtonRect.height;
        
        let newLeft, newTop;
        let attempts = 0;
        const maxAttempts = 50;
        const padding = 15; // Khoảng đệm an toàn giữa hai nút

        do {
            newLeft = Math.floor(Math.random() * maxLeft);
            newTop = Math.floor(Math.random() * maxTop);

            // Vị trí dự kiến của nút "Hog"
            const noTargetLeft = newLeft;
            const noTargetRight = newLeft + noButtonRect.width;
            const noTargetTop = newTop;
            const noTargetBottom = newTop + noButtonRect.height;

            // Vị trí của nút "Cóa" (sử dụng offsetTop/Left vì chúng là relative/static)
            const yesLeft = yesButton.offsetLeft;
            const yesRight = yesLeft + yesButtonRect.width;
            const yesTop = yesButton.offsetTop;
            const yesBottom = yesTop + yesButtonRect.height;

            // Kiểm tra chồng lấn
            const isOverlapping = (noTargetLeft < yesRight + padding && 
                                   noTargetRight > yesLeft - padding &&
                                   noTargetTop < yesBottom + padding &&
                                   noTargetBottom > yesTop - padding);
            
            if (!isOverlapping) {
                break; // Thoát vòng lặp nếu không chồng lấn
            }
            attempts++;
        } while (attempts < maxAttempts);
        
        // Áp dụng tọa độ mới
        noButton.style.left = `${newLeft}px`;
        noButton.style.top = `${newTop}px`;
    };
    
    // Hàm chuyển đổi trang
    const switchToBirthdayPage = () => {
        quizPage.classList.remove('active-page');
        quizPage.classList.add('hidden-page');
        
        birthdayPage.classList.remove('hidden-page');
        birthdayPage.classList.add('active-page');
    };

    // Gắn sự kiện
    noButton.addEventListener('mouseover', moveNoButton);
    noButton.addEventListener('click', (event) => {
        event.preventDefault(); 
        moveNoButton();
    });
    
    yesButton.addEventListener('click', switchToBirthdayPage);
});