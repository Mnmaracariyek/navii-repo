// language: JavaScript, file: src/utils/dataGenerator.js
import { faker } from '@faker-js/faker';

const formatDate = (date) => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

const getAcademicTerm = (date = new Date()) => {
  const month = date.getMonth();
  const year = date.getFullYear();
  if (month >= 7) return { season: 'Fall', year, term: `Fall ${year}` };
  if (month <= 4) return { season: 'Spring', year, term: `Spring ${year}` };
  return { season: 'Summer', year, term: `Summer ${year}` };
};

const shiftTerm = (termInfo, delta) => {
  const { season, year } = termInfo;

  if (season === 'Fall') {
    if (delta === -1) return { season: 'Spring', year };
    if (delta === -2) return { season: 'Fall', year: year - 1 };
    if (delta === 1) return { season: 'Spring', year: year + 1 };
  } else if (season === 'Spring') {
    if (delta === -1) return { season: 'Fall', year: year - 1 };
    if (delta === -2) return { season: 'Spring', year: year - 1 };
    if (delta === 1) return { season: 'Fall', year };
  } else {
    if (delta === -1) return { season: 'Spring', year };
    if (delta === -2) return { season: 'Fall', year: year - 1 };
    if (delta === 1) return { season: 'Fall', year };
  }

  return termInfo;
};

const termLabel = (t) => `${t.season} ${t.year}`;

const commonCourses = [
  { code: 'ENG 1310', name: 'College Writing I', hours: 3 },
  { code: 'ENG 1320', name: 'College Writing II', hours: 3 },
  { code: 'HIST 1310', name: 'History of US to 1877', hours: 3 },
  { code: 'POSI 2310', name: 'Principles of American Govt', hours: 3 },
  { code: 'COMM 1310', name: 'Fund. of Human Communication', hours: 3 },
  { code: 'PHIL 1305', name: 'Philosophy & Critical Thinking', hours: 3 },
  { code: 'ART 2313', name: 'Introduction to Fine Arts', hours: 3 },
];

const majorCoursesPool = {
  CS: [
    { code: 'CS 1428', name: 'Foundations of Computer Science I', hours: 4 },
    { code: 'CS 2308', name: 'Foundations of Computer Science II', hours: 3 },
    { code: 'CS 3358', name: 'Data Structures', hours: 3 },
    { code: 'MATH 2471', name: 'Calculus I', hours: 4 },
    { code: 'MATH 2358', name: 'Discrete Mathematics I', hours: 3 },
  ],
  BA: [
    { code: 'MGT 3303', name: 'Management of Organizations', hours: 3 },
    { code: 'MKT 3343', name: 'Principles of Marketing', hours: 3 },
    { code: 'ACC 2361', name: 'Intro to Financial Accounting', hours: 3 },
    { code: 'ECO 2314', name: 'Principles of Microeconomics', hours: 3 },
    { code: 'FIN 3312', name: 'Business Finance', hours: 3 },
  ],
  PSY: [
    { code: 'PSY 1300', name: 'Introduction to Psychology', hours: 3 },
    { code: 'PSY 3300', name: 'Lifespan Development', hours: 3 },
    { code: 'PSY 3322', name: 'Brain and Behavior', hours: 3 },
    { code: 'SOC 1310', name: 'Introduction to Sociology', hours: 3 },
    { code: 'PSY 3341', name: 'Cognitive Processes', hours: 3 },
  ],
  BIO: [
    { code: 'BIO 1330', name: 'Functional Biology', hours: 3 },
    { code: 'BIO 1130', name: 'Functional Biology Lab', hours: 1 },
    { code: 'CHEM 1341', name: 'General Chemistry I', hours: 3 },
    { code: 'CHEM 1141', name: 'General Chemistry I Lab', hours: 1 },
    { code: 'BIO 2450', name: 'Genetics', hours: 4 },
  ],
  MKT: [
    { code: 'MKT 3350', name: 'Consumer Behavior', hours: 3 },
    { code: 'MKT 3358', name: 'Professional Selling', hours: 3 },
    { code: 'MKT 4330', name: 'Promotional Strategy', hours: 3 },
    { code: 'BLAW 2361', name: 'Legal Environment of Business', hours: 3 },
    { code: 'QMST 2333', name: 'Business Statistics', hours: 3 },
  ],
};

export const generateRandomData = () => {
  const now = new Date();
  const currentTermInfo = getAcademicTerm(now);
  const prev1Info = shiftTerm(currentTermInfo, -1);
  const prev2Info = shiftTerm(currentTermInfo, -2);

  const currentTerm = termLabel(currentTermInfo);
  const completedFirst = termLabel(prev2Info);
  const completedSecond = termLabel(prev1Info);
  const admissionTermInfo = prev2Info;
  const admissionTerm = termLabel(admissionTermInfo);

  // Admission letter date: spring before a Fall start, autumn before a Spring start.
  const admissionMonth = admissionTermInfo.season === 'Spring' ? 9 : 2;
  const admissionYear =
    admissionTermInfo.season === 'Spring' ? admissionTermInfo.year - 1 : admissionTermInfo.year;
  const admissionDate = new Date(admissionYear, admissionMonth, 15);

  const admissionStart =
    admissionTermInfo.season === 'Spring'
      ? `January ${admissionTermInfo.year}`
      : admissionTermInfo.season === 'Summer'
        ? `May ${admissionTermInfo.year}`
        : `August ${admissionTermInfo.year}`;

  const graduationDate = `May ${admissionTermInfo.year + 4}`;

  const termStartMonth =
    currentTermInfo.season === 'Fall'
      ? 7
      : currentTermInfo.season === 'Spring'
        ? 0
        : 4;

  const termStartDay =
    currentTermInfo.season === 'Fall'
      ? 20
      : currentTermInfo.season === 'Spring'
        ? 10
        : 20;

  const termStartDate = new Date(
    currentTermInfo.year,
    termStartMonth,
    termStartDay
  );

  const statementDate = new Date(termStartDate);
  statementDate.setDate(statementDate.getDate() - 10);

  const dueDate = new Date(statementDate);
  dueDate.setDate(dueDate.getDate() + 30);

  const issueDate = new Date(statementDate);
  issueDate.setDate(issueDate.getDate() + 1);

  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  const university = 'Hachimi University';

  const majors = [
    { name: 'Computer Science', college: 'College of Science and Engineering', program: 'Bachelor of Science', prefix: 'CS' },
    { name: 'Business Administration', college: 'McCoy College of Business', program: 'Bachelor of Business Admin', prefix: 'BA' },
    { name: 'Psychology', college: 'College of Liberal Arts', program: 'Bachelor of Arts', prefix: 'PSY' },
    { name: 'Biology', college: 'College of Science and Engineering', program: 'Bachelor of Science', prefix: 'BIO' },
    { name: 'Marketing', college: 'McCoy College of Business', program: 'Bachelor of Business Admin', prefix: 'MKT' },
  ];
  const selectedMajor = faker.helpers.arrayElement(majors);

  const generateCourses = (majorPrefix, term, usedCodes = new Set()) => {
    const majorPool = (majorCoursesPool[majorPrefix] || []).filter(
      (c) => !usedCodes.has(c.code)
    );
    const commonPool = commonCourses.filter((c) => !usedCodes.has(c.code));

    const numMajor = Math.min(
      faker.number.int({ min: 2, max: 3 }),
      majorPool.length
    );
    const numCommon = Math.min(5 - numMajor, commonPool.length);

    const myMajorCourses = faker.helpers.arrayElements(majorPool, numMajor);
    const myCommonCourses = faker.helpers.arrayElements(commonPool, numCommon);
    const combined = [...myMajorCourses, ...myCommonCourses];

    combined.forEach((c) => usedCodes.add(c.code));

    return combined.map((c) => {
      const gradePool = ['A', 'A', 'A', 'A', 'B', 'B'];
      const grade = faker.helpers.arrayElement(gradePool);

      let pointsPerHour = 0;
      if (grade === 'A') pointsPerHour = 4;
      else if (grade === 'B') pointsPerHour = 3;
      else if (grade === 'C') pointsPerHour = 2;
      else if (grade === 'D') pointsPerHour = 1;

      return {
        ...c,
        grade,
        qualityPoints: (c.hours * pointsPerHour).toFixed(2),
        hours: c.hours.toFixed(2),
      };
    });
  };

  const usedCourseCodes = new Set();

  const termCourses = generateCourses(
    selectedMajor.prefix,
    completedFirst,
    usedCourseCodes
  );

  const springCourses = generateCourses(
    selectedMajor.prefix,
    completedSecond,
    usedCourseCodes
  );

  const calculateTermStats = (courses) => {
    const attempted = courses.reduce((acc, c) => acc + parseFloat(c.hours), 0);
    const earned = attempted;
    const qualityPoints = courses.reduce((acc, c) => acc + parseFloat(c.qualityPoints), 0);
    const gpa = (qualityPoints / attempted).toFixed(2);
    return { attempted, earned, qualityPoints, gpa };
  };

  const fallStats = calculateTermStats(termCourses);
  const springStats = calculateTermStats(springCourses);

  // Cumulative is the sum of the two displayed terms only. No invisible prior credits.
  const cumAttempted = fallStats.attempted + springStats.attempted;
  const cumPoints = fallStats.qualityPoints + springStats.qualityPoints;
  const cumGpa = (cumPoints / cumAttempted).toFixed(2);

  const baseTuition = faker.number.int({ min: 9400, max: 9800 });
  let diffTuition = 0;
  if (selectedMajor.college.includes('Business')) diffTuition = 1100;
  else if (selectedMajor.college.includes('Science')) diffTuition = 975;
  else diffTuition = 850;

  const fees = {
    studentService: 340,
    computerService: 210,
    library: 150,
    medical: 95,
    other: 680,
    intlOps: 75,
    insurance: 1650,
  };
  const totalFees = Object.values(fees).reduce((a, b) => a + b, 0) + diffTuition;
  const totalCharges = baseTuition + totalFees;

  const cardIssueDate = new Date(admissionDate);
  cardIssueDate.setDate(cardIssueDate.getDate() + faker.number.int({ min: 7, max: 28 }));
  const cardValidDate = new Date(cardIssueDate);
  cardValidDate.setFullYear(cardValidDate.getFullYear() + 4);

  // Distinct, non-overlapping meeting blocks for the current-term schedule.
  const meetingPatterns = [
    { days: 'Mon, Wed', time: '09:00 AM - 10:15 AM' },
    { days: 'Tue, Thu', time: '10:30 AM - 11:45 AM' },
    { days: 'Mon, Wed', time: '01:00 PM - 02:15 PM' },
    { days: 'Tue, Thu', time: '02:30 PM - 03:45 PM' },
    { days: 'Fri', time: '09:00 AM - 11:50 AM' },
  ];
  const locations = [
    'Barsema Hall 210',
    'Barsema Hall 105',
    'Reavis Hall 204',
    'Barsema Hall 240',
    'Barsema Hall 300',
  ];

  const generateScheduleCourses = (majorPrefix) => {
    const pool = majorCoursesPool[majorPrefix] || [];
    const majorCount = Math.min(3, pool.length);
    const selected = [
      ...faker.helpers.arrayElements(pool, majorCount),
      ...faker.helpers.arrayElements(commonCourses, 5 - majorCount),
    ];
    const unique = [];
    selected.forEach((c) => {
      if (!unique.some((u) => u.code === c.code)) unique.push(c);
    });
    while (unique.length < 5) {
      const extra = faker.helpers.arrayElement(commonCourses);
      if (!unique.some((u) => u.code === extra.code)) unique.push(extra);
    }

    return unique.slice(0, 5).map((c, i) => ({
      code: c.code,
      name: c.name,
      hours: c.hours.toFixed(2),
      days: meetingPatterns[i].days,
      time: meetingPatterns[i].time,
      location: locations[i],
      instructor: `${faker.person.lastName()}, ${faker.person.firstName()[0]}.`,
    }));
  };

  const scheduleCourses = generateScheduleCourses(selectedMajor.prefix);
  const scheduleCredits = scheduleCourses.reduce((acc, c) => acc + parseFloat(c.hours), 0);

  return {
    universityName: university,
    universityLogo: '/university-logo.png',
    universityAddress: `${faker.number.int({ min: 100, max: 9999 })} University Blvd, ${faker.location.city()}, ${faker.location.state({ abbreviated: true })}, ${faker.location.zipCode()}`,
    studentName: `${lastName} ${firstName}`,
    studentID: `${faker.string.numeric(6)}-${faker.string.numeric(4)}`,
    passportNumber: faker.string.alphanumeric(9).toUpperCase(),
    address: `${faker.location.streetAddress()}, ${faker.location.city()}, ${faker.location.state()}`,
    term: currentTerm,
    completedTerms: {
      first: completedFirst,
      second: completedSecond,
    },
    admissionTerm,
    admissionStart,
    major: selectedMajor.name,
    program: selectedMajor.program,
    college: selectedMajor.college,
    statementDate: formatDate(statementDate),
    dueDate: formatDate(dueDate),
    issueDate: formatDate(issueDate),
    admissionDate: formatDate(admissionDate),
    graduationDate,
    officials: {
      dean: `${faker.person.lastName()}, ${faker.person.firstName()} (PhD)`,
      registrar: `${faker.person.lastName()}, ${faker.person.firstName()}`,
    },
    tuition: {
      base: baseTuition.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      differential: diffTuition.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      fees,
      total: totalCharges.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
    },
    courses: {
      current: termCourses,
      next: springCourses,
    },
    scheduleCourses,
    scheduleCredits: scheduleCredits.toFixed(2),
    stats: {
      current: fallStats,
      next: springStats,
      cumulative: {
        attempted: cumAttempted.toFixed(2),
        earned: cumAttempted.toFixed(2),
        qualityPoints: cumPoints.toFixed(2),
        gpa: cumGpa,
      },
    },
    cardSubtitle: 'INTERNATIONAL STUDENT ID CARD',
    cardIssueDate: formatDate(cardIssueDate),
    cardValidDate: formatDate(cardValidDate),
    cardNotice: 'This card is the property of the university and must be returned upon request. If found, please return to the nearest university office.',
    cardColor: faker.helpers.arrayElement(['#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#f59e0b', '#06b6d4', '#ec4899']),
    studentPhoto: null,
  };
};

export const generateTeacherData = () => {
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const title = faker.helpers.arrayElement(['Dr.', 'Prof.', 'Mr.', 'Ms.', 'Mrs.']);

  const universities = [
    { name: 'California State University', city: 'Los Angeles', state: 'CA', abbr: 'CSU' },
    { name: 'University of Texas', city: 'Austin', state: 'TX', abbr: 'UT' },
    { name: 'Florida International University', city: 'Miami', state: 'FL', abbr: 'FIU' },
    { name: 'Arizona State University', city: 'Tempe', state: 'AZ', abbr: 'ASU' },
    { name: 'George Mason University', city: 'Fairfax', state: 'VA', abbr: 'GMU' },
  ];
  const selectedUniversity = faker.helpers.arrayElement(universities);

  const departments = [
    {
      name: 'Computer Science',
      college: 'College of Engineering and Computer Science',
      subjects: ['Data Structures and Algorithms', 'Software Engineering', 'Database Management Systems', 'Computer Networks'],
      positions: ['Assistant Professor', 'Associate Professor', 'Professor', 'Lecturer'],
    },
    {
      name: 'Mathematics',
      college: 'College of Natural Sciences and Mathematics',
      subjects: ['Calculus I & II', 'Linear Algebra', 'Statistical Methods', 'Discrete Mathematics'],
      positions: ['Assistant Professor', 'Associate Professor', 'Professor'],
    },
    {
      name: 'Business Administration',
      college: 'School of Business',
      subjects: ['Principles of Management', 'Marketing Strategy', 'Corporate Finance', 'Macroeconomics'],
      positions: ['Assistant Professor', 'Associate Professor', 'Professor', 'Clinical Professor'],
    },
    {
      name: 'Psychology',
      college: 'College of Liberal Arts and Social Sciences',
      subjects: ['Introduction to Psychology', 'Research Methods', 'Cognitive Psychology', 'Abnormal Psychology'],
      positions: ['Assistant Professor', 'Associate Professor', 'Professor'],
    },
    {
      name: 'English',
      college: 'College of Liberal Arts and Social Sciences',
      subjects: ['Composition and Rhetoric', 'American Literature', 'Creative Writing', 'Literary Analysis'],
      positions: ['Assistant Professor', 'Associate Professor', 'Professor', 'Lecturer'],
    },
  ];
  const selectedDepartment = faker.helpers.arrayElement(departments);

  const hireDate = faker.date.past({ years: faker.number.int({ min: 1, max: 12 }) });
  const employeeId = `${selectedUniversity.abbr}-${faker.string.numeric(6)}`;

  const idIssueDate = new Date(hireDate);
  idIssueDate.setDate(idIssueDate.getDate() + faker.number.int({ min: 30, max: 90 }));
  const idValidDate = new Date(idIssueDate);
  idValidDate.setFullYear(idValidDate.getFullYear() + 4);

  const certificationDate = new Date(hireDate);
  certificationDate.setMonth(certificationDate.getMonth() - faker.number.int({ min: 6, max: 24 }));

  const position = faker.helpers.arrayElement(selectedDepartment.positions);
  let baseSalary;
  switch (position) {
    case 'Lecturer':
      baseSalary = faker.number.int({ min: 45000, max: 65000 });
      break;
    case 'Assistant Professor':
      baseSalary = faker.number.int({ min: 65000, max: 85000 });
      break;
    case 'Associate Professor':
      baseSalary = faker.number.int({ min: 80000, max: 110000 });
      break;
    case 'Professor':
      baseSalary = faker.number.int({ min: 100000, max: 140000 });
      break;
    case 'Clinical Professor':
      baseSalary = faker.number.int({ min: 90000, max: 120000 });
      break;
    default:
      baseSalary = faker.number.int({ min: 65000, max: 95000 });
  }

  const payPeriodStart = faker.date.recent({ days: 30 });
  const payPeriodEnd = new Date(payPeriodStart);
  payPeriodEnd.setDate(payPeriodEnd.getDate() + 14);

  const building = faker.helpers.arrayElement(['Science Building', 'Engineering Hall', 'Liberal Arts Center', 'Business Complex', 'Academic Center']);
  const officeNumber = `${faker.number.int({ min: 1, max: 5 })}${faker.string.numeric(2)}`;
  const phoneExt = faker.string.numeric(4);

  return {
    universityName: selectedUniversity.name,
    universityCity: selectedUniversity.city,
    universityState: selectedUniversity.state,
    universityAbbr: selectedUniversity.abbr,
    universityLogo: '/university-logo.png',
    universityAddress: `${faker.number.int({ min: 100, max: 9999 })} University Drive, ${selectedUniversity.city}, ${selectedUniversity.state} ${faker.location.zipCode()}`,
    teacherTitle: title,
    teacherName: `${lastName}, ${firstName}`,
    teacherFirstName: firstName,
    teacherLastName: lastName,
    teacherFullName: `${title} ${firstName} ${lastName}`,
    employeeID: employeeId,
    address: `${faker.location.streetAddress()}, ${faker.location.city()}, ${selectedUniversity.state} ${faker.location.zipCode()}`,
    office: `${building}, Room ${officeNumber}`,
    phone: `(${faker.string.numeric(3)}) ${faker.string.numeric(3)}-${faker.string.numeric(4)} ext. ${phoneExt}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${selectedUniversity.name.toLowerCase().replace(/\s+/g, '')}.edu`,
    department: selectedDepartment.name,
    college: selectedDepartment.college,
    position,
    subjects: selectedDepartment.subjects,
    hireDate: formatDate(hireDate),
    certificationDate: formatDate(certificationDate),
    payPeriodStart: formatDate(payPeriodStart),
    payPeriodEnd: formatDate(payPeriodEnd),
    idIssueDate: formatDate(idIssueDate),
    idValidDate: formatDate(idValidDate),
    idCardSubtitle: 'FACULTY IDENTIFICATION CARD',
    idColor: faker.helpers.arrayElement(['#dc2626', '#059669', '#7c3aed', '#d97706', '#0891b2']),
    baseSalary,
    salaryFormatted: baseSalary.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
    officials: {
      dean: `Dr. ${faker.person.firstName()} ${faker.person.lastName()}`,
      hr: `${faker.person.firstName()} ${faker.person.lastName()}`,
      principal: `Dr. ${faker.person.firstName()} ${faker.person.lastName()}`,
      provost: `Dr. ${faker.person.firstName()} ${faker.person.lastName()}`,
    },
    teacherPhoto: null,
  };
};
