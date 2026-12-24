import type { CourseData } from '../../../types/course';
import { BRANCHES } from './branches';
import { ALL_TOPICS, TOPICS_BY_BRANCH } from './topics';

export const trCourseData: CourseData = {
  branches: BRANCHES,
  topics: ALL_TOPICS,
  topicsByBranch: TOPICS_BY_BRANCH,
};
