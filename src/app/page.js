import HeroLiveMatch from "../components/home/heroliveMatch";
import FormatFilter from "../components/home/formatFilter";
import LiveMatches from "../components/home/liveMatches";
import MatchCentre from "../components/home/matchCentre";
import WatchLive from "../components/home/watchLive";
import SeriesSection from "../components/home/seriesSection";
import TournamentSection from "../components/home/tournamentSection";
import PlayerSpotlight from "../components/home/playerSpotlight";
import NewsSection from "../components/home/newsSection";
import VideoSection from "../components/home/videoSection";
import StatsSection from "../components/home/statsSection";
import PointsTableSection from "../components/home/Pointstablesection";
import StadiumSection from "../components/home/stadiumSection";
import MatchCardGenerator from "../components/home/matchcardGenerator";

export default function HomePage() {
  return (
    <main>
      {/* <Navbar /> */}
      <HeroLiveMatch />
      <FormatFilter />
      <LiveMatches />
      <MatchCentre />
      <WatchLive />
      <SeriesSection />
      <TournamentSection />
      <PlayerSpotlight />
      <NewsSection />
      <VideoSection />
      <StatsSection />
      <PointsTableSection />
      <StadiumSection />
      <MatchCardGenerator />
      {/* <Footer /> */}
    </main>
  );
}