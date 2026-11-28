import { getTopic } from './syllabus';
import { getTopicCoverage } from './syllabusProgress';

export function buildTopicPracticeOutline(subjectId, topicId) {
  const found = getTopic(subjectId, topicId);
  if (!found) return null;

  const subtopics = found.topic.subtopics || [];
  const split = Math.ceil(subtopics.length / 2);
  const coverage = getTopicCoverage(subjectId, topicId);

  return {
    chapter: found.chapter,
    topic: found.topic,
    coverage,
    sections: [
      {
        id: 'understand',
        title: 'Understand',
        description: 'Definitions, quantities and graph interpretation.',
        icon: 'solar:book-2-bold',
        subtopics: subtopics.slice(0, split),
      },
      {
        id: 'apply',
        title: 'Apply',
        description: 'Equations, calculations and problem-solving.',
        icon: 'solar:target-bold',
        subtopics: subtopics.slice(split),
      },
    ],
  };
}
