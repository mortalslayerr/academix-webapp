// export const QuizData = [
//     {
//         id: 1,
//         title: "Calculus Fundamentals",
//         description: "Test your knowledge of basic calculus concepts including derivatives, integrals, and limits",
//         date: "2025-06-15",
//         duration: 60, // duration in minutes
//         course_id: 1, // Math course
//         created_by: "Prof. A",
//         value: "15/20"
//     },
//     {
//         id: 2,
//         title: "Quantum Mechanics Basics",
//         description: "Assessment covering fundamental concepts of quantum mechanics and wave functions",
//         date: "2025-06-16",
//         duration: 45,
//         course_id: 2, // Physics course
//         created_by: "Prof. B",
//         value: "18/20"
//     },
//     {
//         id: 3,
//         title: "Cell Biology Assessment",
//         description: "Comprehensive test on cell structure, function, and cellular processes",
//         date: "2025-06-17",
//         duration: 50,
//         course_id: 3, // Biology course
//         created_by: "Prof. C",
//         value: "12/20"
//     },
//     {
//         id: 4,
//         title: "Organic Chemistry Principles",
//         description: "Test covering organic compounds, reactions, and molecular structures",
//         date: "2025-06-8",
//         duration: 75,
//         course_id: 3, // Chemistry course
//         created_by: "Prof. D",
//         value: "16/20",
//         status: ""
//     },
//     {
//         id: 5,
//         title: "Literature Analysis",
//         description: "Assessment on critical analysis of contemporary literature works",
//         date: "2025-06-19",
//         duration: 90,
//         course_id: 5, // English course
//         created_by: "Prof. E",
//         value: "7/20",
//         status: "",
//     },
//     {
//         id: 6,
//         title: "Data Structures",
//         description: "Test your understanding of fundamental data structures and algorithms",
//         date: "2025-06-20",
//         duration: 120,
//         course_id: 6, // Computer Science course
//         created_by: "Prof. F",
//         value: "14/20",
//         status: "",
//     },
//     {
//         id: 7,
//         title: "World War II",
//         description: "Comprehensive assessment on causes, events, and impacts of World War II",
//         date: "2025-06-21",
//         duration: 60,
//         course_id: 7, // History course
//         created_by: "Prof. F",
//         value: "8/20",
//         status: "",
//     },
//     {
//         id: 8,
//         title: "Climate Patterns",
//         description: "Test on global climate systems and weather patterns",
//         date: "2025-06-22",
//         duration: 45,
//         course_id: 8, // Geography course
//         created_by: "Prof. F",
//         value: "13/20",
//         status: "",
//     },
//     {
//         id: 9,
//         title: "Music Theory Fundamentals",
//         description: "Assessment covering basic music theory, notation, and harmony",
//         date: "2025-06-23",
//         duration: 30,
//         course_id: 9, // Music course
//         created_by: "Prof. F",
//         value: "20/20",
//         status: "",
//     },
//     {
//         id: 10,
//         title: "Art History",
//         description: "Test on major art movements and influential artists through history",
//         date: "2025-06-24",
//         duration: 60,
//         course_id: 3, // Art course
//         created_by: "Prof. F",
//         value: "11/20",
//         status: "",
//     },
//     {
//         id: 11,
//         title: "Art History",
//         description: "Test on major art movements and influential artists through history",
//         date: "2025-06-24",
//         duration: 60,
//         course_id: 10, // Art course
//         created_by: "Prof. F",
//         value: "11/20",
//         status: "",
//     }
// ];

export const QuizData = [
    {
        id: 1,
        title: "Calculus Fundamentals",
        description: "Test your knowledge of basic calculus concepts including derivatives, integrals, and limits",
        date: "2025-06-13",
        duration: 60,
        course_id: 1,
        created_by: "Prof. A",
        value: "15/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What is the derivative of x²?",
                options: ["x", "2x", "2x²", "x½"],
                correct_answer: "2x"
            },
            {
                id: 2,
                question: "Which of these is the integral of 2x?",
                options: ["x²", "x²+C", "2x²", "x"],
                correct_answer: "x²+C"
            },
            {
                id: 3,
                question: "What is the limit of sin(x)/x as x approaches 0?",
                options: ["0", "1", "∞", "undefined"],
                correct_answer: "1"
            },
            {
                id: 4,
                question: "What is the derivative of e^x?",
                options: ["e^x", "xe^x", "e^(x-1)", "1"],
                correct_answer: "e^x"
            },
            {
                id: 5,
                question: "What is the second derivative of x³?",
                options: ["3x²", "6x", "3x", "6"],
                correct_answer: "6x"
            }
        ]
    },
    {
        id: 2,
        title: "Quantum Mechanics Basics",
        description: "Assessment covering fundamental concepts of quantum mechanics and wave functions",
        date: "2025-06-16",
        duration: 45,
        course_id: 2,
        created_by: "Prof. B",
        value: "18/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What is the Heisenberg Uncertainty Principle about?",
                options: [
                    "Energy conservation",
                    "Position and momentum measurement",
                    "Wave-particle duality",
                    "Quantum entanglement"
                ],
                correct_answer: "Position and momentum measurement"
            },
            {
                id: 2,
                question: "What is the Schrödinger equation used for?",
                options: [
                    "Describing wave functions",
                    "Calculating particle mass",
                    "Measuring quantum spin",
                    "Determining atomic weight"
                ],
                correct_answer: "Describing wave functions"
            },
            {
                id: 3,
                question: "What is quantum superposition?",
                options: [
                    "Particle collision",
                    "Wave interference",
                    "Multiple quantum states simultaneously",
                    "Energy level transition"
                ],
                correct_answer: "Multiple quantum states simultaneously"
            },
            {
                id: 4,
                question: "What is a quantum bit (qubit)?",
                options: [
                    "Classical binary bit",
                    "Quantum superposition of 0 and 1",
                    "Digital memory unit",
                    "Quantum energy level"
                ],
                correct_answer: "Quantum superposition of 0 and 1"
            },
            {
                id: 5,
                question: "What is quantum entanglement?",
                options: [
                    "Particle decay",
                    "Wave function collapse",
                    "Correlated quantum states",
                    "Atomic bonding"
                ],
                correct_answer: "Correlated quantum states"
            }
        ]
    },
    {
        id: 3,
        title: "Cell Biology Assessment",
        description: "Comprehensive test on cell structure, function, and cellular processes",
        date: "2025-06-13",
        duration: 50,
        course_id: 3,
        created_by: "Prof. C",
        value: "12/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What is the powerhouse of the cell?",
                options: ["Nucleus", "Mitochondria", "Golgi apparatus", "Endoplasmic reticulum"],
                correct_answer: "Mitochondria"
            },
            {
                id: 2,
                question: "Which organelle is responsible for protein synthesis?",
                options: ["Ribosome", "Lysosome", "Vacuole", "Peroxisome"],
                correct_answer: "Ribosome"
            },
            {
                id: 3,
                question: "What is the function of the cell membrane?",
                options: [
                    "Energy production",
                    "Waste storage",
                    "Selective permeability",
                    "Protein degradation"
                ],
                correct_answer: "Selective permeability"
            },
            {
                id: 4,
                question: "Which process produces ATP in cells?",
                options: [
                    "Photosynthesis",
                    "Cellular respiration",
                    "Osmosis",
                    "Diffusion"
                ],
                correct_answer: "Cellular respiration"
            },
            {
                id: 5,
                question: "What is the primary function of lysosomes?",
                options: [
                    "Protein synthesis",
                    "Energy production",
                    "Cellular digestion",
                    "Water storage"
                ],
                correct_answer: "Cellular digestion"
            }
        ]
    },
    {
        id: 4,
        title: "Organic Chemistry Principles",
        description: "Test covering organic compounds, reactions, and molecular structures",
        date: "2025-06-8",
        duration: 75,
        course_id: 3,
        created_by: "Prof. D",
        value: "16/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What is the IUPAC name for CH3-CH2-CH3?",
                options: ["Methane", "Ethane", "Propane", "Butane"],
                correct_answer: "Propane"
            },
            {
                id: 2,
                question: "Which type of reaction is addition of H2O to an alkene?",
                options: ["Elimination", "Hydration", "Oxidation", "Reduction"],
                correct_answer: "Hydration"
            },
            {
                id: 3,
                question: "What is the hybridization of carbon in ethene?",
                options: ["sp", "sp²", "sp³", "sp³d"],
                correct_answer: "sp²"
            },
            {
                id: 4,
                question: "Which functional group characterizes an alcohol?",
                options: ["-COOH", "-OH", "-CO", "-CHO"],
                correct_answer: "-OH"
            },
            {
                id: 5,
                question: "What type of isomerism is exhibited by but-2-ene?",
                options: [
                    "Chain isomerism",
                    "Geometric isomerism",
                    "Functional isomerism",
                    "Position isomerism"
                ],
                correct_answer: "Geometric isomerism"
            }
        ]
    },
    {
        id: 5,
        title: "Literature Analysis",
        description: "Assessment on critical analysis of contemporary literature works",
        date: "2025-06-19",
        duration: 90,
        course_id: 5,
        created_by: "Prof. E",
        value: "7/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What is a common characteristic of modernist literature?",
                options: [
                    "Linear narrative",
                    "Stream of consciousness",
                    "Traditional plot structure",
                    "Romantic themes"
                ],
                correct_answer: "Stream of consciousness"
            },
            {
                id: 2,
                question: "Which literary device involves indirect references to other texts?",
                options: [
                    "Metaphor",
                    "Simile",
                    "Intertextuality",
                    "Personification"
                ],
                correct_answer: "Intertextuality"
            },
            {
                id: 3,
                question: "What is an unreliable narrator?",
                options: [
                    "A narrator who tells the truth",
                    "A narrator whose credibility is compromised",
                    "A third-person narrator",
                    "An omniscient narrator"
                ],
                correct_answer: "A narrator whose credibility is compromised"
            },
            {
                id: 4,
                question: "What is the purpose of literary criticism?",
                options: [
                    "To summarize plots",
                    "To analyze and interpret literature",
                    "To write new stories",
                    "To sell books"
                ],
                correct_answer: "To analyze and interpret literature"
            },
            {
                id: 5,
                question: "What is magical realism?",
                options: [
                    "Pure fantasy writing",
                    "Science fiction",
                    "Realistic fiction with magical elements",
                    "Children's literature"
                ],
                correct_answer: "Realistic fiction with magical elements"
            }
        ]
    },
    {
        id: 6,
        title: "Data Structures",
        description: "Test your understanding of fundamental data structures and algorithms",
        date: "2025-06-20",
        duration: 120,
        course_id: 6,
        created_by: "Prof. F",
        value: "14/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What is the time complexity of binary search?",
                options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
                correct_answer: "O(log n)"
            },
            {
                id: 2,
                question: "Which data structure uses LIFO principle?",
                options: ["Queue", "Stack", "Linked List", "Array"],
                correct_answer: "Stack"
            },
            {
                id: 3,
                question: "What is the worst-case time complexity of quicksort?",
                options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
                correct_answer: "O(n²)"
            },
            {
                id: 4,
                question: "What type of tree is a binary heap?",
                options: [
                    "Complete binary tree",
                    "Full binary tree",
                    "Perfect binary tree",
                    "Balanced binary tree"
                ],
                correct_answer: "Complete binary tree"
            },
            {
                id: 5,
                question: "Which operation is not O(1) in a linked list?",
                options: [
                    "Insertion at beginning",
                    "Deletion at beginning",
                    "Access by index",
                    "Getting the first element"
                ],
                correct_answer: "Access by index"
            }
        ]
    },
    {
        id: 7,
        title: "World War II",
        description: "Comprehensive assessment on causes, events, and impacts of World War II",
        date: "2025-06-21",
        duration: 60,
        course_id: 7,
        created_by: "Prof. F",
        value: "8/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "When did World War II begin?",
                options: ["1937", "1939", "1941", "1942"],
                correct_answer: "1939"
            },
            {
                id: 2,
                question: "What was Operation Barbarossa?",
                options: [
                    "Invasion of Poland",
                    "Invasion of France",
                    "Invasion of Soviet Union",
                    "Invasion of Britain"
                ],
                correct_answer: "Invasion of Soviet Union"
            },
            {
                id: 3,
                question: "What was the turning point of the Pacific War?",
                options: [
                    "Battle of Midway",
                    "Pearl Harbor",
                    "Battle of Iwo Jima",
                    "Battle of Okinawa"
                ],
                correct_answer: "Battle of Midway"
            },
            {
                id: 4,
                question: "When was D-Day?",
                options: [
                    "June 6, 1944",
                    "May 8, 1945",
                    "August 6, 1945",
                    "September 1, 1939"
                ],
                correct_answer: "June 6, 1944"
            },
            {
                id: 5,
                question: "What was the Holocaust?",
                options: [
                    "Military operation",
                    "Peace treaty",
                    "Genocide of European Jews",
                    "Economic policy"
                ],
                correct_answer: "Genocide of European Jews"
            }
        ]
    },
    {
        id: 8,
        title: "Climate Patterns",
        description: "Test on global climate systems and weather patterns",
        date: "2025-06-22",
        duration: 45,
        course_id: 8,
        created_by: "Prof. F",
        value: "13/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What causes the seasons?",
                options: [
                    "Earth's distance from the sun",
                    "Earth's axial tilt",
                    "Solar flares",
                    "Ocean currents"
                ],
                correct_answer: "Earth's axial tilt"
            },
            {
                id: 2,
                question: "What is the Coriolis effect?",
                options: [
                    "Ocean current",
                    "Wind pattern deflection",
                    "Temperature change",
                    "Rainfall pattern"
                ],
                correct_answer: "Wind pattern deflection"
            },
            {
                id: 3,
                question: "What creates the trade winds?",
                options: [
                    "Mountain ranges",
                    "Ocean currents",
                    "Pressure differences",
                    "Solar radiation"
                ],
                correct_answer: "Pressure differences"
            },
            {
                id: 4,
                question: "What is El Niño?",
                options: [
                    "Storm system",
                    "Ocean-atmosphere pattern",
                    "Mountain wind",
                    "Desert climate"
                ],
                correct_answer: "Ocean-atmosphere pattern"
            },
            {
                id: 5,
                question: "What causes monsoons?",
                options: [
                    "Seasonal wind shifts",
                    "Volcanic activity",
                    "Urban development",
                    "Forest fires"
                ],
                correct_answer: "Seasonal wind shifts"
            }
        ]
    },
    {
        id: 9,
        title: "Music Theory Fundamentals",
        description: "Assessment covering basic music theory, notation, and harmony",
        date: "2025-06-23",
        duration: 30,
        course_id: 9,
        created_by: "Prof. F",
        value: "20/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What is the interval between C and G?",
                options: ["Major third", "Perfect fourth", "Perfect fifth", "Major sixth"],
                correct_answer: "Perfect fifth"
            },
            {
                id: 2,
                question: "What is a triad?",
                options: [
                    "A single note",
                    "Two notes played together",
                    "Three notes played together",
                    "Four notes played together"
                ],
                correct_answer: "Three notes played together"
            },
            {
                id: 3,
                question: "What does 'allegro' mean?",
                options: ["Slow", "Fast", "Moderate", "Very slow"],
                correct_answer: "Fast"
            },
            {
                id: 4,
                question: "How many lines are in a standard musical staff?",
                options: ["4", "5", "6", "7"],
                correct_answer: "5"
            },
            {
                id: 5,
                question: "What is the relative minor key of C major?",
                options: ["A minor", "D minor", "E minor", "B minor"],
                correct_answer: "A minor"
            }
        ]
    },
    {
        id: 10,
        title: "Art History",
        description: "Test on major art movements and influential artists through history",
        date: "2025-06-24",
        duration: 60,
        course_id: 3,
        created_by: "Prof. F",
        value: "11/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "Which movement did Vincent van Gogh belong to?",
                options: ["Impressionism", "Post-Impressionism", "Cubism", "Surrealism"],
                correct_answer: "Post-Impressionism"
            },
            {
                id: 2,
                question: "Who painted the Mona Lisa?",
                options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
                correct_answer: "Leonardo da Vinci"
            },
            {
                id: 3,
                question: "What art movement did Pablo Picasso help develop?",
                options: ["Impressionism", "Romanticism", "Cubism", "Abstract Expressionism"],
                correct_answer: "Cubism"
            },
            {
                id: 4,
                question: "Which period is known for its elaborate decoration and grandeur?",
                options: ["Baroque", "Minimalism", "Modern", "Contemporary"],
                correct_answer: "Baroque"
            },
            {
                id: 5,
                question: "Who painted 'The Starry Night'?",
                options: [
                    "Claude Monet",
                    "Vincent van Gogh",
                    "Salvador Dalí",
                    "Edgar Degas"
                ],
                correct_answer: "Vincent van Gogh"
            }
        ]
    },
    {
        id: 11,
        title: "Biology Assessment",
        description: "Test on major art movements and influential artists through history",
        date: "2025-06-24",
        duration: 60,
        course_id: 10,
        created_by: "Prof. F",
        value: "11/20",
        status:"",
        questions: [
            {
                id: 1,
                question: "What characterized the Renaissance period?",
                options: [
                    "Abstract forms",
                    "Religious themes and humanism",
                    "Minimalist design",
                    "Photography"
                ],
                correct_answer: "Religious themes and humanism"
            },
            {
                id: 2,
                question: "Who is known for painting 'The Persistence of Memory'?",
                options: [
                    "Pablo Picasso",
                    "Salvador Dalí",
                    "Frida Kahlo",
                    "Andy Warhol"
                ],
                correct_answer: "Salvador Dalí"
            },
            {
                id: 3,
                question: "Which movement emphasized everyday life scenes?",
                options: [
                    "Realism",
                    "Abstract Expressionism",
                    "Pop Art",
                    "Minimalism"
                ],
                correct_answer: "Realism"
            },
            {
                id: 4,
                question: "What medium did Andy Warhol primarily use?",
                options: [
                    "Oil painting",
                    "Watercolor",
                    "Silkscreen printing",
                    "Sculpture"
                ],
                correct_answer: "Silkscreen printing"
            },
            {
                id: 5,
                question: "Which art movement emerged in the 1960s?",
                options: [
                    "Impressionism",
                    "Pop Art",
                    "Renaissance",
                    "Baroque"
                ],
                correct_answer: "Pop Art"
            }
        ]
    }
];