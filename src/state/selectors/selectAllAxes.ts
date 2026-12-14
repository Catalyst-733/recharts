import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { AxisId, defaultAxisId, XAxisSettings, YAxisSettings } from '../cartesianAxisSlice';

export const selectAllXAxes: (state: RechartsRootState) => ReadonlyArray<XAxisSettings> = createSelector(
  (state: RechartsRootState) => state.cartesianAxis.xAxis,
  (xAxisMap): ReadonlyArray<XAxisSettings> => {
    return Object.values(xAxisMap);
  },
);

export const selectAllYAxes: (state: RechartsRootState) => ReadonlyArray<YAxisSettings> = createSelector(
  (state: RechartsRootState) => state.cartesianAxis.yAxis,
  (yAxisMap): ReadonlyArray<YAxisSettings> => {
    return Object.values(yAxisMap);
  },
);

/**
 * The axis that stands for its dimension when the chart has more than one: the one with the default
 * id, or else the first one.
 */
export function primaryAxisId(axes: ReadonlyArray<{ id: AxisId }>): AxisId | undefined {
  return axes.some(axis => axis.id === defaultAxisId) ? defaultAxisId : axes[0]?.id;
}
