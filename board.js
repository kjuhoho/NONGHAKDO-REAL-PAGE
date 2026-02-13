document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('post-form');
    const postAuthorInput = document.getElementById('post-author');
    const postPasswordInput = document.getElementById('post-password');
    const postContentInput = document.getElementById('post-content');
    const postList = document.getElementById('post-list');

    const STORAGE_KEY = 'guestbookPosts';

    // 페이지 로드 시 저장된 게시글 불러오기
    loadPosts();

    // 폼 제출 이벤트 (글쓰기)
    postForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newPost = {
            id: Date.now(), // 간단한 고유 ID 생성
            author: postAuthorInput.value,
            password: postPasswordInput.value,
            content: postContentInput.value,
            date: new Date().toLocaleString('ko-KR')
        };

        savePost(newPost);
        addPostToDOM(newPost);

        // 폼 초기화
        postAuthorInput.value = '';
        postPasswordInput.value = '';
        postContentInput.value = '';
    });

    // 저장된 게시글 불러와서 화면에 표시하는 함수
    function loadPosts() {
        const posts = getPosts();
        postList.innerHTML = ''; // 기존 목록 초기화
        posts.forEach(post => addPostToDOM(post));
    }

    // 게시글을 화면에 추가하는 함수
    function addPostToDOM(post) {
        const postElement = document.createElement('div');
        postElement.classList.add('post');
        postElement.dataset.id = post.id;

        postElement.innerHTML = `
            <div class="post-header">
                <div>
                    <span class="post-author">${escapeHTML(post.author)}</span>
                    <span class="post-date">${post.date}</span>
                </div>
                <button class="delete-button">삭제</button>
            </div>
            <div class="post-content">${escapeHTML(post.content)}</div>
        `;

        // 삭제 버튼 이벤트 리스너 추가
        postElement.querySelector('.delete-button').addEventListener('click', () => {
            const password = prompt('게시글을 삭제하려면 비밀번호를 입력하세요.');
            if (password === post.password) {
                deletePost(post.id);
            } else if (password !== null) { // 사용자가 취소를 누르지 않은 경우
                alert('비밀번호가 일치하지 않습니다.');
            }
        });

        postList.prepend(postElement); // 새 글을 맨 위에 추가
    }

    // 로컬 스토리지에서 모든 게시글 가져오는 함수
    function getPosts() {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    }

    // 새 게시글을 로컬 스토리지에 저장하는 함수
    function savePost(post) {
        const posts = getPosts();
        posts.push(post);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }

    // 특정 ID의 게시글을 삭제하는 함수
    function deletePost(id) {
        let posts = getPosts();
        posts = posts.filter(post => post.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
        
        // 화면에서도 해당 게시글 삭제
        const postElement = document.querySelector(`.post[data-id='${id}']`);
        if (postElement) {
            postElement.remove();
        }
    }

    // XSS 공격 방지를 위한 간단한 HTML 이스케이프 함수
    function escapeHTML(str) {
        return str.replace(/[&<>"']/g, function (match) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[match];
        });
    }
});