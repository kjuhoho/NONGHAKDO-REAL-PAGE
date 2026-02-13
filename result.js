// 가짜 AI 추천 & FAQ 챗봇 기능을 위한 스크립트

document.addEventListener('DOMContentLoaded', () => {
    const recommendationDiv = document.getElementById('recommendation');
    const chatBox = document.getElementById('chat-box');
    const chatInput = document.getElementById('chat-input');
    const chatSubmit = document.getElementById('chat-submit');

    // --- 미리 준비된 추천 코스 데이터 (이미지 포함) ---
    const recommendations = {
        '힐링': `
            <h3>🌿 힐링 & 자연 코스 추천</h3>
            <p>선택하신 '힐링' 스타일에 맞춰, 자연 속에서 여유를 즐길 수 있는 코스를 준비했습니다.</p>
            <div class="rec-item">
                <img src="images/남해 독일마을.jfif" alt="남해 다랭이마을">
                <div><strong>1일차:</strong> 남해 다랭이마을 산책 → 금산 보리암에서 바다 감상 → 독일마을에서 여유로운 저녁</div>
            </div>
            <div class="rec-item">
                <img src="images/거제 식물원 메인.jfif" alt="거제 구조라성">
                <div><strong>2일차:</strong> 거제 구조라성 대나무숲길 걷기 → 학동 흑진주 몽돌해변에서 파도소리 듣기 → 바람의 언덕에서 일몰 감상</div>
            </div>
            <p>이 코스는 복잡한 일정 없이, 경남의 아름다운 자연을 만끽하며 재충전의 시간을 갖는 데 초점을 맞췄습니다.</p>
        `,
        '감성': `
            <h3>🎨 감성 & 포토 코스 추천</h3>
            <p>인생샷을 남길 수 있는 '감성' 여행지를 중심으로 코스를 구성했습니다.</p>
            <div class="rec-item">
                <img src="images/통영 동피랑 벽화마을.jfif" alt="통영 동피랑">
                <div><strong>1일차:</strong> 통영 동피랑 벽화마을에서 사진 찍기 → 서피랑 99계단 오르기 → 밤에는 디피랑에서 화려한 빛 축제 즐기기</div>
            </div>
            <div class="rec-item">
                <img src="images/사천케이블카 메인.jfif" alt="사천 무지개 해안도로">
                <div><strong>2일차:</strong> 거제 매미성에서 유럽 감성 느끼기 → 근포마을 땅굴에서 실루엣 사진 도전 → 사천 무지개 해안도로 드라이브</div>
            </div>
            <p>가는 곳마다 카메라를 멈출 수 없는, 당신의 SNS를 빛내줄 특별한 코스입니다.</p>
        `,
        '맛집': `
            <h3>🍜 맛집 탐방 코스 추천</h3>
            <p>경남의 신선한 해산물과 특산물을 맛볼 수 있는 '맛집' 중심 코스입니다.</p>
            <div class="rec-item">
                <img src="images/통영 동피랑 벽화마을.jfif" alt="통영 중앙시장">
                <div><strong>1일차:</strong> 통영 중앙시장에서 활어회와 꿀빵 맛보기 → 저녁은 다찌집에서 통영식 한상차림 체험</div>
            </div>
            <div class="rec-item">
                <img src="images/남해 독일마을.jfif" alt="남해 독일마을">
                <div><strong>2일차:</strong> 남해 독일마을에서 독일식 소시지와 맥주 즐기기 → 점심은 멸치쌈밥 → 사천 삼천포 용궁수산시장에서 신선한 해산물로 마무리</div>
            </div>
            <p>입이 즐거운 여행이 최고의 여행! 경남의 맛을 제대로 느낄 수 있는 식도락 코스입니다.</p>
        `,
        '기본': `
            <h3>✨ 경남 핵심 코스 추천</h3>
            <p>경남의 대표적인 명소들을 둘러볼 수 있는 알찬 코스를 준비했습니다.</p>
            <div class="rec-item">
                <img src="images/사천케이블카 메인.jfif" alt="통영 케이블카">
                <div><strong>1일차:</strong> 통영 케이블카 탑승 → 스카이라인루지 체험 → 이순신공원 산책</div>
            </div>
            <div class="rec-item">
                <img src="images/거제 식물원 메인.jfif" alt="거제 외도">
                <div><strong>2일차:</strong> 거제 외도 보타니아 & 해금강 유람선 관광 → 바람의 언덕과 신선대 방문</div>
            </div>
            <p>처음 경남을 방문하신다면 꼭 가봐야 할 필수 명소들로 구성된 코스입니다.</p>
        `
    };

    // --- 초기 추천 생성 로직 ---
    const travelStyleMessage = localStorage.getItem('travelStyleMessage');

    if (travelStyleMessage) {
        recommendationDiv.innerHTML = `<p class="loading-text">AI가 당신의 스타일에 맞는 여행지를 추천하고 있습니다...</p>`;
        setTimeout(() => {
            let userStyle = '기본';
            if (travelStyleMessage.includes('힐링')) userStyle = '힐링';
            else if (travelStyleMessage.includes('감성')) userStyle = '감성';
            else if (travelStyleMessage.includes('맛집')) userStyle = '맛집';
            recommendationDiv.innerHTML = recommendations[userStyle];
        }, 1500);
    }

    // --- 간단한 FAQ 챗봇 로직 ---
    const faqResponses = {
        '맛집': '경남에는 신선한 해산물이 유명해요! 통영 다찌, 남해 멸치쌈밥, 사천의 해물삼합을 추천드려요. 더 자세한 정보는 메인 페이지의 \'경남관광 길잡이\' 사이트를 참고해보세요!',
        '숙소': '숙소는 여행 스타일에 따라 다양하게 선택할 수 있어요. 감성적인 숙소를 원하시면 각 지역의 풀빌라나 독채 펜션을, 가성비를 원하시면 게스트하우스를 알아보세요. \'경남관광 길잡이\'나 \'여기어때\', \'야놀자\' 같은 앱에서 예약할 수 있습니다.',
        '가격': '여행 경비는 코스나 숙소, 식사에 따라 크게 달라져요. 보통 1박 2일 기준으로 1인당 15~25만원 정도를 예상하시면 일반적인 여행을 즐기실 수 있습니다.',
        '안녕': '안녕하세요! 경남 여행에 대해 더 궁금한 점이 있으신가요? "맛집", "숙소", "가격" 등에 대해 물어보시면 제가 아는 선에서 답변해 드릴게요.',
        '기본': '제가 답변할 수 있는 질문은 "맛집", "숙소", "가격" 등이 있습니다. 다른 질문은 아직 답변하기 어려워요. 😥 더 자세한 정보는 \'경남관광 길잡이\' 사이트를 이용해보시는 건 어떨까요?'
    };

    function getFaqResponse(message) {
        if (message.includes('맛집') || message.includes('먹거리')) return faqResponses['맛집'];
        if (message.includes('숙소') || message.includes('잠잘 곳')) return faqResponses['숙소'];
        if (message.includes('가격') || message.includes('비용') || message.includes('얼마')) return faqResponses['가격'];
        if (message.includes('안녕') || message.includes('하이')) return faqResponses['안녕'];
        return faqResponses['기본'];
    }

    chatSubmit.addEventListener('click', () => {
        const message = chatInput.value.trim();
        if (message) {
            appendMessage('user', message);
            chatInput.value = '';
            const botResponse = getFaqResponse(message);
            setTimeout(() => appendMessage('bot', botResponse), 500);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            chatSubmit.click();
        }
    });

    function appendMessage(sender, message) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', `${sender}-message`);
        messageElement.innerHTML = message.replace(/\n/g, '<br>');
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
});