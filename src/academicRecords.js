
export const academicRecords = {
  grades: {
    title: 'Academic Grades',
    label: 'Grades',
    icon: 'book',
    columns: [
      'Subject Code',
      'Subject',
      'Grade',
      'Semester'
    ],
    message: 'No grade information available.',
    description: 'View your academic grades.'
  },

  accountabilities: {
    title: 'Financial Accountabilities',
    label: 'Finances',
    icon: 'wallet',
    columns: [
      'Description',
      'Amount',
      'Payment',
      'Balance'
    ],
    message: 'No financial information available.',
    description: 'Review your financial information.'
  },

  evaluation: {
    title: 'Current Professors',
    label: 'Professors',
    icon: 'check',
    columns: [
      'Professor',
      'Subject',
      'Evaluation Status'
    ],
    message: 'No professor information available.',
    description: 'View your current professors.'
  },

  enrollment: {
    title: 'Enrollment History',
    label: 'Enrollment',
    icon: 'history',
    columns: [
      'School Year',
      'Semester',
      'Course',
      'Status'
    ],
    message: 'No enrollment history available.',
    description: 'Review your enrollment records.'
  },

  credentials: {
    title: 'Lacking Credentials',
    label: 'Credentials',
    icon: 'file',
    columns: [
      'Required Document',
      'Status',
      'Remarks'
    ],
    message: 'No credential information available.',
    description: 'Review your document requirements.'
  }
};

export function getRecords(student, category) {
  const records = student?.academicRecords?.[category];

  return Array.isArray(records) ? records : [];
}

export function formatRecordValue(category, index, value) {
  if (
    category === 'accountabilities' &&
    index > 0 &&
    value !== '' &&
    value !== null &&
    value !== undefined &&
    Number.isFinite(Number(value))
  ) {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP'
    }).format(Number(value));
  }

  return value ?? '—';
}
