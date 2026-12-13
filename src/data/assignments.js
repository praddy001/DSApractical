import { cppAssignments } from './assignmentsCpp';
import { pythonAssignmentsPart1 } from './assignmentsPython1';
import { pythonAssignmentsPart2 } from './assignmentsPython2';

export const assignments = [
  ...cppAssignments,
  ...pythonAssignmentsPart1,
  ...pythonAssignmentsPart2,
];

export const getAssignmentById = (id) =>
  assignments.find((item) => item.id === Number(id));
