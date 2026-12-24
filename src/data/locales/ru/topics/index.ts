import type { BranchId, Topic } from '../../../../types/course';
import { basicsTopics } from './basics';
import { firstOrderTopics } from './firstOrder';
import { higherDegreeTopics } from './higherDegree';
import { higherOrderTopics } from './higherOrder';
import { systemsLaplaceTopics } from './systemsLaplace';

export const ALL_TOPICS: Topic[] = [
  ...basicsTopics,
  ...firstOrderTopics,
  ...higherDegreeTopics,
  ...higherOrderTopics,
  ...systemsLaplaceTopics,
];

export const TOPICS_BY_BRANCH: Record<BranchId, Topic[]> = {
  basics: basicsTopics,
  'first-order': firstOrderTopics,
  'higher-degree': higherDegreeTopics,
  'higher-order': higherOrderTopics,
  'systems-laplace': systemsLaplaceTopics,
};

export function findTopicById(id: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}
