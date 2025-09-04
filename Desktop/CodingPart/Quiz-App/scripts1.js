function createPost() {
    const newPostText = document.getElementById('new-post').value;

    if (newPostText.trim() !== '') {
        const postContainer = document.createElement('div');
        postContainer.classList.add('post');

        const postTitle = document.createElement('h3');
        postTitle.textContent = 'New Post';
        const postContent = document.createElement('p');
        postContent.textContent = newPostText;

        postContainer.appendChild(postTitle);
        postContainer.appendChild(postContent);

        const postsSection = document.querySelector('.recent-posts');
        postsSection.appendChild(postContainer);

        document.getElementById('new-post').value = ''; // Clear the input field
    } else {
        alert('Please enter some text for your post!');
    }
}
