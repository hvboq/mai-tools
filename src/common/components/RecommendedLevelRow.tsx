import {getMaimaiSongsLink} from '../arcade-songs';
import {GameRegion} from '../game-region';
import {GameVersion, LATEST_VERSION} from '../game-version';
import {getOfficialLevel} from '../level-helper';
import {RecommendedLevel} from '../rank-functions';

interface Props {
  gameRegion?: GameRegion;
  gameVer?: GameVersion;
  minGameVer?: number;
  maxGameVer?: GameVersion;
  rankTitle: string;
  recLv: RecommendedLevel;
  includeOldVersions?: boolean;
}

export const RecommendedLevelRow = ({
  gameRegion,
  gameVer,
  minGameVer,
  maxGameVer,
  rankTitle,
  recLv,
  includeOldVersions,
}: Props) => {
  const effectiveGameVer = gameVer ?? LATEST_VERSION;
  const officialLv = getOfficialLevel(effectiveGameVer, recLv.lv);
  const internalLv = recLv.lv.toFixed(1);
  const resolvedMinVer = minGameVer ?? (includeOldVersions ? 0 : gameVer);
  const resolvedMaxVer = maxGameVer ?? effectiveGameVer;
  return (
    <tr>
      <td className="recLvCell">
        <a
          href={getMaimaiSongsLink(
            internalLv,
            true,
            gameRegion,
            resolvedMinVer,
            resolvedMaxVer,
            effectiveGameVer,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          {internalLv}
        </a>{' '}
        (
        <a
          href={getMaimaiSongsLink(
            officialLv,
            false,
            gameRegion,
            resolvedMinVer,
            resolvedMaxVer,
            effectiveGameVer,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          {officialLv}
        </a>
        )
      </td>
      <td>{rankTitle}</td>
      <td>{recLv.minAchv.toFixed(4)}%</td>
      <td>{recLv.rating}</td>
    </tr>
  );
};
