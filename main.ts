import posts from "./POSTS.json" with { type: "json" };

console.log(`Boost X entry for @${posts.xAccount}: ${posts.posts.length} posts`);
for (const entry of posts.posts) {
  console.log(`${entry.code} ${entry.post} -> ${entry.target} liked=${entry.liked}`);
}
