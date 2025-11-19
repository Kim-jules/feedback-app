import PostCard from "@/components/PostCard";
import NavBar from "@/components/NavBar";
import PopularCommunities from "@/components/PopularCommunities";
import FiltersSidebar from "@/components/FiltersSidebar";

export default function Home() {
  const posts = [
    {
      id: "1",
      title: "Dark mode should be added to the app",
      description:
        "It would be great to have a dark theme option for better usability at night.",
      category: "Feature",
      author: {
        id: "u1",
        username: "tech_guy",
        profilePic: "https://i.pravatar.cc/150?img=1",
      },
      upvotes: 124,
      downvotes: 5,
      image: "https://picsum.photos/seed/darkmode/600/400",
      createdAt: "2025-09-16T09:20:00Z",
      comments: [
        {
          id: "c1",
          author: {
            username: "design_girl",
            profilePic: "https://i.pravatar.cc/150?img=2",
          },
          content: "Yes! My eyes would thank you.",
          createdAt: "2025-09-16T10:00:00Z",
          replies: [
            {
              id: "c1-r1",
              author: {
                username: "nightowl",
                profilePic: "https://i.pravatar.cc/150?img=3",
              },
              content: "Same here, I only browse at night.",
              createdAt: "2025-09-16T10:15:00Z",
            },
          ],
        },
      ],
    },
    {
      id: "2",
      title: "Search feature is too slow",
      description:
        "Searching for posts sometimes takes more than 10 seconds to return results.",
      category: "Bug",
      author: {
        id: "u2",
        username: "bug_hunter",
        profilePic: "https://i.pravatar.cc/150?img=4",
      },
      upvotes: 87,
      downvotes: 2,
      createdAt: "2025-09-15T15:45:00Z",
      comments: [
        {
          id: "c2",
          author: {
            username: "dev_john",
            profilePic: "https://i.pravatar.cc/150?img=5",
          },
          content: "We are aware of this and working on optimizing queries.",
          createdAt: "2025-09-15T16:00:00Z",
          replies: [],
        },
      ],
    },
    {
      id: "3",
      title: "Add emoji reactions to comments",
      description: "Instead of only upvoting, let users react with emojis.",
      category: "Improvement",
      author: {
        id: "u3",
        username: "happy_user",
        profilePic: "https://i.pravatar.cc/150?img=6",
      },
      upvotes: 53,
      downvotes: 10,
      image: "https://picsum.photos/seed/emojis/600/400",
      createdAt: "2025-09-14T18:30:00Z",
      comments: [
        {
          id: "c3",
          author: {
            username: "emoji_fan",
            profilePic: "https://i.pravatar.cc/150?img=7",
          },
          content: "Yes! I want to add 😂 and 👍 to funny posts.",
          createdAt: "2025-09-14T19:00:00Z",
          replies: [],
        },
      ],
    },
    {
      id: "4",
      title: "Weekly leaderboard for top contributors",
      description:
        "It would motivate users if we had a leaderboard showing top posters and commenters.",
      category: "Feature",
      author: {
        id: "u4",
        username: "community_admin",
        profilePic: "https://i.pravatar.cc/150?img=8",
      },
      upvotes: 210,
      downvotes: 8,
      image: "https://picsum.photos/seed/leaderboard/600/400",
      createdAt: "2025-09-13T12:00:00Z",
      comments: [
        {
          id: "c4",
          author: {
            username: "motivated_user",
            profilePic: "https://i.pravatar.cc/150?img=9",
          },
          content: "Yes! This would be fun and engaging.",
          createdAt: "2025-09-13T12:30:00Z",
          replies: [],
        },
      ],
    },
    {
      id: "5",
      title: "Allow login with Google and GitHub",
      description:
        "Social logins would make it much easier for new users to join quickly.",
      category: "Improvement",
      author: {
        id: "u5",
        username: "dev_sam",
        profilePic: "https://i.pravatar.cc/150?img=10",
      },
      upvotes: 175,
      downvotes: 12,
      createdAt: "2025-09-12T08:15:00Z",
      comments: [
        {
          id: "c5",
          author: {
            username: "onboarding_expert",
            profilePic: "https://i.pravatar.cc/150?img=11",
          },
          content:
            "This is a must for growth. Many people prefer one-click login.",
          createdAt: "2025-09-12T08:40:00Z",
          replies: [],
        },
      ],
    },
    {
      id: "6",
      title: "Mobile app has frequent crashes",
      description:
        "The Android app crashes when scrolling through comments on older devices.",
      category: "Bug",
      author: {
        id: "u6",
        username: "mobile_tester",
        profilePic: "https://i.pravatar.cc/150?img=12",
      },
      upvotes: 300,
      downvotes: 25,
      image: "https://picsum.photos/seed/mobilebug/600/400",
      createdAt: "2025-09-11T21:10:00Z",
      comments: [
        {
          id: "c6",
          author: {
            username: "android_dev",
            profilePic: "https://i.pravatar.cc/150?img=13",
          },
          content: "Can confirm, happens on my Galaxy S9.",
          createdAt: "2025-09-11T21:45:00Z",
          replies: [
            {
              id: "c6-r1",
              author: {
                username: "qa_tester",
                profilePic: "https://i.pravatar.cc/150?img=14",
              },
              content:
                "Looks like an issue with memory leaks when rendering threads.",
              createdAt: "2025-09-11T22:10:00Z",
            },
          ],
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <NavBar />
      <FiltersSidebar />
      <main className="flex justify-center gap-10 px-4 md:px-8 mt-6 md:ml-72">
        <div className="max-w-2xl">
          <PostCard data={posts} />
        </div>
        <div className="hidden lg:block w-64">
          <PopularCommunities />
        </div>
      </main>
    </div>
  );
}
