class PostsClient {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
  }

  async getAllPosts() {
    return this.request.get('/posts');
  }

  async getPostById(id) {
    return this.request.get(`/posts/${id}`);
  }

  async createPost(payload) {
    return this.request.post('/posts', { data: payload });
  }

  async updatePost(id, payload) {
    return this.request.put(`/posts/${id}`, { data: payload });
  }

  async deletePost(id) {
    return this.request.delete(`/posts/${id}`);
  }
}

module.exports = { PostsClient };
