import { recentPosts } from "@/constants/data";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

export default function RecentPosts() {
  const fetchPosts = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/posts/featured`,
        {
          credentials: "include",
          method: "GET",
        },
      );

      const data = await res.json();

      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const { data } = useQuery({
    queryKey: ["featuredPosts"],
    queryFn: fetchPosts,
  });

  console.log(data);
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Recent Posts</h1>
        <Link
          className="px-4 py-1 rounded-lg border border-gray-300 text-sm"
          to={""}
        >
          All Posts
        </Link>
      </div>

      <div className="py-5">
        <div className="grid grid-cols-3 gap-10">
          {recentPosts.map((post) => (
            <div className="flex flex-col gap-4" key={post.id}>
              <div className="h-60">
                <img
                  src={post.img}
                  className="rounded-lg h-full w-full object-cover"
                  alt=""
                />
              </div>

              <div className="flex flex-col gap-2">
                <h1 className="text-xl font-semibold leading-5">
                  {post.title}
                </h1>
                <p className="text-sm leading-5">{post.summary}</p>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <img
                    className="w-7 h-7 rounded-full object-cover"
                    src={post.user.profilePic}
                    alt=""
                  />
                  <h3 className="text-sm">{post.user.username}</h3>
                </div>
                <div>
                  <span className="text-xs font-semibold">3 min read</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
