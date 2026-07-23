/**
 * Datos mock para las pruebas E2E de Position.
 * Replica la estructura del seed de backend (prisma/seed.ts)
 * para garantizar consistencia entre datos de test y datos reales.
 */

export const API_BASE_URL = 'http://localhost:3010';
export const POSITION_ID = 1;
export const POSITION_TITLE = 'Senior Full-Stack Engineer';

export const STAGE_NAMES = [
  'Initial Screening',
  'Technical Interview',
  'Manager Interview',
] as const;

export const MOCK_POSITIONS = [
  {
    id: 1,
    title: 'Senior Full-Stack Engineer',
    contactInfo: 'hr@lti.com',
    applicationDeadline: '2024-12-31T00:00:00.000Z',
    status: 'Open',
  },
  {
    id: 2,
    title: 'Data Scientist',
    contactInfo: 'hr@lti.com',
    applicationDeadline: '2024-12-31T00:00:00.000Z',
    status: 'Open',
  },
];

export const MOCK_INTERVIEW_FLOW = {
  interviewFlow: {
    positionName: POSITION_TITLE,
    interviewFlow: {
      id: 1,
      description: 'Standard development interview process',
      interviewSteps: [
        { id: 1, name: 'Initial Screening', orderIndex: 1 },
        { id: 2, name: 'Technical Interview', orderIndex: 2 },
        { id: 3, name: 'Manager Interview', orderIndex: 3 },
      ],
    },
  },
};

export const MOCK_CANDIDATES = [
  {
    candidateId: 3,
    fullName: 'Carlos García',
    currentInterviewStep: 'Initial Screening',
    averageScore: 0,
    applicationId: 4,
  },
  {
    candidateId: 1,
    fullName: 'John Doe',
    currentInterviewStep: 'Technical Interview',
    averageScore: 5,
    applicationId: 1,
  },
  {
    candidateId: 2,
    fullName: 'Jane Smith',
    currentInterviewStep: 'Technical Interview',
    averageScore: 4,
    applicationId: 3,
  },
];

/** Candidatos esperados por fase (para validaciones de test) */
export const CANDIDATES_BY_STAGE: Record<string, string[]> = {
  'Initial Screening': ['Carlos García'],
  'Technical Interview': ['John Doe', 'Jane Smith'],
  'Manager Interview': [],
};

export const MOCK_UPDATE_RESPONSE = {
  message: 'Candidate stage updated successfully',
  data: { id: 1 },
};
