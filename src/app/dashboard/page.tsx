import { db } from "@/db";
import { users, posts } from "@/db/schema";
import { eq } from "drizzle-orm";

export default async function Dashboard() {
  // Fetch data from database
  const allUsers = await db.select().from(users);
  const allPosts = await db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      createdAt: posts.createdAt,
      author: users.name,
    })
    .from(posts)
    .leftJoin(users, eq(posts.authorId, users.id));

  return (
    <div className="min-h-screen bg-neutral-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
          <p className="text-gray-300">Manage users and posts in your database.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Users Section */}
          <div className="bg-neutral-800 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Users</h2>
            <div className="space-y-4">
              {allUsers.length === 0 ? (
                <p className="text-gray-400">No users yet. Create some via the API!</p>
              ) : (
                allUsers.map((user) => (
                  <div key={user.id} className="bg-neutral-700 p-4 rounded">
                    <h3 className="font-semibold">{user.name}</h3>
                    <p className="text-gray-300">{user.email}</p>
                    <p className="text-sm text-gray-400">
                      Joined: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Posts Section */}
          <div className="bg-neutral-800 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Posts</h2>
            <div className="space-y-4">
              {allPosts.length === 0 ? (
                <p className="text-gray-400">No posts yet. Create some via the API!</p>
              ) : (
                allPosts.map((post) => (
                  <div key={post.id} className="bg-neutral-700 p-4 rounded">
                    <h3 className="font-semibold">{post.title}</h3>
                    <p className="text-gray-300 mb-2">{post.content}</p>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>By: {post.author || "Unknown"}</span>
                      <span>{post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Unknown'}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* API Info */}
        <div className="mt-8 bg-neutral-800 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">API Endpoints</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">Users API</h3>
              <ul className="text-gray-300 space-y-1">
                <li><code className="bg-neutral-700 px-2 py-1 rounded">GET /api/users</code> - Get all users</li>
                <li><code className="bg-neutral-700 px-2 py-1 rounded">POST /api/users</code> - Create user</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Posts API</h3>
              <ul className="text-gray-300 space-y-1">
                <li><code className="bg-neutral-700 px-2 py-1 rounded">GET /api/posts</code> - Get all posts</li>
                <li><code className="bg-neutral-700 px-2 py-1 rounded">POST /api/posts</code> - Create post</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}