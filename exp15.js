// Local JSON Data (Constraint 1)
let posts = [
  {
    id: 1,
    title: "Mastering JavaScript",
    content: "Learn advanced JavaScript concepts and modern ES6+ features.",
    featured: true
  },
  {
    id: 2,
    title: "CSS Animations Guide",
    content: "Create beautiful animations using pure CSS.",
    featured: false
  },
  {
    id: 3,
    title: "Web Development Trends 2026",
    content: "Explore upcoming technologies in web development.",
    featured: true
  },
  {
    id: 4,
    title: "Frontend vs Backend",
    content: "Understand the difference between frontend and backend development.",
    featured: false
  }
];

const featuredContainer = document.getElementById("featuredPosts");
const postsContainer = document.getElementById("postsContainer");

// Render Posts
function renderPosts() {
  featuredContainer.innerHTML = "";
  postsContainer.innerHTML = "";

  posts.forEach(post => {
    if (post.featured) {
      const featuredCard = document.createElement("div");
      featuredCard.className = "featured-card";
      featuredCard.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.content}</p>
      `;
      featuredContainer.appendChild(featuredCard);
    }

    const postCard = document.createElement("div");
    postCard.className = "post-card";
    postCard.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
    `;
    postsContainer.appendChild(postCard);
  });
}

// Delete Post (Constraint 3)
function deletePost(id) {
  posts = posts.filter(post => post.id !== id);
  renderPosts();
}

// Initial Render
renderPosts();
