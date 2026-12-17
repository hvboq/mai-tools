import {useMemo} from 'react';

interface NextRankInfoProps {
  nextRank?: {title: string; diff: number};
  showTitle: boolean;
  isDxMode?: boolean;
}

export const NextRankInfo = ({nextRank, showTitle, isDxMode}: NextRankInfoProps) => {
  const nextRankTitle = showTitle && nextRank ? nextRank.title : '';
  const nextRankDiff = useMemo(() => {
    if (!nextRank) {
      return '—————';
    }
    const {diff} = nextRank;
    if (typeof diff !== 'number') {
      return diff;
    }
    return (isDxMode ?? Math.round(diff) !== diff)
      ? diff.toFixed(4) + '%'
      : diff.toLocaleString('en');
  }, [nextRank, isDxMode]);
  return (
    <tr className="nextRank">
      <th className="noRightBorder" colSpan={4}>
        NEXT RANK
      </th>
      <td className="noLeftBorder" colSpan={2}>
        {nextRankTitle && <span className="nextRankTitle">{nextRankTitle}</span>}
        {nextRankDiff && <span className="nextRankDiff">{nextRankDiff}</span>}
      </td>
    </tr>
  );
};
