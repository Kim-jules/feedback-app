import Image from "next/image";
import React from "react";

const PopularCommunities = () => {
  const communities = [
    {
      id: "c1",
      name: "r/javascript",
      members: "120k",
      img: "https://picsum.photos/40?random=1",
    },
    {
      id: "c2",
      name: "r/reactjs",
      members: "95k",
      img: "https://picsum.photos/40?random=2",
    },
    {
      id: "c3",
      name: "r/webdev",
      members: "150k",
      img: "https://picsum.photos/40?random=3",
    },
    {
      id: "c4",
      name: "r/startups",
      members: "80k",
      img: "https://picsum.photos/40?random=4",
    },
    {
      id: "c5",
      name: "r/AI",
      members: "200k",
      img: "https://picsum.photos/40?random=5",
    },
  ];

  return (
    <section className="bg-gray-100 rounded-2xl p-8 w-full md:w-80 sticky top-30 h-fit">
      <h2 className="text-lg font-semibold mb-4">Popular Communities</h2>
      <ul className="space-y-3">
        {communities.map((community) => (
          <li key={community.id} className="flex items-center gap-3">
            <Image
              src={community.img}
              alt={community.name}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="font-medium text-sm">{community.name}</p>
              <p className="text-xs text-gray-500">
                {community.members} members
              </p>
            </div>
            <button
              type="button"
              className="bg-purple-500 text-white text-xs px-3 py-1 rounded-full hover:bg-purple-600 transition"
            >
              Join
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PopularCommunities;
