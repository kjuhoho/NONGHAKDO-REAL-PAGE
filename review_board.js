document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('post-form');
    const postAuthorInput = document.getElementById('post-author');
    const postPasswordInput = document.getElementById('post-password');
    const postContentInput = document.getElementById('post-content');
    const postImageInput = document.getElementById('post-image'); // 이미지 입력 필드
    const postList = document.getElementById('post-list');

    const STORAGE_KEY = 'reviewPosts'; // 여행 후기 게시판 전용 키

    loadPosts();

    postForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const author = postAuthorInput.value;
        const password = postPasswordInput.value;
        const content = postContentInput.value;
        const imageFile = postImageInput.files[0];

        if (!author || !password || !content) {
            alert('작성자, 비밀번호, 내용을 모두 입력해주세요.');
            return;
        }

        // 이미지 파일을 Base64로 변환
        if (imageFile) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const newPost = createPostObject(author, password, content, event.target.result);
                saveAndDisplayPost(newPost);
            };
            reader.readAsDataURL(imageFile);
        } else {
            const newPost = createPostObject(author, password, content, null);
            saveAndDisplayPost(newPost);
        }
    });

    function createPostObject(author, password, content, imageData) {
        return {
            id: Date.now(),
            author,
            password,
            content,
            image: imageData, // 이미지 데이터 추가
            date: new Date().toLocaleString('ko-KR')
        };
    }

    function saveAndDisplayPost(post) {
        savePost(post);
        addPostToDOM(post);
        postForm.reset();
    }

    function loadPosts() {
        const posts = getPosts();
        postList.innerHTML = '';
        posts.forEach(post => addPostToDOM(post, false));
    }

    function addPostToDOM(post, prepend = true) {
        const postElement = document.createElement('div');
        postElement.classList.add('post');
        postElement.dataset.id = post.id;

        // 이미지가 있으면 이미지 태그를 추가
        const imageHTML = post.image ? `<img src="${post.image}" alt="첨부 이미지" class="post-image">` : '';

        postElement.innerHTML = `
            <div class="post-header">
                <div>
                    <span class="post-author">${escapeHTML(post.author)}</span>
                    <span class="post-date">${post.date}</span>
                </div>
                <button class="delete-button">삭제</button>
            </div>
            <div class="post-content">${escapeHTML(post.content)}</div>
            ${imageHTML}
        `;

        postElement.querySelector('.delete-button').addEventListener('click', () => {
            const password = prompt('게시글을 삭제하려면 비밀번호를 입력하세요.');
            if (password === post.password) {
                deletePost(post.id);
            } else if (password !== null) {
                alert('비밀번호가 일치하지 않습니다.');
            }
        });

        if (prepend) {
            postList.prepend(postElement);
        } else {
            postList.appendChild(postElement);
        }
    }

    function getPosts() {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    }

    function savePost(post) {
        const posts = getPosts();
        posts.push(post);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }

    function deletePost(id) {
        let posts = getPosts();
        posts = posts.filter(p => p.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
        
        const postElement = document.querySelector(`.post[data-id='${id}']`);
        if (postElement) postElement.remove();
    }

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }
});