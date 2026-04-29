import PostCard from "../components/PostCard";

{posts.map((post) => (
  <PostCard key={post._id} post={post} />
))}
