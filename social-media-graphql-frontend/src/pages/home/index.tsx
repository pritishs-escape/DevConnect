import Feed from "../feed";
import { useRecoilValue } from "recoil";
import { userDataState } from "../../lib/recoil/atom";

const Home = () => {
  const userData = useRecoilValue(userDataState);

  return (
    <div className="h-full">
      <div className="mb-4 rounded-2xl border border-border/70 bg-card/80 p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
          DevConnect
        </p>
        <h3 className="text-xl font-semibold tracking-tight text-left">
          {`Welcome back${userData?.name ? `, ${userData.name.split(" ")[0]}` : ""}`}
        </h3>
        <p className="text-muted-foreground text-left">
          Share quick updates, follow your network, and stay in the loop with your community.
        </p>
      </div>
      <Feed />
    </div>
  );
};

export default Home;
