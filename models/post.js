const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../posts.json');


function readData() {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
}


function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = {
  getAllPosts() {
    return readData();
  },

  createPost(post) {
    const posts = readData();
    posts.push(post);
    writeData(posts);
    return post;
  },

  updatePost(id, updatedPost) {
    const posts = readData();
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return null;
    posts[index] = { ...posts[index], ...updatedPost };
    writeData(posts);
    return posts[index];
  },

  deletePost(id) {
    let posts = readData();
    const newPosts = posts.filter(p => p.id !== id);
    writeData(newPosts);
  }
};
