document.getElementById('style-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    // 여행 목적 값 가져오기
    const selectedPurpose = document.querySelector('input[name="purpose"]:checked');
    
    // 여행 기간 값 가져오기
    const selectedDurationRadio = document.querySelector('input[name="duration"]:checked');
    let durationText = '';
    if (selectedDurationRadio) {
        if (selectedDurationRadio.value === 'custom') {
            const customDurationInput = document.getElementById('custom-duration-input');
            durationText = customDurationInput.value.trim();
        } else {
            durationText = selectedDurationRadio.value;
        }
    }

    // 여행 스타일 값 가져오기
    const selectedStyles = [];
    const checkboxes = document.querySelectorAll('input[name="style"]:checked');
    checkboxes.forEach(checkbox => {
        selectedStyles.push(checkbox.value);
    });
    
    // --- 필수 항목 선택 여부 확인 ---
    if (!selectedPurpose) {
        alert('여행 목적을 선택해주세요.');
        return;
    }

    if (!durationText) {
        alert('여행 기간을 선택하거나 입력해주세요.');
        return;
    }
    
    if (selectedStyles.length === 0) {
        alert('원하는 여행 스타일을 하나 이상 선택해주세요.');
        return;
    }
    
    // --- AI에게 전달할 프롬프트 메시지 생성 ---
    const purposeText = selectedPurpose.value;
    const styleText = selectedStyles.join(', ');
    
    const message = `이번 여행의 목적은 '${purposeText}'이고, 여행 기간은 '${durationText}'입니다. 제가 원하는 여행 스타일은 '${styleText}' 입니다. 이 모든 조건에 맞는 경남 지역 여행 코스를 추천해주세요.`;
    
    // 로컬 스토리지에 메시지 저장
    localStorage.setItem('travelStyleMessage', message);
    
    // 결과 페이지로 이동
    window.location.href = 'result.html';
});

// '직접 입력' 라디오 버튼을 클릭하면, 옆의 텍스트 입력창에 자동으로 포커스를 맞춰주는 기능
document.addEventListener('DOMContentLoaded', () => {
    const customDurationRadio = document.querySelector('input[name="duration"][value="custom"]');
    const customDurationInput = document.getElementById('custom-duration-input');

    if (customDurationRadio && customDurationInput) {
        // 라벨 전체를 클릭해도 작동하도록
        customDurationRadio.closest('label').addEventListener('click', () => {
            customDurationInput.focus();
        });
        // 텍스트 입력창을 클릭하면 '직접 입력' 라디오가 자동 선택되도록
        customDurationInput.addEventListener('focus', () => {
            customDurationRadio.checked = true;
        });
    }
});