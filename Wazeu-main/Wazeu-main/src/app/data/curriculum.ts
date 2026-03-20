export interface Subject {
  id: string;
  name: string;
  department: string;
  credits?: number;
}

export const curriculumSubjects: Subject[] = [
  // Digital Forensics Department
  { id: "df1", name: "Computational Astrophysics", department: "Digital Forensics" },
  { id: "df2", name: "Instrumentation", department: "Digital Forensics" },
  { id: "df3", name: "Cyber Forensics", department: "Digital Forensics" },
  { id: "df4", name: "Network Forensics", department: "Digital Forensics" },
  { id: "df5", name: "Mobile Device Forensics", department: "Digital Forensics" },
  { id: "df6", name: "Data Recovery", department: "Digital Forensics" },
  { id: "df7", name: "Malware Analysis", department: "Digital Forensics" },
  { id: "df8", name: "Digital Evidence", department: "Digital Forensics" },
  { id: "df9", name: "Forensic Computing", department: "Digital Forensics" },
  { id: "df10", name: "Cryptography", department: "Digital Forensics" },
  { id: "df11", name: "Incident Response", department: "Digital Forensics" },
  { id: "df12", name: "Legal Forensics", department: "Digital Forensics" },

  // Public Safety Studies Department
  { id: "ps1", name: "Emergency Management", department: "Public Safety Studies" },
  { id: "ps2", name: "Homeland Security", department: "Public Safety Studies" },
  { id: "ps3", name: "Fire Science", department: "Public Safety Studies" },
  { id: "ps4", name: "Disaster Response", department: "Public Safety Studies" },
  { id: "ps5", name: "Risk Assessment", department: "Public Safety Studies" },
  { id: "ps6", name: "Public Safety Policy", department: "Public Safety Studies" },
  { id: "ps7", name: "Crisis Communication", department: "Public Safety Studies" },
  { id: "ps8", name: "Law Enforcement Studies", department: "Public Safety Studies" },
  { id: "ps9", name: "Community Safety", department: "Public Safety Studies" },
  { id: "ps10", name: "Resilience Planning", department: "Public Safety Studies" },

  // Intelligence Studies Department
  { id: "is1", name: "Intelligence Analysis", department: "Intelligence Studies" },
  { id: "is2", name: "Counterintelligence", department: "Intelligence Studies" },
  { id: "is3", name: "Signals Intelligence", department: "Intelligence Studies" },
  { id: "is4", name: "Human Intelligence", department: "Intelligence Studies" },
  { id: "is5", name: "Intelligence Operations", department: "Intelligence Studies" },
  { id: "is6", name: "Cyber Intelligence", department: "Intelligence Studies" },
  { id: "is7", name: "Strategic Intelligence", department: "Intelligence Studies" },
  { id: "is8", name: "Intelligence Ethics", department: "Intelligence Studies" },
  { id: "is9", name: "Open-Source Intelligence", department: "Intelligence Studies" },
  { id: "is10", name: "Terrorism Studies", department: "Intelligence Studies" },

  // Psychology Department
  { id: "psy1", name: "Clinical Psychology", department: "Psychology" },
  { id: "psy2", name: "Cognitive Psychology", department: "Psychology" },
  { id: "psy3", name: "Developmental Psychology", department: "Psychology" },
  { id: "psy4", name: "Social Psychology", department: "Psychology" },
  { id: "psy5", name: "Neuropsychology", department: "Psychology" },
  { id: "psy6", name: "Industrial Psychology", department: "Psychology" },
  { id: "psy7", name: "Counseling Psychology", department: "Psychology" },
  { id: "psy8", name: "Forensic Psychology", department: "Psychology" },
  { id: "psy9", name: "Educational Psychology", department: "Psychology" },
  { id: "psy10", name: "Health Psychology", department: "Psychology" },

  // Tourism Department
  { id: "tour1", name: "Tourism Management", department: "Tourism" },
  { id: "tour2", name: "Hospitality Tourism", department: "Tourism" },
  { id: "tour3", name: "Ecotourism", department: "Tourism" },
  { id: "tour4", name: "Cultural Tourism", department: "Tourism" },
  { id: "tour5", name: "Sustainable Tourism", department: "Tourism" },
  { id: "tour6", name: "Tourism Marketing", department: "Tourism" },
  { id: "tour7", name: "Event Tourism", department: "Tourism" },
  { id: "tour8", name: "Adventure Tourism", department: "Tourism" },
  { id: "tour9", name: "Tourism Policy", department: "Tourism" },
  { id: "tour10", name: "Destination Management", department: "Tourism" },

  // Artificial Intelligence Department
  { id: "ai1", name: "Machine Learning", department: "Artificial Intelligence" },
  { id: "ai2", name: "Natural Language Processing", department: "Artificial Intelligence" },
  { id: "ai3", name: "Computer Vision", department: "Artificial Intelligence" },
  { id: "ai4", name: "Robotics", department: "Artificial Intelligence" },
  { id: "ai5", name: "AI Ethics", department: "Artificial Intelligence" },
  { id: "ai6", name: "Reinforcement Learning", department: "Artificial Intelligence" },
  { id: "ai7", name: "Knowledge Representation", department: "Artificial Intelligence" },
  { id: "ai8", name: "AI Systems", department: "Artificial Intelligence" },
  { id: "ai9", name: "Generative AI", department: "Artificial Intelligence" },
  { id: "ai10", name: "AI Hardware", department: "Artificial Intelligence" },

  // Nursing Department
  { id: "nurs1", name: "Medical-Surgical Nursing", department: "Nursing" },
  { id: "nurs2", name: "Pediatric Nursing", department: "Nursing" },
  { id: "nurs3", name: "Psychiatric Nursing", department: "Nursing" },
  { id: "nurs4", name: "Community Health Nursing", department: "Nursing" },
  { id: "nurs5", name: "Critical Care Nursing", department: "Nursing" },
  { id: "nurs6", name: "Nursing Education", department: "Nursing" },
  { id: "nurs7", name: "Nursing Administration", department: "Nursing" },
  { id: "nurs8", name: "Midwifery", department: "Nursing" },
  { id: "nurs9", name: "Gerontological Nursing", department: "Nursing" },
  { id: "nurs10", name: "Nursing Research", department: "Nursing" },

  // Business Administration Department
  { id: "ba1", name: "Strategic Management", department: "Business Administration" },
  { id: "ba2", name: "Organizational Behavior", department: "Business Administration" },
  { id: "ba3", name: "Human Resource Management", department: "Business Administration" },
  { id: "ba4", name: "Operations Management", department: "Business Administration" },
  { id: "ba5", name: "Business Ethics", department: "Business Administration" },
  { id: "ba6", name: "Entrepreneurship", department: "Business Administration" },
  { id: "ba7", name: "International Business", department: "Business Administration" },
  { id: "ba8", name: "Business Analytics", department: "Business Administration" },
  { id: "ba9", name: "Leadership Studies", department: "Business Administration" },
  { id: "ba10", name: "Supply Chain Management", department: "Business Administration" },
];

// Group subjects by department for easy display
export const subjectsByDepartment = curriculumSubjects.reduce((acc, subject) => {
  if (!acc[subject.department]) {
    acc[subject.department] = [];
  }
  acc[subject.department].push(subject);
  return acc;
}, {} as Record<string, Subject[]>);
