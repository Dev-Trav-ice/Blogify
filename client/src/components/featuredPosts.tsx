import { featuredPosts } from "@/constants/data";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

export default function FeaturedPosts() {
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
    <div className="py-8 grid grid-cols-3 gap-10">
      <div className="col-span-2">
        <div className="relative h-full">
          <img
            src="https://images.pexels.com/photos/265129/pexels-photo-265129.jpeg"
            alt=""
            className="rounded-xl h-100 w-full object-cover"
          />
          <div className="absolute bottom-0 py-4 backdrop-blur-xs bg-black/40 rounded-b-xl w-full h-30 px-4">
            <div className="flex flex-col gap-3">
              <Link
                className="px-3 w-fit text-white font-bold text-sm py-2 rounded-xl border border-white"
                to={""}
              >
                Business
              </Link>
              <h1 className="text-2xl text-wrap font-bold text-white">
                Unlocking Business Efficiency with SaaS Solutions
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-1">
        <div>
          <h1 className="text-2xl font-bold mb-4">Other featured Posts</h1>

          <div className="flex flex-col gap-3">
            {featuredPosts.map((post) => (
              <div
                className="flex gap-2 border-b border-gray-300 pb-2"
                key={post.id}
              >
                <div>
                  <img
                    className="h-16 w-32 object-cover rounded-lg"
                    src={post.img}
                    alt=""
                  />
                </div>
                <h1 className="leading-6">{post.title}</h1>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
