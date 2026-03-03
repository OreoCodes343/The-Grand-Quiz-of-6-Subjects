const questions = [
  {
    category: "Math",
    questions: [
      // Easy
      {
        question: "What is 8 + 6?",
        options: ["12", "14", "16", "18"],
        correctAnswer: 1,
      },
      {
        question: "What is 7 × 5?",
        options: ["30", "35", "40", "45"],
        correctAnswer: 1,
      },
      {
        question: "What is 20 ÷ 4?",
        options: ["4", "5", "6", "8"],
        correctAnswer: 1,
      },
      {
        question: "What is the square of 9?",
        options: ["18", "27", "81", "72"],
        correctAnswer: 2,
      },
      {
        question: "What is 100 - 45?",
        options: ["45", "50", "55", "65"],
        correctAnswer: 2,
      },

      // Medium
      {
        question: "Solve: 5x = 45",
        options: ["5", "7", "8", "9"],
        correctAnswer: 3,
      },
      {
        question: "What is √144?",
        options: ["10", "11", "12", "14"],
        correctAnswer: 2,
      },
      {
        question: "What is 15% of 300?",
        options: ["30", "45", "60", "75"],
        correctAnswer: 1,
      },
      {
        question: "What is 9³?",
        options: ["729", "656", "512", "999"],
        correctAnswer: 0,
      },
      {
        question: "Slope of y = 4x - 3?",
        options: ["-3", "4", "3", "1"],
        correctAnswer: 1,
      },

      // Hard
      {
        question: "Derivative of x³?",
        options: ["3x²", "x²", "3x", "x³"],
        correctAnswer: 0,
      },
      {
        question: "Integral of x dx?",
        options: ["x²", "x²/2", "2x", "1/x"],
        correctAnswer: 1,
      },
      {
        question: "Limit of (1/x) as x → ∞?",
        options: ["1", "0", "∞", "-1"],
        correctAnswer: 1,
      },
      {
        question: "What is sin(90°)?",
        options: ["0", "1", "-1", "0.5"],
        correctAnswer: 1,
      },
      {
        question: "Matrix determinant of [[1,0],[0,1]]?",
        options: ["0", "1", "-1", "2"],
        correctAnswer: 1,
      },

      // Fun
      {
        question: "How many sides does an octagon have?",
        options: ["6", "7", "8", "9"],
        correctAnswer: 2,
      },
      {
        question: "What is 1 + 2 × 3?",
        options: ["9", "7", "6", "5"],
        correctAnswer: 1,
      },
      {
        question: "Roman numeral for 50?",
        options: ["X", "L", "C", "D"],
        correctAnswer: 1,
      },
      {
        question: "How many degrees in a triangle?",
        options: ["90", "180", "270", "360"],
        correctAnswer: 1,
      },
      {
        question: "0 factorial (0!) equals?",
        options: ["0", "1", "Undefined", "Infinity"],
        correctAnswer: 1,
      },

      // Theory
      {
        question: "What does a Fourier Transform convert?",
        options: ["Time to frequency", "Area to volume", "Graph to table", "Matrix to vector"],
        correctAnswer: 0,
      },
      {
        question: "Eigenvalues are associated with?",
        options: ["Scalars of transformation", "Vectors only", "Angles", "Limits"],
        correctAnswer: 0,
      },
      {
        question: "What is a non-Euclidean geometry?",
        options: ["Flat geometry", "Curved space geometry", "2D geometry", "3D geometry"],
        correctAnswer: 1,
      },
      {
        question: "Riemann Hypothesis relates to?",
        options: ["Prime distribution", "Triangles", "Matrices", "Probability"],
        correctAnswer: 0,
      },
      {
        question: "What does a Lebesgue integral improve?",
        options: ["Speed", "Integration over complex sets", "Graph drawing", "Algebra rules"],
        correctAnswer: 1,
      },
    ],
  },



  {
    category: "Programming",
    questions: [
      // Easy
      {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Creative Style System", "Colorful Sheet System", "Computer Styled Syntax"],
        correctAnswer: 0,
      },
      {
        question: "Which keyword defines a constant in JavaScript?",
        options: ["var", "let", "const", "constant"],
        correctAnswer: 2,
      },
      {
        question: "HTML is used to?",
        options: ["Style pages", "Structure pages", "Store data", "Compile code"],
        correctAnswer: 1,
      },
      {
        question: "Which symbol ends a statement in many languages?",
        options: [".", ";", ":", ","],
        correctAnswer: 1,
      },
      {
        question: "Binary uses which digits?",
        options: ["0 and 1", "1 and 2", "0–9", "A and B"],
        correctAnswer: 0,
      },

      // Medium
      {
        question: "What is a function?",
        options: ["Variable", "Reusable block of code", "Loop", "Array"],
        correctAnswer: 1,
      },
      {
        question: "Stack follows?",
        options: ["FIFO", "LIFO", "Random", "Sorted"],
        correctAnswer: 1,
      },
      {
        question: "What is JSON?",
        options: ["Database", "Data format", "Language", "Compiler"],
        correctAnswer: 1,
      },
      {
        question: "Which is strongly typed?",
        options: ["JavaScript", "Python", "Java", "PHP"],
        correctAnswer: 2,
      },
      {
        question: "Time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        correctAnswer: 1,
      },

      // Hard
      {
        question: "What is a race condition?",
        options: ["Fast code", "Thread conflict over shared data", "Loop bug", "Syntax error"],
        correctAnswer: 1,
      },
      {
        question: "Garbage collection manages?",
        options: ["CPU", "Memory", "Disk", "Threads"],
        correctAnswer: 1,
      },
      {
        question: "Hash tables provide average lookup of?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        correctAnswer: 2,
      },
      {
        question: "Functional programming emphasizes?",
        options: ["Mutable state", "Pure functions", "Loops", "Classes only"],
        correctAnswer: 1,
      },
      {
        question: "Deadlock occurs when?",
        options: ["Memory full", "Circular waiting", "Syntax fails", "Power loss"],
        correctAnswer: 1,
      },

      // Fun
      {
        question: "What prints text in Python?",
        options: ["echo()", "print()", "console.log()", "write()"],
        correctAnswer: 1,
      },
      {
        question: "Which animal is Linux mascot?",
        options: ["Penguin", "Tiger", "Lion", "Bear"],
        correctAnswer: 0,
      },
      {
        question: "Git is mainly for?",
        options: ["Styling", "Version control", "Compiling", "Debugging"],
        correctAnswer: 1,
      },
      {
        question: "What does IDE stand for?",
        options: ["Integrated Development Environment", "Internal Data Engine", "Input Design Element", "Indexed Dev Engine"],
        correctAnswer: 0,
      },
      {
        question: "Which language runs in browsers?",
        options: ["C++", "Java", "JavaScript", "Rust"],
        correctAnswer: 2,
      },

      // Theory
      {
        question: "What is Turing completeness?",
        options: ["Fast execution", "Simulate any Turing machine", "No loops", "Strict typing"],
        correctAnswer: 1,
      },
      {
        question: "CAP theorem concerns?",
        options: ["Compilers", "Distributed systems trade-offs", "Encryption", "Sorting"],
        correctAnswer: 1,
      },
      {
        question: "Lambda calculus forms basis of?",
        options: ["OOP", "Functional programming", "Assembly", "HTML"],
        correctAnswer: 1,
      },
      {
        question: "Event loop handles?",
        options: ["Memory", "Asynchronous operations", "Compilation", "Storage"],
        correctAnswer: 1,
      },
      {
        question: "NP-complete problems are?",
        options: ["Easy", "Undecidable", "Verifiable in polynomial time", "Linear"],
        correctAnswer: 2,
      },
    ],
  },

  {
  category: "Physics",
  questions: [
    // Easy
    {
      question: "What is the unit of force?",
      options: ["Joule", "Newton", "Watt", "Pascal"],
      correctAnswer: 1,
    },
    {
      question: "What planet do we live on?",
      options: ["Mars", "Earth", "Venus", "Jupiter"],
      correctAnswer: 1,
    },
    {
      question: "What does a thermometer measure?",
      options: ["Pressure", "Temperature", "Speed", "Force"],
      correctAnswer: 1,
    },
    {
      question: "What is the acceleration due to gravity on Earth (approx)?",
      options: ["9.8 m/s²", "8.9 m/s²", "10.8 m/s²", "7.8 m/s²"],
      correctAnswer: 0,
    },
    {
      question: "What is the unit of energy?",
      options: ["Newton", "Joule", "Watt", "Volt"],
      correctAnswer: 1,
    },

    // Medium
    {
      question: "Who formulated the three laws of motion?",
      options: ["Einstein", "Newton", "Galileo", "Tesla"],
      correctAnswer: 1,
    },
    {
      question: "What is velocity?",
      options: ["Speed only", "Speed with direction", "Distance", "Acceleration"],
      correctAnswer: 1,
    },
    {
      question: "Unit of electric current?",
      options: ["Volt", "Ampere", "Ohm", "Watt"],
      correctAnswer: 1,
    },
    {
      question: "Formula for kinetic energy?",
      options: ["mgh", "1/2 mv²", "F=ma", "V=IR"],
      correctAnswer: 1,
    },
    {
      question: "What type of wave is light?",
      options: ["Mechanical", "Longitudinal", "Electromagnetic", "Sound"],
      correctAnswer: 2,
    },

    // Hard
    {
      question: "What does F=ma represent?",
      options: ["First law", "Second law", "Third law", "Law of gravity"],
      correctAnswer: 1,
    },
    {
      question: "Ohm’s Law formula?",
      options: ["P=VI", "V=IR", "E=mc²", "F=ma"],
      correctAnswer: 1,
    },
    {
      question: "Momentum formula?",
      options: ["mv", "ma", "m/v", "v/m"],
      correctAnswer: 0,
    },
    {
      question: "Entropy is a measure of?",
      options: ["Energy", "Disorder", "Mass", "Force"],
      correctAnswer: 1,
    },
    {
      question: "Speed of light in vacuum?",
      options: ["3×10^8 m/s", "3×10^6 m/s", "3×10^5 m/s", "3×10^7 m/s"],
      correctAnswer: 0,
    },

    // Fun
    {
      question: "What color is the sky on a clear day?",
      options: ["Blue", "Green", "Red", "Purple"],
      correctAnswer: 0,
    },
    {
      question: "Magnets attract which material?",
      options: ["Wood", "Plastic", "Iron", "Glass"],
      correctAnswer: 2,
    },
    {
      question: "What is Earth’s natural satellite?",
      options: ["Sun", "Mars", "Moon", "Venus"],
      correctAnswer: 2,
    },
    {
      question: "Sound cannot travel through?",
      options: ["Air", "Water", "Steel", "Vacuum"],
      correctAnswer: 3,
    },
    {
      question: "Opposite electric charges?",
      options: ["Repel", "Attract", "Ignore", "Explode"],
      correctAnswer: 1,
    },

    // Theory / Super Complex
    {
      question: "General relativity primarily describes?",
      options: ["Electric fields", "Space-time curvature", "Heat transfer", "Magnetism"],
      correctAnswer: 1,
    },
    {
      question: "Heisenberg Uncertainty Principle limits simultaneous measurement of?",
      options: ["Mass & energy", "Position & momentum", "Speed & time", "Force & distance"],
      correctAnswer: 1,
    },
    {
      question: "Schrödinger equation governs?",
      options: ["Gravity", "Quantum state evolution", "Thermodynamics", "Relativity"],
      correctAnswer: 1,
    },
    {
      question: "Wave-particle duality suggests that light?",
      options: ["Is only a wave", "Is only a particle", "Exhibits both behaviors", "Has no mass"],
      correctAnswer: 2,
    },
    {
      question: "Dark matter is hypothesized to explain?",
      options: ["Chemical reactions", "Galaxy rotation anomalies", "Solar flares", "Ocean tides"],
      correctAnswer: 1,
    },
  ],
},

{
  category: "Chemistry",
  questions: [
    // Easy
    {
      question: "Chemical formula for water?",
      options: ["O2", "H2O", "CO2", "HO"],
      correctAnswer: 1,
    },
    {
      question: "Atomic number of Hydrogen?",
      options: ["1", "2", "8", "0"],
      correctAnswer: 0,
    },
    {
      question: "pH of a neutral solution?",
      options: ["5", "6", "7", "8"],
      correctAnswer: 2,
    },
    {
      question: "NaCl is commonly known as?",
      options: ["Sugar", "Salt", "Water", "Oxygen"],
      correctAnswer: 1,
    },
    {
      question: "Gas required for combustion?",
      options: ["Nitrogen", "Oxygen", "Helium", "Carbon dioxide"],
      correctAnswer: 1,
    },

    // Medium
    {
      question: "Who created the periodic table?",
      options: ["Curie", "Bohr", "Mendeleev", "Einstein"],
      correctAnswer: 2,
    },
    {
      question: "Atomic number represents number of?",
      options: ["Neutrons", "Electrons", "Protons", "Atoms"],
      correctAnswer: 2,
    },
    {
      question: "HCl is classified as?",
      options: ["Base", "Salt", "Acid", "Metal"],
      correctAnswer: 2,
    },
    {
      question: "Covalent bonds involve sharing of?",
      options: ["Protons", "Electrons", "Neutrons", "Ions"],
      correctAnswer: 1,
    },
    {
      question: "Electron has what charge?",
      options: ["Positive", "Negative", "Neutral", "Double"],
      correctAnswer: 1,
    },

    // Hard
    {
      question: "Avogadro’s number is approximately?",
      options: ["6.02×10^23", "3×10^8", "9.8", "1.6×10^-19"],
      correctAnswer: 0,
    },
    {
      question: "Oxidation involves?",
      options: ["Gain of electrons", "Loss of electrons", "Gain of protons", "Loss of neutrons"],
      correctAnswer: 1,
    },
    {
      question: "Catalyst functions to?",
      options: ["Slow reaction", "Increase activation energy", "Speed up reaction", "Stop reaction"],
      correctAnswer: 2,
    },
    {
      question: "pH less than 7 indicates?",
      options: ["Basic", "Neutral", "Acidic", "Salt"],
      correctAnswer: 2,
    },
    {
      question: "Strongest type of chemical bond?",
      options: ["Hydrogen", "Ionic", "Covalent", "Van der Waals"],
      correctAnswer: 1,
    },

    // Fun
    {
      question: "Diamond is made primarily of?",
      options: ["Gold", "Iron", "Carbon", "Oxygen"],
      correctAnswer: 2,
    },
    {
      question: "Helium is commonly used to fill?",
      options: ["Cars", "Balloons", "Batteries", "Engines"],
      correctAnswer: 1,
    },
    {
      question: "Rust forms on?",
      options: ["Iron", "Gold", "Silver", "Plastic"],
      correctAnswer: 0,
    },
    {
      question: "CO2 is called?",
      options: ["Carbon monoxide", "Carbon dioxide", "Ozone", "Methane"],
      correctAnswer: 1,
    },
    {
      question: "Table salt tastes?",
      options: ["Sweet", "Bitter", "Sour", "Salty"],
      correctAnswer: 3,
    },

    // Theory / Super Complex
    {
      question: "Le Chatelier’s principle predicts?",
      options: ["Mass change", "Equilibrium shift", "Temperature drop", "Bond length"],
      correctAnswer: 1,
    },
    {
      question: "Quantum numbers describe?",
      options: ["Color", "Electron states", "Mass", "Bond energy"],
      correctAnswer: 1,
    },
    {
      question: "Hybridization explains?",
      options: ["Orbital mixing", "Ionic bonding", "Nuclear decay", "pH scale"],
      correctAnswer: 0,
    },
    {
      question: "Entropy measures?",
      options: ["Energy", "Disorder", "Mass", "Heat"],
      correctAnswer: 1,
    },
    {
      question: "p-orbital shape is?",
      options: ["Spherical", "Dumbbell", "Linear", "Cube"],
      correctAnswer: 1,
    },
  ],
},


{
  category: "biology",
  questions: [
    // Easy
    {
      question: "What is the basic unit of life?",
      options: ["Atom", "Cell", "Tissue", "Organ"],
      correctAnswer: 1,
    },
    {
      question: "What molecule carries genetic information?",
      options: ["Protein", "RNA", "DNA", "Lipid"],
      correctAnswer: 2,
    },
    {
      question: "Humans breathe in which gas?",
      options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
      correctAnswer: 2,
    },
    {
      question: "Plants make food using?",
      options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
      correctAnswer: 1,
    },
    {
      question: "What organ pumps blood?",
      options: ["Liver", "Brain", "Heart", "Lung"],
      correctAnswer: 2,
    },

    // Medium
    {
      question: "What part of the cell contains DNA?",
      options: ["Mitochondria", "Nucleus", "Ribosome", "Cytoplasm"],
      correctAnswer: 1,
    },
    {
      question: "What is the powerhouse of the cell?",
      options: ["Chloroplast", "Nucleus", "Mitochondria", "Golgi apparatus"],
      correctAnswer: 2,
    },
    {
      question: "What blood cells fight infection?",
      options: ["Red blood cells", "Platelets", "White blood cells", "Plasma"],
      correctAnswer: 2,
    },
    {
      question: "What is the process of cell division called?",
      options: ["Fusion", "Mitosis", "Osmosis", "Diffusion"],
      correctAnswer: 1,
    },
    {
      question: "Which macromolecule is made of amino acids?",
      options: ["Carbohydrate", "Lipid", "Protein", "Nucleic acid"],
      correctAnswer: 2,
    },

    // Hard
    {
      question: "What is the function of ribosomes?",
      options: ["DNA replication", "Protein synthesis", "Energy production", "Cell division"],
      correctAnswer: 1,
    },
    {
      question: "What type of bond holds DNA base pairs together?",
      options: ["Ionic bonds", "Covalent bonds", "Hydrogen bonds", "Peptide bonds"],
      correctAnswer: 2,
    },
    {
      question: "During which phase does DNA replication occur?",
      options: ["G1", "S phase", "G2", "M phase"],
      correctAnswer: 1,
    },
    {
      question: "What is natural selection?",
      options: ["Random mutation", "Survival of the fittest", "Artificial breeding", "Cell reproduction"],
      correctAnswer: 1,
    },
    {
      question: "What molecule provides immediate energy for cells?",
      options: ["ATP", "DNA", "Glucose", "Oxygen"],
      correctAnswer: 0,
    },

    // Fun
    {
      question: "What is the largest organ in the human body?",
      options: ["Heart", "Liver", "Skin", "Brain"],
      correctAnswer: 2,
    },
    {
      question: "Which animal is known as the 'king of the jungle'?",
      options: ["Tiger", "Elephant", "Lion", "Leopard"],
      correctAnswer: 2,
    },
    {
      question: "How many legs does an insect have?",
      options: ["4", "6", "8", "10"],
      correctAnswer: 1,
    },
    {
      question: "Which blood type is known as the universal donor?",
      options: ["A", "B", "AB", "O negative"],
      correctAnswer: 3,
    },
    {
      question: "Which vitamin is produced when skin is exposed to sunlight?",
      options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
      correctAnswer: 3,
    },

    // Theory / Super Complex
    {
      question: "What does the Central Dogma of molecular biology describe?",
      options: ["Cell division", "DNA → RNA → Protein flow of information", "Energy production", "Evolution"],
      correctAnswer: 1,
    },
    {
      question: "Epigenetics studies?",
      options: ["Gene mutation", "Changes in gene expression without DNA sequence change", "Protein folding", "Cell death"],
      correctAnswer: 1,
    },
    {
      question: "Hardy-Weinberg equilibrium assumes?",
      options: ["Small population", "No mutation, migration, or selection", "Rapid evolution", "Natural disasters"],
      correctAnswer: 1,
    },
    {
      question: "What is CRISPR primarily used for?",
      options: ["Cell respiration", "Gene editing", "Protein digestion", "Photosynthesis"],
      correctAnswer: 1,
    },
    {
      question: "Allosteric regulation affects enzymes by?",
      options: ["Destroying them", "Binding at active site", "Binding at a different site to change activity", "Changing DNA"],
      correctAnswer: 2,
    },
  ],
},


{
  category: "history",
  questions: [
    // Easy
    {
      question: "Who was the first President of the United States?",
      options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"],
      correctAnswer: 1,
    },
    {
      question: "Which country built the Great Wall?",
      options: ["Japan", "China", "India", "Mongolia"],
      correctAnswer: 1,
    },
    {
      question: "What year did World War II end?",
      options: ["1940", "1945", "1950", "1939"],
      correctAnswer: 1,
    },
    {
      question: "The Pyramids are located in which country?",
      options: ["Egypt", "Greece", "Italy", "Mexico"],
      correctAnswer: 0,
    },
    {
      question: "Who discovered America in 1492?",
      options: ["Christopher Columbus", "Vasco da Gama", "Marco Polo", "Ferdinand Magellan"],
      correctAnswer: 0,
    },

    // Medium
    {
      question: "Who was the British Prime Minister during World War II?",
      options: ["Winston Churchill", "Neville Chamberlain", "Clement Attlee", "Tony Blair"],
      correctAnswer: 0,
    },
    {
      question: "Which revolution occurred in 1789?",
      options: ["Industrial Revolution", "French Revolution", "American Revolution", "Russian Revolution"],
      correctAnswer: 1,
    },
    {
      question: "The Renaissance started in which country?",
      options: ["France", "Italy", "England", "Spain"],
      correctAnswer: 1,
    },
    {
      question: "Who was known as the Maid of Orléans?",
      options: ["Cleopatra", "Joan of Arc", "Elizabeth I", "Catherine the Great"],
      correctAnswer: 1,
    },
    {
      question: "The Berlin Wall fell in which year?",
      options: ["1987", "1989", "1991", "1993"],
      correctAnswer: 1,
    },

    // Hard
    {
      question: "What empire did Genghis Khan found?",
      options: ["Ottoman Empire", "Mongol Empire", "Roman Empire", "Persian Empire"],
      correctAnswer: 1,
    },
    {
      question: "Which treaty ended World War I?",
      options: ["Treaty of Versailles", "Treaty of Paris", "Treaty of Ghent", "Treaty of Tordesillas"],
      correctAnswer: 0,
    },
    {
      question: "Who was the first emperor of Rome?",
      options: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
      correctAnswer: 1,
    },
    {
      question: "What was the main cause of the Russian Revolution?",
      options: ["Economic inequality and political unrest", "Religious conflict", "Foreign invasion", "Industrialization only"],
      correctAnswer: 0,
    },
    {
      question: "Who wrote 'The Prince'?",
      options: ["Plato", "Machiavelli", "Aristotle", "Thomas Hobbes"],
      correctAnswer: 1,
    },

    // Fun
    {
      question: "Who was nicknamed 'The Iron Lady'?",
      options: ["Angela Merkel", "Indira Gandhi", "Margaret Thatcher", "Golda Meir"],
      correctAnswer: 2,
    },
    {
      question: "Which civilization built Machu Picchu?",
      options: ["Maya", "Aztec", "Inca", "Olmec"],
      correctAnswer: 2,
    },
    {
      question: "Who painted the ceiling of the Sistine Chapel?",
      options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
      correctAnswer: 1,
    },
    {
      question: "Which explorer circumnavigated the globe first?",
      options: ["Ferdinand Magellan", "Christopher Columbus", "Vasco da Gama", "Marco Polo"],
      correctAnswer: 0,
    },
    {
      question: "Which ancient civilization invented cuneiform?",
      options: ["Egyptians", "Sumerians", "Greeks", "Romans"],
      correctAnswer: 1,
    },

    // Theory / Super Complex
    {
      question: "The Enlightenment primarily emphasized?",
      options: ["Religion and faith", "Reason, science, and individual rights", "Military conquest", "Economic trade only"],
      correctAnswer: 1,
    },
    {
      question: "The Congress of Vienna (1815) aimed to?",
      options: ["Redraw European borders after Napoleonic Wars", "Start World War I", "End the Cold War", "Colonize Africa"],
      correctAnswer: 0,
    },
    {
      question: "What is the significance of the Magna Carta?",
      options: ["Established democracy", "Limited monarch’s power", "Started feudalism", "Ended the Roman Empire"],
      correctAnswer: 1,
    },
    {
      question: "The term 'Cold War' refers to?",
      options: ["WWII battles", "US-Soviet ideological and political conflict", "Civil war in Europe", "Economic depression"],
      correctAnswer: 1,
    },
    {
      question: "Who was known for the Reign of Terror?",
      options: ["Napoleon Bonaparte", "Robespierre", "Louis XIV", "Henry VIII"],
      correctAnswer: 1,
    },
  ],
}

]