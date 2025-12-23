import Posts from "../../components/posts/Posts"
import Share from "../../components/share/Share"
import Stories from "../../components/stories/Stories"

const Home = () => {
  return (
    <div className="home mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-6">
      <Stories />
      <Share />
      <Posts />
    </div>
  );
};

export default Home
