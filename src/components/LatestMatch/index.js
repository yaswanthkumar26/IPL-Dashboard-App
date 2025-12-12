// Write your code here
import './index.css'

const LatestMatch = ({latestMatchDetails}) => {
  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchDetails

  return (
    <div className="latest-match-card">
      <div className="latest-match-details-1">
        <p className="competing-team-name">{competingTeam}</p>
        <p className="match-date">{date}</p>
        <p className="match-venue">{venue}</p>
        <p className="match-result">{result}</p>
      </div>
      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="competing-team-logo"
      />
      <div className="latest-match-details-2">
        <p className="details-heading">First Innings</p>
        <p className="details-text">{firstInnings}</p>
        <p className="details-heading">Second Innings</p>
        <p className="details-text">{secondInnings}</p>
        <p className="details-heading">Man Of The Match</p>
        <p className="details-text">{manOfTheMatch}</p>
        <p className="details-heading">Umpires</p>
        <p className="details-text">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
