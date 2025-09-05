let postsData = [];
let usersData = [];
let commentsData = [];



//:::::::::::::::::::Users::::::::::::::::::::::::::
// Fetch Users
async function fetchData() {
  try {
    const Users = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!Users.ok) throw new Error("Error");

    const data = await Users.json();
    console.log(data);

    const usersElement = document.getElementById("usersCount");
    if (usersElement) {
      usersElement.innerText = data.length;
    }

    usersData = data;
    localStorage.setItem("users", JSON.stringify(usersData)); // نخزن نسخة
    renderUsers(usersData);

  } catch (error) {
    console.error("Data Error", error);
  }
}

// Render Users
function renderUsers(users) {

  const tbody = document.getElementById("usersBody");
  let html = "";
  const favorites = JSON.parse(localStorage.getItem("usersFavorites") || "{}")
  users.forEach((user, index) => {
     const isFav = favorites[user.id] ? "★" : "☆";
     const color = favorites[user.id] ? "gold" : "black";
    html += `
      <tr id="user-row-${index}">
        <td class="favorite-cell" onclick="toggleUserFavorite(${user.id}, ${index})" style="cursor:pointer; color:${color}; font-size:20px;">${isFav}</td>
        <td>${user.id}</td>
        <td class="name-cell">${user.name}</td>
        <td>${user.email}</td>
        <td>${user.phone}</td>
        <td>${user.website}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editUser(${index})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>`;
  });
  tbody.innerHTML = html;

  if ($.fn.DataTable.isDataTable('#usersTable')) {
    $('#usersTable').DataTable().clear().destroy();
  }

  $('#usersTable').DataTable({
    paging: true,
    searching: true,
    ordering: true,
    info: true,
    lengthMenu: [5, 10, 25, 50],
  });
}
function toggleUserFavorite(userId, rowIndex) {

  const favorites = JSON.parse(localStorage.getItem("usersFavorites") || "{}");


  if (favorites[userId]) {
    delete favorites[userId];
  } else {
    favorites[userId] = true;
  }

  
  localStorage.setItem("usersFavorites", JSON.stringify(favorites));

  
  const starCell = document.querySelector(`#user-row-${rowIndex} .favorite-cell`);
  if (starCell) {
    starCell.innerText = favorites[userId] ? "★" : "☆";
    starCell.style.color = favorites[userId] ? "gold" : "black";
  }
}


// Edit User
function editUser(index) {

  const newName = prompt("Enter new name:", usersData[index].name);

  if (newName !== null && newName.trim() !== "") {
    usersData[index].name = newName;
    localStorage.setItem("users", JSON.stringify(usersData));


    document.querySelector(`#user-row-${index} .name-cell`).innerText = newName;
  }

}

// Delete User
function deleteUser(index) {
  usersData.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(usersData));


  const row = document.getElementById(`user-row-${index}`);
  if (row) row.remove();
}

//:::::::::::::::::::posts::::::::::::::::::::::::::
// Fetch Posts
async function fetchposts() {
  try {
    const posts = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!posts.ok) throw new Error("Error");

    const data = await posts.json();
    console.log(data);

    const postsElement = document.getElementById("postsCount");
    if (postsElement) {
      postsElement.innerText = data.length;
    }

    postsData = data;
    localStorage.setItem("posts", JSON.stringify(postsData));
    renderPosts(postsData);

  } catch (error) {
    console.error("Data Error", error);
  }
}


// Render Posts
function renderPosts(posts) {
  const tbody = document.getElementById("postsBody");
  const favorites = JSON.parse(localStorage.getItem("postsFavorites") || "{}"); // جلب المفضلات

  let html = "";

  if (!posts || posts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="text-center">No data available</td></tr>`;
    return;
  }

  posts.forEach((post, index) => {
    const isFav = favorites[post.id] ? "★" : "☆";
    const color = favorites[post.id] ? "gold" : "black";

    html += `
      <tr id="post-row-${index}">
        <td class="favorite-cell" onclick="togglePostFavorite(${post.id}, ${index})" style="cursor:pointer; color:${color}; font-size:20px;">${isFav}</td>
        <td>${post.id}</td>
        <td>${post.userId}</td>
        <td class="title-cell">${post.title}</td>
        <td>${post.body}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editPost(${index})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deletePost(${index})">Delete</button>
        </td>
      </tr>`;
  });

  tbody.innerHTML = html;

  if ($.fn.DataTable.isDataTable('#postsTable')) {
    $('#postsTable').DataTable().clear().destroy();
  }

  $('#postsTable').DataTable({
    paging: true,
    searching: true,
    ordering: true,
    info: true,
    lengthMenu: [5, 10, 25, 50],
  });
}


function togglePostFavorite(postId, rowIndex) {
  const favorites = JSON.parse(localStorage.getItem("postsFavorites") || "{}");

  if (favorites[postId]) {
    delete favorites[postId];
  } else {
    favorites[postId] = true;
  }

  localStorage.setItem("postsFavorites", JSON.stringify(favorites));

  const starCell = document.querySelector(`#post-row-${rowIndex} .favorite-cell`);
  if (starCell) {
    starCell.innerText = favorites[postId] ? "★" : "☆";
    starCell.style.color = favorites[postId] ? "gold" : "black";
  }
}



//Edit
function editPost(index) {
  const newTitle = prompt("Enter new title:", postsData[index].title);

  if (newTitle !== null && newTitle.trim() !== "") {
    postsData[index].title = newTitle;
    localStorage.setItem("posts", JSON.stringify(postsData));


    document.querySelector(`#row-${index} .title-cell`).innerText = newTitle;
  }
}



//Delete
function deletePost(index) {
  postsData.splice(index, 1);
  localStorage.setItem("posts", JSON.stringify(postsData));


  const row = document.getElementById(`row-${index}`);
  if (row) row.remove();
}






// =================== Comments ===================

// Fetch Comments
async function fetchcomments() {
  try {
    const comments = await fetch("https://jsonplaceholder.typicode.com/comments");
    if (!comments.ok) throw new Error("Error");

    const data = await comments.json();
    console.log(data);

    const commentsElement = document.getElementById("commentsCount");
    if (commentsElement) {
      commentsElement.innerText = data.length;
    }

    commentsData = data;
    localStorage.setItem("comments", JSON.stringify(commentsData));
    renderComments(commentsData);

  } catch (error) {
    console.error("Data Error", error);
  }
}

// Render Comments
function renderComments(comments) {
  const tbody = document.getElementById("commentsBody");
  const favorites = JSON.parse(localStorage.getItem("commentsFavorites") || "{}"); // هنا

  let html = "";
  comments.forEach((comment, index) => {
    const isFav = favorites[comment.id] ? "★" : "☆";
    const color = favorites[comment.id] ? "gold" : "black";

    html += `
      <tr id="comment-row-${index}">
        <td class="favorite-cell" onclick="toggleCommentFavorite(${comment.id}, ${index})" style="cursor:pointer; color:${color}; font-size:20px;">${isFav}</td>
        <td>${comment.id}</td>
        <td>${comment.postId}</td>
        <td class="name-cell">${comment.name}</td>
        <td>${comment.email}</td>
        <td>${comment.body}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editComment(${index})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteComment(${index})">Delete</button>
        </td>
      </tr>`;
  });

  tbody.innerHTML = html;

  if ($.fn.DataTable.isDataTable('#commentsTable')) {
    $('#commentsTable').DataTable().clear().destroy();
  }

  $('#commentsTable').DataTable({
    paging: true,
    searching: true,
    ordering: false,
    info: true,
    lengthMenu: [5, 10, 25, 50],
  });
}

function toggleCommentFavorite(commentId, rowIndex) {
  const favorites = JSON.parse(localStorage.getItem("commentsFavorites") || "{}");

  if (favorites[commentId]) {
    delete favorites[commentId];
  } else {
    favorites[commentId] = true;
  }

  localStorage.setItem("commentsFavorites", JSON.stringify(favorites));

  const starCell = document.querySelector(`#comment-row-${rowIndex} .favorite-cell`);
  if (starCell) {
    starCell.innerText = favorites[commentId] ? "★" : "☆";
    starCell.style.color = favorites[commentId] ? "gold" : "black";
  }
}



// Edit Comment
function editComment(index) {
  const newName = prompt("Enter new comment name:", commentsData[index].name);
  if (newName !== null && newName.trim() !== "") {
    commentsData[index].name = newName;
    localStorage.setItem("comments", JSON.stringify(commentsData));


    document.querySelector(`#comment-row-${index} .name-cell`).innerText = newName;
  }
}

// Delete Comment
function deleteComment(index) {
  commentsData.splice(index, 1);
  localStorage.setItem("comments", JSON.stringify(commentsData));


  const row = document.getElementById(`comment-row-${index}`);
  if (row) row.remove();
}





// =================== Init ===================
document.addEventListener("DOMContentLoaded", () => {
  fetchData();
  fetchposts();
  fetchcomments();
  initUserSearch();
  initPostSearch();
  initCommentSearch();
});
//                      Edit And Delete
//Post

