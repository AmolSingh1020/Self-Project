(() => {
  "use strict";

  const STORAGE_KEY = "bytequest-progress-v1";
  const challenges = {
    loop: {
      title: "Loop the Loop",
      prompt: "A robot needs to collect exactly 3 gems. Which loop makes that happen?",
      hint: "Tiny hint: a loop that starts at 0 and stops before 3 runs three times.",
      xp: 50,
      answers: [
        "for (let i = 0; i < 3; i++)",
        "for (let i = 0; i <= 3; i++)",
        "for (let i = 3; i > 3; i++)"
      ],
      correct: 0,
      success: "Beep boop! Three gems collected. You earned 50 XP."
    },
    tags: {
      title: "Tag Detective",
      prompt: "You need the main heading of a webpage. Which HTML tag should you use?",
      hint: "Tiny hint: it is the top-level heading tag.",
      xp: 40,
      answers: ["<h1>Welcome!</h1>", "<p>Welcome!</p>", "<head>Welcome!</head>"],
      correct: 0,
      success: "Case closed! You found the heading tag. You earned 40 XP."
    },
    pixel: {
      title: "Pixel Painter",
      prompt: "Which CSS declaration changes the colour of text?",
      hint: "Tiny hint: think of the property that literally describes the text's colour.",
      xp: 40,
      answers: ["color: tomato;", "font-size: 20px;", "font-family: Arial;"],
      correct: 0,
      success: "Colour mastered! Your CSS eye is getting sharper. You earned 40 XP."
    }
  };

  const worlds = {
    html: {
      emoji: "🌿",
      title: "HTML Hills",
      description: "Build the skeleton of the web. Learn how headings, paragraphs, links, images and semantic elements fit together.",
      topics: ["Elements & tags", "Headings & paragraphs", "Links & images", "Page structure"]
    },
    javascript: {
      emoji: "⚡",
      title: "JavaScript Jungle",
      description: "Bring pages to life. Start with variables and conditions, then explore loops, functions and interactive logic.",
      topics: ["Variables", "Conditions", "Loops", "Functions"]
    },
    python: {
      emoji: "🐍",
      title: "Python Peaks",
      description: "Climb into programming with readable, beginner-friendly syntax. Build confidence with data, decisions and problem-solving.",
      topics: ["Print & variables", "Data types", "If / else", "Loops"]
    }
  };


  const pythonLevels = {
    1: {
      title: "First Steps", kind: "Concept", unlocked: true, xp: "+40 XP",
      description: "Meet Python, send messages to the screen, and run your very first program.",
      topics: ["What Python is", "print() and text", "Your first program"],
      briefing: "Your first mission is to make Python speak. You will meet print(), display text, and understand how a simple Python file runs.",
      challengeTitle: "Send a welcome message",
      challengePrompt: "Write a program that displays this exact message. Use print() to show it in the terminal.",
      expectedOutput: "Hello, ByteQuest!",
      tests: [{ name: "Welcome message", stdin: "", expectedOutput: "Hello, ByteQuest!" }]
    },
    2: {
      title: "Variable Village", kind: "Concept", unlocked: false, xp: "+50 XP",
      description: "Give information a name and learn how programs remember values.",
      topics: ["Creating variables", "Naming values", "Updating stored information"],
      briefing: "Learn how to store and update information using variables.",
      challengeTitle: "Welcome the hero",
      challengePrompt: "Create a variable named hero and store the text BYTE in it. Then use that variable to display the welcome message shown below.",
      expectedOutput: "Welcome, BYTE!",
      tests: [{ name: "Hero welcome", stdin: "", expectedOutput: "Welcome, BYTE!" }]
    },
    3: {
      title: "Data Type Grove", kind: "Concept", unlocked: false, xp: "+50 XP",
      description: "Explore the different kinds of values your programs can work with.",
      topics: ["Strings", "Integers and floats", "Booleans", "Type conversion"],
      briefing: "Discover how text, whole numbers, decimal numbers and true/false values behave.",
      challengeTitle: "Turn text into a number",
      challengePrompt: "Read a whole number from input. Convert it from text into an integer, add 8, and print the result.",
      expectedOutput: "20",
      tests: [
        { name: "Positive number", stdin: "12", expectedOutput: "20" },
        { name: "Zero", stdin: "0", expectedOutput: "8" },
        { name: "Another value", stdin: "25", expectedOutput: "33" }
      ]
    },
    4: {
      title: "Operator Outpost", kind: "Challenge", unlocked: false, xp: "+60 XP",
      description: "Use operators to calculate, compare and combine values.",
      topics: ["Arithmetic operators", "Comparison operators", "Logical operators"],
      briefing: "Put your values to work with calculations and comparisons.",
      challengeTitle: "Calculate the crystal cost",
      challengePrompt: "The program will receive two input lines: the price of one crystal, followed by the quantity. Read both values, multiply them, and print the total cost.",
      expectedOutput: "28",
      tests: [
        { name: "Four crystals", stdin: "7\n4", expectedOutput: "28" },
        { name: "Five crystals", stdin: "3\n5", expectedOutput: "15" },
        { name: "Two crystals", stdin: "12\n2", expectedOutput: "24" }
      ]
    },
    5: {
      title: "Condition Caverns", kind: "Concept", unlocked: false, xp: "+60 XP",
      description: "Teach your program how to make decisions when the path splits.",
      topics: ["if statements", "else and elif", "Combining conditions"],
      briefing: "Guide your program through branching paths by checking conditions and choosing what happens next.",
      challengeTitle: "Open the mountain gate",
      challengePrompt: "Read the key number from input. If it equals 42, print Door unlocked. For any other number, print Try again.",
      expectedOutput: "Door unlocked",
      tests: [
        { name: "Correct key", stdin: "42", expectedOutput: "Door unlocked" },
        { name: "Wrong key", stdin: "7", expectedOutput: "Try again" },
        { name: "Zero key", stdin: "0", expectedOutput: "Try again" }
      ]
    },
    6: {
      title: "Looping River", kind: "Mini-game", unlocked: false, xp: "+70 XP",
      description: "Repeat actions without writing the same instruction over and over.",
      topics: ["for loops", "while loops", "Loop ranges", "Avoiding endless loops"],
      briefing: "Help BYTE cross the river by repeating actions with for loops.",
      challengeTitle: "Count the stepping stones",
      challengePrompt: "Read a whole number n. Use a loop to print every number from 1 up to n, with one number on each line.",
      expectedOutput: "1\n2\n3",
      tests: [
        { name: "Three stones", stdin: "3", expectedOutput: "1\n2\n3" },
        { name: "Five stones", stdin: "5", expectedOutput: "1\n2\n3\n4\n5" },
        { name: "One stone", stdin: "1", expectedOutput: "1" }
      ]
    },
    7: {
      title: "Function Fortress", kind: "Concept", unlocked: false, xp: "+80 XP",
      description: "Build reusable blocks of code and bring your skills together.",
      topics: ["Defining functions", "Parameters", "Return values", "Reusing code"],
      briefing: "Create your own tools with functions, pass in information, and return useful results.",
      challengeTitle: "Build a doubling spell",
      challengePrompt: "Read an integer from input. Define a function named double that accepts a number and returns that number multiplied by 2. Call your function and print the returned value.",
      expectedOutput: "12",
      tests: [
        { name: "Double six", stdin: "6", expectedOutput: "12" },
        { name: "Double negative three", stdin: "-3", expectedOutput: "-6" },
        { name: "Double zero", stdin: "0", expectedOutput: "0" },
        { name: "Double eleven", stdin: "11", expectedOutput: "22" }
      ]
    },
    8: {
      title: "The Guardian's Gate", kind: "Chapter Boss", unlocked: false, xp: "BOSS REWARD",
      description: "Face the guardian with a coding challenge that combines the skills from this chapter.",
      topics: ["Variables and data types", "Conditions and operators", "Loops and functions"],
      briefing: "The guardian's challenge combines the concepts from the whole chapter.",
      challengeTitle: "Guardian challenge: sum the even crystals",
      challengePrompt: "The input contains a line of whole numbers separated by spaces. Use a loop and an if statement to add only the even numbers, then print the total. Do not hard-code the sample numbers.",
      expectedOutput: "12",
      tests: [
        { name: "Mixed crystals", stdin: "4 7 2 9 6", expectedOutput: "12" },
        { name: "Only odd crystals", stdin: "1 3 5 7", expectedOutput: "0" },
        { name: "All even crystals", stdin: "2 8 10", expectedOutput: "20" }
      ]
    }
  };
  const makeTest = (name, stdin, expectedOutput) => ({ name, stdin, expectedOutput });
  const makeRule = (type, name, message, count) => ({ type, name, message, ...(count ? { count } : {}) });
  const practiceTask = (title, prompt, expectedOutput, tests, requirements, mastery = false) => ({
    title, prompt, expectedOutput, tests, requirements, mastery
  });

  // AST rules prevent learners from passing by printing a memorized answer.
  pythonLevels[1].requirements = [makeRule("call_function", "print", "Use print() to display the requested message.")];
  pythonLevels[2].requirements = [
    makeRule("assign_name", "hero", "Create a variable named hero."),
    makeRule("load_name", "hero", "Use the hero variable in your output.")
  ];
  pythonLevels[3].requirements = [
    makeRule("call_function", "input", "Read the supplied value using input()."),
    makeRule("call_function", "int", "Convert the text input to an integer using int().")
  ];
  pythonLevels[4].requirements = [
    makeRule("call_function", "input", "Read both values using input().", 2),
    makeRule("operator", "Mult", "Use multiplication (*) to calculate the total.")
  ];
  pythonLevels[5].requirements = [
    makeRule("node_type", "If", "Use an if statement to make the decision."),
    makeRule("call_function", "input", "Read the key value using input().")
  ];
  pythonLevels[6].requirements = [
    makeRule("node_type", "For", "Use a for loop to repeat the counting step."),
    makeRule("call_function", "input", "Read n using input().")
  ];
  pythonLevels[7].requirements = [
    makeRule("function_named", "double", "Define a function named double."),
    makeRule("node_type", "Return", "Return the doubled value from the function."),
    makeRule("call_function", "double", "Call your double() function.")
  ];
  pythonLevels[8].requirements = [
    makeRule("node_type", "For", "Use a loop to visit the crystals."),
    makeRule("node_type", "If", "Use an if statement to select even crystals."),
    makeRule("operator", "Mod", "Use the remainder operator (%) to identify even numbers.")
  ];

  const practiceStepSets = {
    1: [
      practiceTask("A friendly hello","Display the exact greeting using print().","Hello, BYTE!",[makeTest("Greeting","","Hello, BYTE!")],[makeRule("call_function","print","Use print() to display the greeting.")]),
      practiceTask("Two-line trail sign","Print Welcome on the first line and Python Peaks on the second.","Welcome\nPython Peaks",[makeTest("Trail sign","","Welcome\nPython Peaks")],[makeRule("call_function","print","Use print() for both lines.",2)]),
      practiceTask("Ready, set, code","Print READY, SET, and CODE on three separate lines.","READY\nSET\nCODE",[makeTest("Three lines","","READY\nSET\nCODE")],[makeRule("call_function","print","Use print() for the three lines.",3)]),
      practiceTask("Crystal label","Print the label exactly as shown. You can pass text and a number to print().","Crystals: 5",[makeTest("Crystal count","","Crystals: 5")],[makeRule("call_function","print","Use print() to display the label.")]),
      practiceTask("A tiny pattern","Print one star, then two stars, then three stars, each on a new line.","*\n**\n***",[makeTest("Star pattern","","*\n**\n***")],[makeRule("call_function","print","Use print() for each pattern row.",3)]),
      practiceTask("Explorer pledge","Print I learn and I build on separate lines.","I learn\nI build",[makeTest("Pledge","","I learn\nI build")],[makeRule("call_function","print","Use print() for both lines.",2)]),
      practiceTask("Number display","Print 1, 2, and 3, each on its own line.","1\n2\n3",[makeTest("Numbers","","1\n2\n3")],[makeRule("call_function","print","Use print() for the three numbers.",3)]),
      practiceTask("Mastery check · Campfire message","Create the three-line campfire message exactly as shown. This final checkpoint checks that you can control printed output without extra text.","BYTE\nis ready\nfor Python!",[makeTest("Campfire message","","BYTE\nis ready\nfor Python!")],[makeRule("call_function","print","Use print() to display all three message lines.",3)],true)
    ],
    2: [
      practiceTask("Name your hero","Create a variable named hero and store BYTE in it. Print the value using the variable.","BYTE",[makeTest("Hero variable","","BYTE")],[makeRule("assign_name","hero","Create a variable named hero."),makeRule("load_name","hero","Use hero when printing the result.")]),
      practiceTask("Count the coins","Create coins with value 18. Add 2 using the variable and print the result.","20",[makeTest("Coin total","","20")],[makeRule("assign_name","coins","Create a variable named coins."),makeRule("load_name","coins","Use coins in the calculation.")]),
      practiceTask("Name the realm","Store Python Peaks in a variable named realm. Print Welcome to followed by realm.","Welcome to Python Peaks",[makeTest("Realm greeting","","Welcome to Python Peaks")],[makeRule("assign_name","realm","Create a variable named realm."),makeRule("load_name","realm","Use realm to build the message.")]),
      practiceTask("Collect extra gems","Create gems with starting value 5. Increase it by 3, then print the updated value.","8",[makeTest("Gem update","","8")],[makeRule("assign_name","gems","Create a variable named gems."),makeRule("load_name","gems","Use gems after updating it."),makeRule("node_type","AugAssign","Update the variable using an operation such as +=.")]),
      practiceTask("Player status","Create player as BYTE and lives as 3. Print BYTE: 3 using both variables.","BYTE: 3",[makeTest("Player status","","BYTE: 3")],[makeRule("assign_name","player","Create player."),makeRule("assign_name","lives","Create lives."),makeRule("load_name","player","Use player in the output."),makeRule("load_name","lives","Use lives in the output.")]),
      practiceTask("Update the score","Create score with value 10. Add 7 to score and print the updated result.","17",[makeTest("Score update","","17")],[makeRule("assign_name","score","Create score."),makeRule("load_name","score","Use score in the update and output.")]),
      practiceTask("Calculate crystal value","Create price as 4 and quantity as 6. Store their product in total, then print total.","24",[makeTest("Crystal value","","24")],[makeRule("assign_name","price","Create price."),makeRule("assign_name","quantity","Create quantity."),makeRule("assign_name","total","Store the result in total."),makeRule("load_name","price","Use price."),makeRule("load_name","quantity","Use quantity."),makeRule("operator","Mult","Multiply price by quantity.")]),
      practiceTask("Mastery check · Wallet total","Read coins on the first input line and gems on the second. Convert both to integers, store them in variables named coins and gems, and print their sum. Different input pairs are tested.","10",[makeTest("Small wallet","4\n6","10"),makeTest("Large wallet","12\n9","21"),makeTest("Empty wallet","0\n0","0")],[makeRule("assign_name","coins","Store the first input in coins."),makeRule("assign_name","gems","Store the second input in gems."),makeRule("load_name","coins","Use coins in the sum."),makeRule("load_name","gems","Use gems in the sum."),makeRule("call_function","input","Read both input values.",2),makeRule("call_function","int","Convert both inputs to integers.",2)],true)
    ],
    3: [
      practiceTask("Add five","Read one whole number, convert it to an integer, add 5, and print the result.","17",[makeTest("Twelve plus five","12","17"),makeTest("Zero plus five","0","5"),makeTest("Twenty plus five","20","25")],[makeRule("call_function","input","Read with input()."),makeRule("call_function","int","Convert with int().")]),
      practiceTask("Double a decimal","Read a decimal, convert it to float, multiply it by 2, and print it.","5.0",[makeTest("2.5 doubled","2.5","5.0"),makeTest("1.25 doubled","1.25","2.5"),makeTest("0.5 doubled","0.5","1.0")],[makeRule("call_function","float","Use float() to convert the decimal."),makeRule("call_function","input","Read with input().")]),
      practiceTask("Uppercase message","Read a word, store it in word, and print it in uppercase.","BYTE",[makeTest("Uppercase BYTE","byte","BYTE"),makeTest("Uppercase python","python","PYTHON")],[makeRule("assign_name","word","Store the input in word."),makeRule("load_name","word","Use word in the output."),makeRule("call_function","input","Read with input().")]),
      practiceTask("Count the letters","Read a word and print how many characters it contains using len().","4",[makeTest("BYTE length","BYTE","4"),makeTest("Code length","Code","4"),makeTest("Python length","Python","6")],[makeRule("call_function","len","Use len() to count characters."),makeRule("call_function","input","Read the word using input().")]),
      practiceTask("Build a score label","Read a whole number, convert it to an integer, then print Score: followed by the value.","Score: 42",[makeTest("Score 42","42","Score: 42"),makeTest("Score 7","7","Score: 7")],[makeRule("call_function","int","Convert the input using int()."),makeRule("call_function","str","Convert the number to text using str().")]),
      practiceTask("Add two typed values","Read two whole numbers on separate lines, convert both to integers, and print their sum.","15",[makeTest("Seven plus eight","7\n8","15"),makeTest("Ten plus five","10\n5","15"),makeTest("Zero plus four","0\n4","4")],[makeRule("call_function","input","Read both values.",2),makeRule("call_function","int","Convert both values.",2)]),
      practiceTask("Whole number from a decimal","Read a decimal, convert it to float and then integer, and print the whole-number result.","8",[makeTest("8.9 becomes 8","8.9","8"),makeTest("3.2 becomes 3","3.2","3"),makeTest("10.0 stays 10","10.0","10")],[makeRule("call_function","float","Convert with float()."),makeRule("call_function","int","Convert with int().")]),
      practiceTask("Mastery check · Explorer card","Read a name and XP on separate lines. Convert XP to an integer and print NAME has XP XP. Store them in variables named name and xp.","BYTE has 100 XP",[makeTest("BYTE card","BYTE\n100","BYTE has 100 XP"),makeTest("FROG card","FROG\n25","FROG has 25 XP")],[makeRule("assign_name","name","Create name."),makeRule("assign_name","xp","Create xp."),makeRule("load_name","name","Use name."),makeRule("load_name","xp","Use xp."),makeRule("call_function","int","Convert XP using int().")],true)
    ],
    4: [
      practiceTask("Add the crystals","Read two whole numbers and print their sum.","13",[makeTest("Six plus seven","6\n7","13"),makeTest("Ten plus four","10\n4","14")],[makeRule("operator","Add","Use addition (+)."),makeRule("call_function","int","Convert both inputs.",2)]),
      practiceTask("Subtract the cost","Read starting coins and cost. Print the coins left.","9",[makeTest("Twenty minus eleven","20\n11","9"),makeTest("Fifteen minus six","15\n6","9")],[makeRule("operator","Sub","Use subtraction (-)."),makeRule("call_function","int","Convert both inputs.",2)]),
      practiceTask("Multiply the gems","Read the number of groups and gems per group. Print the total.","24",[makeTest("Four groups","6\n4","24"),makeTest("Three groups","7\n3","21")],[makeRule("operator","Mult","Use multiplication (*)."),makeRule("call_function","int","Convert both inputs.",2)]),
      practiceTask("Share equally","Read total gems and explorers. Print how many whole gems each explorer receives using floor division.","4",[makeTest("Twenty by five","20\n5","4"),makeTest("Seventeen by four","17\n4","4")],[makeRule("operator","FloorDiv","Use floor division (//).")]),
      practiceTask("Find the remainder","Read a number and print its remainder when divided by 3.","1",[makeTest("Ten","10","1"),makeTest("Fourteen","14","2"),makeTest("Nine","9","0")],[makeRule("operator","Mod","Use the remainder operator (%).")]),
      practiceTask("Average the points","Read two whole numbers and print their average as a decimal.","4.5",[makeTest("Three and six","3\n6","4.5"),makeTest("Five and eight","5\n8","6.5")],[makeRule("operator","Div","Use division (/)."),makeRule("call_function","int","Convert both inputs.",2)]),
      practiceTask("Compare the crystals","Read two numbers and print True when the first is greater than or equal to the second; otherwise print False.","True",[makeTest("Nine and five","9\n5","True"),makeTest("Three and seven","3\n7","False"),makeTest("Equal","4\n4","True")],[makeRule("node_type","Compare","Use a comparison operator."),makeRule("operator","GtE","Use greater-than-or-equal (>=).")]),
      practiceTask("Mastery check · Shop receipt","Read price, quantity and discount on three input lines. Multiply price by quantity, subtract the discount and print the final total.","24",[makeTest("Small receipt","7\n4\n4","24"),makeTest("No discount","5\n3\n0","15"),makeTest("Second receipt","12\n2\n5","19")],[makeRule("operator","Mult","Multiply price by quantity."),makeRule("operator","Sub","Subtract the discount."),makeRule("call_function","input","Read all three inputs.",3)],true)
    ],
    5: [
      practiceTask("Positive or negative","Read an integer. Print Positive if it is above zero; otherwise print Not positive.","Positive",[makeTest("Positive","4","Positive"),makeTest("Zero","0","Not positive"),makeTest("Negative","-3","Not positive")],[makeRule("node_type","If","Use an if statement.")]),
      practiceTask("Pass the exam","Read a mark. Print Pass if it is at least 50; otherwise print Try again.","Pass",[makeTest("Above pass mark","72","Pass"),makeTest("Exactly 50","50","Pass"),makeTest("Below pass mark","49","Try again")],[makeRule("node_type","If","Use an if statement."),makeRule("node_type","Compare","Compare the mark with 50.")]),
      practiceTask("Even or odd","Read an integer. Print Even if it is divisible by 2; otherwise print Odd.","Even",[makeTest("Eight","8","Even"),makeTest("Seven","7","Odd"),makeTest("Zero","0","Even")],[makeRule("node_type","If","Use an if statement."),makeRule("operator","Mod","Use % to test the remainder.")]),
      practiceTask("Find the larger number","Read two integers and print the larger one. If equal, print either value.","9",[makeTest("First larger","9\n5","9"),makeTest("Second larger","2\n4","4"),makeTest("Equal","3\n3","3")],[makeRule("node_type","If","Use if to compare the values.")]),
      practiceTask("Unlock the junior gate","Read an age. Print Access granted if it is at least 13; otherwise print Keep practising.","Access granted",[makeTest("Age 15","15","Access granted"),makeTest("Age 13","13","Access granted"),makeTest("Age 12","12","Keep practising")],[makeRule("node_type","If","Use an if statement."),makeRule("node_type","Compare","Compare age with 13.")]),
      practiceTask("Inside the safe range","Read a number. Print Inside if it is from 10 through 20 inclusive; otherwise print Outside.","Inside",[makeTest("Ten","10","Inside"),makeTest("Fifteen","15","Inside"),makeTest("Twenty-one","21","Outside")],[makeRule("node_type","If","Use an if statement."),makeRule("node_type","BoolOp","Combine conditions using and/or.")]),
      practiceTask("Two checks","Read score and attendance. Print Eligible only when score is at least 50 AND attendance is at least 75.","Eligible",[makeTest("Both pass","65\n80","Eligible"),makeTest("Low score","40\n90","Not eligible"),makeTest("Low attendance","80\n60","Not eligible")],[makeRule("node_type","If","Use an if statement."),makeRule("node_type","BoolOp","Combine checks with and.")]),
      practiceTask("Mastery check · Mountain rank","Read a score. Print Gold for 80 or more, Silver for 60–79, and Bronze below 60. The test cases check all three paths.","Gold",[makeTest("Gold","88","Gold"),makeTest("Silver","65","Silver"),makeTest("Bronze","42","Bronze")],[makeRule("node_type","If","Use if/elif/else branching."),makeRule("node_type","Compare","Compare the score with rank boundaries.")],true)
    ],
    6: [
      practiceTask("Walk the stepping stones","Read n. Use a for loop to print numbers 1 through n, one per line.","1\n2\n3",[makeTest("Three stones","3","1\n2\n3"),makeTest("Five stones","5","1\n2\n3\n4\n5")],[makeRule("node_type","For","Use a for loop.")]),
      practiceTask("Count down","Read n and print n down to 1, one number per line.","3\n2\n1",[makeTest("Three to one","3","3\n2\n1"),makeTest("Five to one","5","5\n4\n3\n2\n1")],[makeRule("node_type","For","Use a for loop to count down.")]),
      practiceTask("Sum the trail numbers","Read n and calculate the sum from 1 through n using a loop.","6",[makeTest("One to three","3","6"),makeTest("One to five","5","15")],[makeRule("node_type","For","Use a for loop."),makeRule("node_type","AugAssign","Update the sum with an operation such as +=.")]),
      practiceTask("Three-times table","Read n and print its first three multiples as n x i = value, one per line.","4 x 1 = 4\n4 x 2 = 8\n4 x 3 = 12",[makeTest("Four times","4","4 x 1 = 4\n4 x 2 = 8\n4 x 3 = 12"),makeTest("Two times","2","2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6")],[makeRule("node_type","For","Use a for loop for the three multiples.")]),
      practiceTask("Count the even numbers","Read n. Use a loop to count even numbers from 1 through n, then print the count.","2",[makeTest("Up to five","5","2"),makeTest("Up to ten","10","5"),makeTest("Up to one","1","0")],[makeRule("node_type","For","Loop through the numbers."),makeRule("node_type","If","Use if to identify even numbers.")]),
      practiceTask("While-loop countdown","Read n. Use a while loop to print n down to 1.","3\n2\n1",[makeTest("Three","3","3\n2\n1"),makeTest("One","1","1")],[makeRule("node_type","While","Use a while loop.")]),
      practiceTask("Factorial trail","Read n and calculate n factorial using a loop. Print the result.","120",[makeTest("Five factorial","5","120"),makeTest("Four factorial","4","24"),makeTest("One factorial","1","1")],[makeRule("node_type","For","Use a for loop."),makeRule("node_type","AugAssign","Update the running product.")]),
      practiceTask("Mastery check · Even crystal total","Read space-separated integers. Use a loop and if statement to add only even numbers, then print the total.","12",[makeTest("Mixed crystals","4 7 2 9 6","12"),makeTest("Only odd","1 3 5 7","0"),makeTest("All even","2 8 10","20")],[makeRule("node_type","For","Loop through the input numbers."),makeRule("node_type","If","Filter for even numbers."),makeRule("operator","Mod","Use % to test evenness."),makeRule("node_type","AugAssign","Add matches to a running total.")],true)
    ],
    7: [
      practiceTask("Say hello with a function","Define greet(name) to print Hello followed by the name. Read a name and call greet().","Hello BYTE",[makeTest("BYTE","BYTE","Hello BYTE"),makeTest("FROG","FROG","Hello FROG")],[makeRule("function_named","greet","Define greet()."),makeRule("call_function","greet","Call greet() with the input value.")]),
      practiceTask("Double the number","Define double(number) to return the number multiplied by 2. Read a number, call double() and print the result.","12",[makeTest("Six","6","12"),makeTest("Negative three","-3","-6")],[makeRule("function_named","double","Define double()."),makeRule("node_type","Return","Return the value."),makeRule("operator","Mult","Multiply the parameter by 2.")]),
      practiceTask("Add with a function","Define add(a, b) to return the sum. Read two numbers, call add() and print the result.","13",[makeTest("Six plus seven","6\n7","13"),makeTest("Ten plus five","10\n5","15")],[makeRule("function_named","add","Define add()."),makeRule("node_type","Return","Return the calculation."),makeRule("call_function","add","Call add().")]),
      practiceTask("Square spell","Define square(number) to return the number multiplied by itself. Read a number and print the result.","25",[makeTest("Five","5","25"),makeTest("Seven","7","49")],[makeRule("function_named","square","Define square()."),makeRule("node_type","Return","Return the squared value."),makeRule("call_function","square","Call square().")]),
      practiceTask("Is it even?","Define is_even(number) to return True for an even number and False otherwise. Read a number, call the function and print the result.","True",[makeTest("Eight","8","True"),makeTest("Seven","7","False")],[makeRule("function_named","is_even","Define is_even()."),makeRule("node_type","Return","Return a Boolean."),makeRule("call_function","is_even","Call is_even()."),makeRule("operator","Mod","Use % to check evenness.")]),
      practiceTask("Find the maximum","Define maximum(a, b) to return the larger value. Read two numbers and print maximum(a, b).","9",[makeTest("First larger","9\n5","9"),makeTest("Second larger","2\n8","8")],[makeRule("function_named","maximum","Define maximum()."),makeRule("node_type","Return","Return the larger value."),makeRule("call_function","maximum","Call maximum().")]),
      practiceTask("Sum to n","Define sum_to(n) using a for loop to add numbers from 1 through n and return the total. Read n and print sum_to(n).","15",[makeTest("Five","5","15"),makeTest("Three","3","6")],[makeRule("function_named","sum_to","Define sum_to()."),makeRule("node_type","For","Use a for loop."),makeRule("node_type","Return","Return the total."),makeRule("call_function","sum_to","Call sum_to().")]),
      practiceTask("Mastery check · Function crystal filter","Read space-separated integers. Define sum_even(numbers) using a loop and condition to return the sum of even values. Print the function result.","12",[makeTest("Mixed numbers","4 7 2 9 6","12"),makeTest("Only odd","1 3 5 7","0"),makeTest("All even","2 8 10","20")],[makeRule("function_named","sum_even","Define sum_even()."),makeRule("node_type","Return","Return the total."),makeRule("node_type","For","Loop through the numbers."),makeRule("node_type","If","Select even numbers."),makeRule("operator","Mod","Use % to test even values."),makeRule("call_function","sum_even","Call sum_even().")],true)
    ]
  };

  const readProgress = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        xp: Number.isFinite(saved.xp) && saved.xp > 0 ? saved.xp : 0,
        completed: Array.isArray(saved.completed) ? saved.completed.filter(id => challenges[id]) : []
      };
    } catch {
      return { xp: 0, completed: [] };
    }
  };

  let progress = readProgress();
  let activeChallenge = "loop";

  const byId = id => document.getElementById(id);
  // Shared soundtrack with synchronized controls and a clear missing-track state.
  const backgroundMusic = byId("backgroundMusic");
  const musicToggleButtons = [...document.querySelectorAll("[data-music-toggle]")];
  let musicEnabled = false;
  let musicFailed = false;

  function refreshMusicButtons() {
    musicToggleButtons.forEach(button => {
      button.textContent = musicFailed ? "♫ ADD AUDIO FILE" : (musicEnabled ? "♫ MUSIC ON" : "♫ MUSIC OFF");
      button.setAttribute("aria-pressed", String(musicEnabled));
      button.classList.toggle("is-playing", musicEnabled);
      button.classList.toggle("music-error", musicFailed);
      button.dataset.musicState = musicFailed ? "missing" : (musicEnabled ? "on" : "off");
    });
  }

  async function startBackgroundMusic() {
    if (!backgroundMusic) return;
    backgroundMusic.volume = 0.3;
    musicFailed = false;
    try {
      await backgroundMusic.play();
      musicEnabled = true;
    } catch {
      musicEnabled = false;
      musicFailed = true;
    }
    refreshMusicButtons();
  }

  function stopBackgroundMusic() {
    backgroundMusic?.pause();
    musicEnabled = false;
    musicFailed = false;
    refreshMusicButtons();
  }

  function toggleBackgroundMusic() {
    if (!backgroundMusic) return;
    if (!backgroundMusic.paused && musicEnabled) stopBackgroundMusic();
    else startBackgroundMusic();
  }

  musicToggleButtons.forEach(button => button.addEventListener("click", toggleBackgroundMusic));
  backgroundMusic?.addEventListener("play", () => {
    musicEnabled = true;
    musicFailed = false;
    refreshMusicButtons();
  });
  backgroundMusic?.addEventListener("pause", () => {
    musicEnabled = false;
    refreshMusicButtons();
  });
  backgroundMusic?.addEventListener("error", () => {
    musicEnabled = false;
    musicFailed = true;
    refreshMusicButtons();
  });

  // Global button feedback: a short synthetic pop and a visible ripple for every button.
  let clickAudioContext = null;
  function playButtonPop() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      clickAudioContext = clickAudioContext || new AudioCtx();
      if (clickAudioContext.state === "suspended") clickAudioContext.resume();
      const now = clickAudioContext.currentTime;
      const osc = clickAudioContext.createOscillator();
      const gain = clickAudioContext.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.075);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.065, now + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.105);
      osc.connect(gain); gain.connect(clickAudioContext.destination);
      osc.start(now); osc.stop(now + 0.11);
    } catch { /* sound is an enhancement; button action still works */ }
  }
  document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;
    playButtonPop();
    button.classList.remove("button-pop");
    void button.offsetWidth;
    button.classList.add("button-pop");
    window.setTimeout(() => button.classList.remove("button-pop"), 260);
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "button-ripple";
    ripple.style.left = (event.clientX - rect.left) + "px";
    ripple.style.top = (event.clientY - rect.top) + "px";
    button.append(ripple);
    window.setTimeout(() => ripple.remove(), 520);
  }, true);

  const saveProgress = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The challenge still works for this visit if browser storage is unavailable.
    }
  };

  const earnedBadges = () => {
    const badges = [];
    if (progress.completed.length >= 1) badges.push("first");
    if (progress.completed.length >= 2) badges.push("curious");
    if (progress.xp >= 100) badges.push("trailblazer");
    return badges;
  };

  function updateProgressUI() {
    const level = Math.floor(progress.xp / 250) + 1;
    const levelXp = progress.xp % 250;
    const remaining = 250 - levelXp;
    const badgeCount = earnedBadges().length;

    byId("levelLabel").textContent = `Level ${level} · ${level === 1 ? "Curious Coder" : level < 4 ? "Quest Seeker" : "Code Adventurer"}`;
    document.querySelector(".level-bubble").textContent = level;
    byId("xpValue").textContent = `${progress.xp} XP`;
    byId("xpNext").textContent = `${remaining} XP to level ${level + 1}`;
    byId("xpBar").style.width = `${(levelXp / 250) * 100}%`;
    byId("completedValue").textContent = progress.completed.length;
    byId("badgeValue").textContent = badgeCount;

    const badgeMap = [
      ["first", "firstBadgeState"],
      ["curious", "curiousBadgeState"],
      ["trailblazer", "trailBadgeState"]
    ];
    badgeMap.forEach(([badge, elementId]) => {
      const earned = earnedBadges().includes(badge);
      const card = document.querySelector(`[data-badge="${badge}"]`);
      card?.classList.toggle("unlocked", earned);
      byId(elementId).textContent = earned ? "✓ UNLOCKED" : "LOCKED";
    });

    document.querySelectorAll(".quest-card").forEach(card => {
      const id = card.dataset.quest;
      const button = card.querySelector("[data-play]");
      const done = progress.completed.includes(id);
      if (button) {
        button.innerHTML = done ? "Quest cleared ✓" : "Play quest <span>→</span>";
        button.classList.toggle("is-complete", done);
      }
    });
  }

  function showChallenge(id, shouldScroll = true) {
    const challenge = challenges[id];
    if (!challenge) return;
    activeChallenge = id;
    byId("challengeTitle").textContent = challenge.title;
    byId("challengePrompt").textContent = challenge.prompt;
    byId("challengeHint").textContent = challenge.hint;

    const answerList = byId("answerList");
    answerList.replaceChildren();
    challenge.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "answer-option";
      button.dataset.answer = String(index);
      const code = document.createElement("code");
      code.textContent = answer;
      const arrow = document.createElement("span");
      arrow.textContent = "↗";
      button.append(code, arrow);
      button.addEventListener("click", () => checkAnswer(index));
      answerList.append(button);
    });

    const feedback = byId("challengeFeedback");
    feedback.className = "challenge-feedback";
    if (progress.completed.includes(id)) {
      feedback.textContent = "Already cleared! Your XP is safely saved on this device.";
      lockAnswers(challenge.correct);
    } else {
      feedback.textContent = "Choose an answer to earn your XP.";
    }
    if (shouldScroll) byId("challengePanel").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function lockAnswers(correctIndex) {
    const buttons = [...byId("answerList").querySelectorAll(".answer-option")];
    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === correctIndex) button.classList.add("correct");
    });
  }

  function checkAnswer(selectedIndex) {
    const challenge = challenges[activeChallenge];
    const feedback = byId("challengeFeedback");
    const buttons = [...byId("answerList").querySelectorAll(".answer-option")];
    const selected = buttons[selectedIndex];
    if (!selected || progress.completed.includes(activeChallenge)) return;

    if (selectedIndex === challenge.correct) {
      progress.completed.push(activeChallenge);
      progress.xp += challenge.xp;
      saveProgress();
      updateProgressUI();
      lockAnswers(challenge.correct);
      feedback.textContent = challenge.success;
      feedback.className = "challenge-feedback success";
      const panel = byId("challengePanel");
      panel.classList.remove("celebrate");
      void panel.offsetWidth;
      panel.classList.add("celebrate");
    } else {
      selected.classList.add("incorrect");
      selected.disabled = true;
      feedback.textContent = "Not quite! " + challenge.hint;
      feedback.className = "challenge-feedback error";
    }
  }


  let pythonEntryTimer = null;
  let selectedPythonLevel = 1;
  let activePythonMission = { type: "level", levelNumber: 1, data: pythonLevels[1] };
  const PYTHON_LEVELS_STORAGE_KEY = "bytequest-python-levels-v1";
  const PYTHON_STEPS_STORAGE_KEY = "bytequest-python-practice-steps-v1";
  const PYTHON_TRACKER_STORAGE_KEY = "bytequest-python-last-attempt-v1";
  let completedPythonLevels = [];
  let completedPythonSteps = [];
  let trackerLastAttempt = { result: "No attempts yet", details: "Your latest test score and feedback will appear here." };

  try {
    const savedLevels = JSON.parse(localStorage.getItem(PYTHON_LEVELS_STORAGE_KEY) || "[]");
    if (Array.isArray(savedLevels)) completedPythonLevels = savedLevels.filter(level => Number.isInteger(level) && level >= 1 && level <= 8);
    const savedSteps = JSON.parse(localStorage.getItem(PYTHON_STEPS_STORAGE_KEY) || "[]");
    if (Array.isArray(savedSteps)) completedPythonSteps = savedSteps.filter(step => typeof step === "string" && /^([1-7])-[1-8]$/.test(step));
    const savedAttempt = JSON.parse(localStorage.getItem(PYTHON_TRACKER_STORAGE_KEY) || "null");
    if (savedAttempt && typeof savedAttempt.result === "string") trackerLastAttempt = savedAttempt;
  } catch { /* progress remains available for this visit */ }

  const MAP_LEVEL_POSITIONS = [
    { x: 50, y: 350 }, { x: 70, y: 850 }, { x: 31, y: 1350 }, { x: 70, y: 1850 },
    { x: 69, y: 2350 }, { x: 34, y: 2850 }, { x: 68, y: 3350 }, { x: 50, y: 3850 }
  ];

  function isPythonPracticeMode() {
    try { return localStorage.getItem("bytequest-selected-mode-v1") === "practice"; }
    catch { return false; }
  }

  function getPracticeStepKey(levelNumber, stepNumber) {
    return levelNumber + "-" + stepNumber;
  }

  function arePracticeStepsComplete(levelNumber) {
    const steps = practiceStepSets[levelNumber] || [];
    return steps.length > 0 && steps.every((step, index) => completedPythonSteps.includes(getPracticeStepKey(levelNumber, index + 1)));
  }

  function isPythonLevelUnlocked(levelNumber) {
    if (levelNumber === 1 || isPythonPracticeMode()) return true;
    return completedPythonLevels.includes(levelNumber - 1) && arePracticeStepsComplete(levelNumber - 1);
  }

  function isPythonPracticeStepUnlocked(levelNumber, stepNumber) {
    if (isPythonPracticeMode()) return true;
    if (!completedPythonLevels.includes(levelNumber)) return false;
    for (let step = 1; step < stepNumber; step += 1) {
      if (!completedPythonSteps.includes(getPracticeStepKey(levelNumber, step))) return false;
    }
    return true;
  }

  function getPracticeProgress(levelNumber) {
    const steps = practiceStepSets[levelNumber] || [];
    const done = steps.filter((step, index) => completedPythonSteps.includes(getPracticeStepKey(levelNumber, index + 1))).length;
    return { done, total: steps.length };
  }

  function updateTrackerSelection(label, description, meta) {
    byId("trackerCurrentTitle").textContent = label;
    byId("trackerCurrentDescription").textContent = description;
    byId("trackerCurrentMeta").textContent = meta;
    refreshJourneyTracker();
  }

  function refreshJourneyTracker() {
    const totalPracticeSteps = Object.values(practiceStepSets).reduce((sum, steps) => sum + steps.length, 0);
    const totalCheckpoints = Object.keys(pythonLevels).length + totalPracticeSteps;
    const doneCount = completedPythonLevels.length + completedPythonSteps.length;
    byId("trackerOverallCount").textContent = doneCount + " / " + totalCheckpoints + " checkpoints";
    byId("trackerProgressFill").style.width = (doneCount / totalCheckpoints * 100) + "%";
    byId("trackerLevelCount").textContent = completedPythonLevels.length + " / 8";
    byId("trackerPracticeCount").textContent = completedPythonSteps.length + " / " + totalPracticeSteps;
    byId("trackerLastResult").textContent = trackerLastAttempt.result;
    byId("trackerLastDetails").textContent = trackerLastAttempt.details;
    byId("pythonMapProgress").textContent = doneCount + " / " + totalCheckpoints + " checkpoints";
    byId("pythonChapterProgress").style.width = (doneCount / totalCheckpoints * 100) + "%";
  }

  function rememberTrackerAttempt(missionTitle, passed, total, issues) {
    const success = passed === total && total > 0 && issues.length === 0;
    trackerLastAttempt = {
      result: passed + " / " + total + " tests passed",
      details: success
        ? missionTitle + " · Structure checks passed. Mission cleared!"
        : missionTitle + " · " + (issues.length ? issues.join(" ") : "Review the failed tests and try again."),
      success
    };
    try { localStorage.setItem(PYTHON_TRACKER_STORAGE_KEY, JSON.stringify(trackerLastAttempt)); } catch { /* session tracker still works */ }
    refreshJourneyTracker();
  }

  function renderPracticeTrailNodes() {
    const trail = byId("pythonPracticeTrail");
    if (!trail || trail.dataset.rendered === "true") return;
    trail.dataset.rendered = "true";
    Object.keys(practiceStepSets).forEach(levelKey => {
      const levelNumber = Number(levelKey);
      const steps = practiceStepSets[levelNumber];
      const start = MAP_LEVEL_POSITIONS[levelNumber - 1];
      const end = MAP_LEVEL_POSITIONS[levelNumber];
      steps.forEach((step, index) => {
        const stepNumber = index + 1;
        const t = stepNumber / (steps.length + 1);
        const curve = Math.sin(t * Math.PI) * (levelNumber % 2 ? 4.5 : -4.5);
        const node = document.createElement("button");
        node.type = "button";
        node.className = "practice-step-node" + (step.mastery ? " is-mastery" : "");
        node.dataset.practiceStep = getPracticeStepKey(levelNumber, stepNumber);
        node.style.left = (start.x + (end.x - start.x) * t + curve) + "%";
        node.style.top = (start.y + (end.y - start.y) * t) + "px";
        node.title = "Level " + levelNumber + " · Step " + stepNumber + ": " + step.title + (step.mastery ? " · Final mastery check" : "");
        node.setAttribute("aria-label", node.title);
        node.innerHTML = '<span class="practice-step-monster" aria-hidden="true">👾</span><span class="practice-step-circle">' + (step.mastery ? "★" : stepNumber) + '</span>';
        node.addEventListener("click", () => {
          if (isPythonPracticeStepUnlocked(levelNumber, stepNumber)) openPythonPracticeStep(levelNumber, stepNumber);
        });
        trail.append(node);
      });
    });
  }

  function refreshPythonLevelProgress() {
    const totalPracticeSteps = Object.values(practiceStepSets).reduce((sum, steps) => sum + steps.length, 0);
    const totalCheckpoints = Object.keys(pythonLevels).length + totalPracticeSteps;
    document.querySelectorAll("[data-python-level]").forEach(node => {
      const number = Number(node.dataset.pythonLevel);
      const completed = completedPythonLevels.includes(number);
      const unlocked = isPythonLevelUnlocked(number);
      node.classList.toggle("is-locked", !unlocked);
      node.classList.toggle("is-current", unlocked && !completed);
      node.classList.toggle("is-complete", completed);
      node.classList.toggle("is-defeated", completed);
      node.disabled = !unlocked;
      const monster = node.querySelector(".level-node-monster");
      if (monster) monster.textContent = completed ? "💫" : "👾";
      const status = node.querySelector(".level-node-status");
      if (status) status.textContent = completed ? "DEFEATED" : (number === 1 ? "START HERE" : (number === 8 ? "CHAPTER BOSS" : "LOCKED"));
    });
    document.querySelectorAll("[data-practice-step]").forEach(node => {
      const parts = node.dataset.practiceStep.split("-");
      const levelNumber = Number(parts[0]);
      const stepNumber = Number(parts[1]);
      const complete = completedPythonSteps.includes(getPracticeStepKey(levelNumber, stepNumber));
      const unlocked = isPythonPracticeStepUnlocked(levelNumber, stepNumber);
      node.classList.toggle("is-complete", complete);
      node.classList.toggle("is-locked", !unlocked);
      node.classList.toggle("is-current", unlocked && !complete);
      node.disabled = !unlocked;
      const monster = node.querySelector(".practice-step-monster");
      const circle = node.querySelector(".practice-step-circle");
      if (monster) monster.textContent = complete ? "💫" : "👾";
      if (circle) circle.textContent = complete ? "✓" : (stepNumber === 8 ? "★" : String(stepNumber));
    });
    const doneCount = completedPythonLevels.length + completedPythonSteps.length;
    byId("trackerOverallCount").textContent = doneCount + " / " + totalCheckpoints + " checkpoints";
    byId("trackerProgressFill").style.width = (doneCount / totalCheckpoints * 100) + "%";
    byId("trackerLevelCount").textContent = completedPythonLevels.length + " / 8";
    byId("trackerPracticeCount").textContent = completedPythonSteps.length + " / " + totalPracticeSteps;
    refreshJourneyTracker();
  }

  function renderPythonLevel(levelNumber) {
    const level = pythonLevels[levelNumber];
    if (!level) return;
    selectedPythonLevel = levelNumber;
    activePythonMission = { type: "level", levelNumber, data: level };
    document.querySelectorAll("[data-python-level]").forEach(node => node.classList.toggle("is-selected", Number(node.dataset.pythonLevel) === levelNumber));
    const progress = getPracticeProgress(levelNumber);
    updateTrackerSelection("Level " + levelNumber + " · " + level.title, level.description,
      completedPythonLevels.includes(levelNumber)
        ? progress.done + " / " + progress.total + " practice checkpoints completed"
        : "Main concept mission · complete this before its practice trail");
    refreshPythonLevelProgress();
  }

  function focusPythonMapTarget(target) {
    const viewport = byId("pythonMapViewport");
    if (!viewport || !target) return;
    requestAnimationFrame(() => {
      const viewRect = viewport.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const desiredY = viewRect.top + viewport.clientHeight * 0.48;
      viewport.scrollTo({ top: Math.max(0, viewport.scrollTop + targetRect.top - desiredY), behavior: "smooth" });
    });
  }

  function enterPythonPeaks() {
    const entry = byId("pythonEntry");
    const mapDialog = byId("pythonMapDialog");
    let selectedWorldMode = "learn";
    try { selectedWorldMode = localStorage.getItem("bytequest-selected-mode-v1") || "learn"; } catch { /* use Learn as default */ }
    byId("pythonMapTitle").textContent = "🐍 Python Peaks";
    document.querySelector(".map-world-kicker").textContent = selectedWorldMode === "practice" ? "YOUR PRACTICE ADVENTURE" : "YOUR LEARNING ADVENTURE";
    document.querySelector(".python-map-heading p").textContent = selectedWorldMode === "practice"
      ? "Choose a challenge. Sharpen your skills. Reach the Guardian."
      : "Learn a concept, practise on the trail, and defeat the Guardian.";
    renderPracticeTrailNodes();
    refreshPythonLevelProgress();
    if (pythonEntryTimer) window.clearTimeout(pythonEntryTimer);
    entry.hidden = false;
    entry.setAttribute("aria-hidden", "false");
    document.body.classList.add("world-transition-active");
    pythonEntryTimer = window.setTimeout(() => {
      entry.hidden = true;
      entry.setAttribute("aria-hidden", "true");
      document.body.classList.remove("world-transition-active");
      if (!mapDialog.open) mapDialog.showModal();
      renderPythonLevel(1);
      focusPythonMapTarget(document.querySelector('[data-python-level="1"]'));
      pythonEntryTimer = null;
    }, 1250);
  }

  function openPythonCodeLab(levelNumber) {
    if (!isPythonLevelUnlocked(levelNumber)) return;
    const level = pythonLevels[levelNumber];
    selectedPythonLevel = levelNumber;
    activePythonMission = { type: "level", levelNumber, data: level };
    renderPythonLevel(levelNumber);
    populateCompilerMission(activePythonMission);
    pythonCodeEditor.value = "";
    if (!pythonCompilerDialog.open) pythonCompilerDialog.showModal();
    startPythonEngine();
  }

  function openPythonPracticeStep(levelNumber, stepNumber) {
    if (!isPythonPracticeStepUnlocked(levelNumber, stepNumber)) return;
    const data = practiceStepSets[levelNumber][stepNumber - 1];
    selectedPythonLevel = levelNumber;
    activePythonMission = { type: "practice", levelNumber, stepNumber, data };
    const node = document.querySelector('[data-practice-step="' + getPracticeStepKey(levelNumber, stepNumber) + '"]');
    updateTrackerSelection("Step " + stepNumber + " · " + data.title, data.prompt,
      "Level " + levelNumber + " practice · " + (data.mastery ? "final mastery checkpoint" : "skill-building question"));
    populateCompilerMission(activePythonMission);
    if (node) focusPythonMapTarget(node);
    if (!pythonCompilerDialog.open) pythonCompilerDialog.showModal();
    startPythonEngine();
  }

  function focusPythonMapNode(levelNumber) {
    focusPythonMapTarget(document.querySelector('[data-python-level="' + levelNumber + '"]'));
  }

  document.querySelectorAll("[data-python-level]").forEach(node => {
    node.addEventListener("click", () => {
      const levelNumber = Number(node.dataset.pythonLevel);
      if (isPythonLevelUnlocked(levelNumber)) openPythonCodeLab(levelNumber);
      else {
        renderPythonLevel(levelNumber);
        focusPythonMapNode(levelNumber);
      }
    });
  });
  byId("closePythonMap").addEventListener("click", () => {
    byId("pythonMapDialog").close();
    showAdventurePicker();
  });
  byId("pythonMapDialog").addEventListener("click", event => {
    if (event.target === byId("pythonMapDialog")) {
      byId("pythonMapDialog").close();
      showAdventurePicker();
    }
  });

  document.querySelectorAll("[data-play]").forEach(button => {
    button.addEventListener("click", () => showChallenge(button.dataset.play));
  });

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const questCards = [...document.querySelectorAll(".quest-card")];
  let activeFilter = "all";

  function filterQuests() {
    const query = byId("questSearch").value.trim().toLowerCase();
    let visibleCount = 0;
    questCards.forEach(card => {
      const tags = card.dataset.tags.split(" ");
      const matchesFilter = activeFilter === "all" || tags.includes(activeFilter);
      const matchesSearch = !query || card.textContent.toLowerCase().includes(query) || tags.some(tag => tag.includes(query));
      const visible = matchesFilter && matchesSearch;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });
    byId("noResults").hidden = visibleCount !== 0;
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach(item => item.classList.toggle("active", item === button));
      filterQuests();
    });
  });
  byId("questSearch").addEventListener("input", filterQuests);

  const pathDialog = byId("pathDialog");
  document.querySelectorAll("[data-path]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.path === "python") {
        enterPythonPeaks();
        return;
      }
      const world = worlds[button.dataset.path];
      if (!world) return;
      byId("pathDialogEmoji").textContent = world.emoji;
      byId("pathDialogTitle").textContent = world.title;
      byId("pathDialogDescription").textContent = world.description;
      const topics = byId("pathDialogTopics");
      topics.replaceChildren();
      world.topics.forEach(topic => {
        const chip = document.createElement("span");
        chip.textContent = topic;
        topics.append(chip);
      });
      pathDialog.showModal();
    });
  });
  byId("closePathDialog").addEventListener("click", () => pathDialog.close());
  byId("pathDialogAction").addEventListener("click", () => pathDialog.close());
  pathDialog.addEventListener("click", event => {
    if (event.target === pathDialog) pathDialog.close();
  });

  const profileButton = byId("profileButton");
  const profileMenu = byId("profileMenu");
  profileButton.addEventListener("click", () => {
    const isOpen = profileButton.getAttribute("aria-expanded") === "true";
    profileButton.setAttribute("aria-expanded", String(!isOpen));
    profileMenu.hidden = isOpen;
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".header-actions")) {
      profileMenu.hidden = true;
      profileButton.setAttribute("aria-expanded", "false");
    }
  });

  const mobileMenu = byId("mobileMenu");
  const mainNav = byId("mainNav");
  mobileMenu.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    mobileMenu.setAttribute("aria-expanded", String(open));
    mobileMenu.textContent = open ? "×" : "☰";
  });
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mobileMenu.setAttribute("aria-expanded", "false");
      mobileMenu.textContent = "☰";
    });
  });


    const pythonConceptExplanations = {
    1: ["print()", "print() displays information in the terminal. Put text inside quotation marks, then place it inside the parentheses. Each print() call normally moves to a new line."],
    2: ["Variables", "A variable is a named place to store information. Use = to assign a value, then use the variable name to read or update it. BYTE checks that required variables are actually created and used."],
    3: ["input(), int(), float() and str()", "input() reads what a learner types as text. int() converts suitable text into a whole number, float() converts it into a decimal, and str() converts a value into text."],
    4: ["Arithmetic operators", "+ adds, - subtracts, * multiplies, / divides, // performs floor division, and % gives the remainder. The judge checks both output and required operators."],
    5: ["if, elif, else and comparisons", "if checks a condition. elif checks another condition when the earlier one was false. else handles the remaining case. Comparison operators create the conditions."],
    6: ["for, while, range() and +=", "Loops repeat a block of code. range() creates a sequence of numbers. += updates a running total. The final checkpoint tests loops with different inputs."],
    7: ["def, parameters and return", "def creates a reusable function. Parameters receive values when the function is called. return sends a result back to the caller. BYTE checks that you define and call the required function."],
    8: ["Combining concepts", "The chapter boss combines variables, input, conditions, loops and functions. The judge checks the output and verifies the required Python structures."]
  };

  function populateCompilerMission(mission) {
    const isPractice = mission.type === "practice";
    const levelNumber = mission.levelNumber;
    const level = pythonLevels[levelNumber];
    const data = mission.data;
    const explanation = pythonConceptExplanations[levelNumber] || ["Python concepts", level.briefing];
    const tests = data.tests || [];
    const firstTest = tests[0] || { stdin: "", expectedOutput: data.expectedOutput || "" };
    byId("compilerMissionLevel").textContent = isPractice
      ? "LEVEL " + String(levelNumber).padStart(2, "0") + " · PRACTICE " + mission.stepNumber + " / 8" + (data.mastery ? " · MASTERY CHECK" : "")
      : "LEVEL " + String(levelNumber).padStart(2, "0") + " · " + level.kind.toUpperCase();
    byId("compilerMissionTitle").textContent = data.challengeTitle || data.title;
    byId("compilerMissionPrompt").textContent = data.challengePrompt || data.prompt;
    byId("compilerExpectedInput").textContent = firstTest.stdin || "No input required";
    byId("compilerExpectedOutput").textContent = firstTest.expectedOutput || "";
    byId("compilerTestCount").textContent = tests.length + " test" + (tests.length === 1 ? "" : " cases");
    byId("compilerConceptTitle").textContent = explanation[0];
    byId("compilerConceptExplanation").textContent = data.explanation || explanation[1];
    pythonCodeEditor.value = "";
    pythonProgramInput.value = "";
    pythonProgramOutput.textContent = "Write your solution, then run it against the test cases.";
    compilerJudgeFeedback.textContent = "BYTE checks program output and required code structures.";
    compilerJudgeFeedback.dataset.state = "idle";
    compilerExecutionTime.textContent = "";
    compilerRunHint.textContent = pythonWorkerReady ? "Ready to run" : "Loading Python runtime…";
  }

  // Real Python execution in a dedicated Worker via Pyodide.
  const pythonCompilerDialog = byId("pythonCompilerDialog");
  const pythonCodeEditor = byId("pythonCodeEditor");
  const pythonProgramInput = byId("pythonProgramInput");
  const pythonProgramOutput = byId("pythonProgramOutput");
  const pythonEngineStatus = byId("pythonEngineStatus");
  const runPythonCodeButton = byId("runPythonCode");
  const compilerRunHint = byId("compilerRunHint");
  const compilerExecutionTime = byId("compilerExecutionTime");
  const compilerJudgeFeedback = byId("compilerJudgeFeedback");
  let pythonWorker = null;
  let pythonWorkerReady = false;
  let pythonRunTimer = null;

  function setPythonEngineStatus(message, state = "loading") {
    pythonEngineStatus.textContent = message;
    pythonEngineStatus.dataset.state = state;
    compilerRunHint.textContent = state === "ready" ? "Ready to run" : message;
  }

  function startPythonEngine() {
    if (pythonWorker || pythonWorkerReady) return;
    if (!("Worker" in window)) {
      setPythonEngineStatus("This browser does not support Web Workers", "error");
      return;
    }
    setPythonEngineStatus("Loading Python runtime…", "loading");
    pythonProgramOutput.textContent = "Preparing Python. The first load downloads the runtime and may take a little longer.";
    try {
      pythonWorker = new Worker("python-worker.js");
      pythonWorker.onmessage = event => {
        const message = event.data || {};
        if (message.type === "ready") {
          pythonWorkerReady = true;
          runPythonCodeButton.disabled = false;
          setPythonEngineStatus("Python ready", "ready");
          pythonProgramOutput.textContent = "Python is ready. BYTE is waiting for your solution.";
          return;
        }
        if (message.type === "load-error") {
          setPythonEngineStatus("Could not load Python runtime", "error");
          pythonProgramOutput.textContent = message.error || "The Python runtime could not be downloaded. Check your connection and try again.";
          pythonWorker?.terminate();
          pythonWorker = null;
          pythonWorkerReady = false;
          return;
        }
        if (message.type === "test-results") {
          window.clearTimeout(pythonRunTimer);
          pythonRunTimer = null;
          runPythonCodeButton.disabled = false;
          const results = Array.isArray(message.results) ? message.results : [];
          const validationIssues = Array.isArray(message.validationIssues) ? message.validationIssues : [];
          const validationPassed = validationIssues.length === 0;
          const formatValue = value => value === "" ? "(no output)" : String(value);
          const sections = ["CODE STRUCTURE CHECK · " + (validationPassed ? "PASS" : "NEEDS WORK")];
          if (validationPassed) sections.push("Required variables, functions and Python structures were found.");
          else validationIssues.forEach(issue => sections.push("• " + issue));
          sections.push("");
          results.forEach(result => {
            const status = result.error ? "ERROR" : (result.passed === null ? "MANUAL RUN" : (result.passed ? "PASS" : "FAIL"));
            const lines = ["[" + status + "] " + result.name];
            if (result.stdin) lines.push("Input: " + result.stdin.replace(/\n/g, " ↵ "));
            if (result.expectedOutput !== null && result.expectedOutput !== undefined) lines.push("Expected: " + formatValue(result.expectedOutput));
            lines.push("Your output: " + formatValue(result.stdout));
            if (result.error) lines.push("Error: " + result.error);
            sections.push(lines.join("\n"));
          });
          pythonProgramOutput.textContent = sections.join("\n") || "The runner returned no test results.";
          compilerExecutionTime.textContent = Number.isFinite(message.elapsed) ? message.elapsed + " ms" : "";
          if (message.manual) {
            compilerRunHint.textContent = "Manual run complete";
            compilerJudgeFeedback.textContent = validationPassed
              ? "Your program ran with custom input. This run is not scored; clear Custom input and run again to submit all official tests."
              : "Your program ran, but BYTE found missing code requirements. Review the structure check above.";
            compilerJudgeFeedback.dataset.state = validationPassed ? "idle" : "fail";
            return;
          }

          const hasError = results.some(result => Boolean(result.error));
          const currentMission = activePythonMission;
          const passedCount = results.filter(result => result.passed === true).length;
          const totalCount = (currentMission.data.tests || []).length;
          const allPassed = !hasError && validationPassed && passedCount === totalCount && results.length === totalCount && totalCount > 0;
          compilerRunHint.textContent = passedCount + " / " + totalCount + " tests passed";
          compilerJudgeFeedback.textContent = allPassed
            ? "✓ All test cases and code-structure checks passed. " + (currentMission.type === "practice" ? "Checkpoint cleared!" : "Level cleared!")
            : (hasError
              ? "Python raised an error. Read the terminal message, correct your code, and run the tests again."
              : (!validationPassed
                ? "The sample output may look right, but BYTE found that your code is missing a required variable, function or programming structure."
                : passedCount + " of " + totalCount + " tests passed. Read the failed cases and try again."));
          compilerJudgeFeedback.dataset.state = allPassed ? "pass" : "fail";
          const missionTitle = currentMission.data.challengeTitle || currentMission.data.title;
          rememberTrackerAttempt(missionTitle, passedCount, totalCount, validationIssues);

          if (allPassed) {
            if (currentMission.type === "practice") {
              const key = getPracticeStepKey(currentMission.levelNumber, currentMission.stepNumber);
              if (!completedPythonSteps.includes(key)) {
                completedPythonSteps.push(key);
                try { localStorage.setItem(PYTHON_STEPS_STORAGE_KEY, JSON.stringify(completedPythonSteps)); } catch { /* session progress remains */ }
              }
              const progress = getPracticeProgress(currentMission.levelNumber);
              byId("levelPanelNote").textContent = progress.done === progress.total
                ? "All eight practice steps are clear. The next level is now unlocked!"
                : "Checkpoint cleared. " + (progress.total - progress.done) + " practice steps remain before the next level.";
            } else if (!completedPythonLevels.includes(currentMission.levelNumber)) {
              completedPythonLevels.push(currentMission.levelNumber);
              completedPythonLevels.sort((a, b) => a - b);
              try { localStorage.setItem(PYTHON_LEVELS_STORAGE_KEY, JSON.stringify(completedPythonLevels)); } catch { /* session progress remains */ }
              byId("levelPanelNote").textContent = "Concept mission cleared. Your eight practice checkpoints are now available.";
            }
            refreshPythonLevelProgress();
          }
        }
      };
      pythonWorker.onerror = event => {
        window.clearTimeout(pythonRunTimer);
        runPythonCodeButton.disabled = false;
        setPythonEngineStatus("Python worker error", "error");
        pythonProgramOutput.textContent = event.message || "The Python worker stopped unexpectedly.";
        pythonWorker?.terminate();
        pythonWorker = null;
        pythonWorkerReady = false;
      };
      pythonWorker.postMessage({ type: "init" });
    } catch (error) {
      setPythonEngineStatus("Could not start Python runtime", "error");
      pythonProgramOutput.textContent = String(error);
    }
  }

  byId("closePythonCompiler").addEventListener("click", () => pythonCompilerDialog.close());
  pythonCompilerDialog.addEventListener("click", event => {
    if (event.target === pythonCompilerDialog) pythonCompilerDialog.close();
  });
  byId("resetPythonCode").addEventListener("click", () => {
    pythonCodeEditor.value = "";
    pythonProgramInput.value = "";
    pythonProgramOutput.textContent = "Editor cleared. BYTE is ready for another attempt.";
    compilerJudgeFeedback.textContent = "Write your solution and run the official tests.";
    compilerJudgeFeedback.dataset.state = "idle";
    compilerExecutionTime.textContent = "";
  });
  runPythonCodeButton.addEventListener("click", () => {
    if (!pythonWorker || !pythonWorkerReady || runPythonCodeButton.disabled) return;
    const source = pythonCodeEditor.value.trim();
    if (!source) {
      pythonProgramOutput.textContent = "No code to run. Write your Python solution in the editor first.";
      compilerJudgeFeedback.textContent = "The editor is empty. BYTE is waiting for your code.";
      compilerJudgeFeedback.dataset.state = "fail";
      return;
    }
    const customInput = pythonProgramInput.value;
    const manual = customInput.length > 0;
    const tests = manual
      ? [{ name: "Custom input", stdin: customInput, expectedOutput: null, manual: true }]
      : activePythonMission.data.tests;
    const requirements = activePythonMission.data.requirements || [];
    runPythonCodeButton.disabled = true;
    pythonProgramOutput.textContent = manual
      ? "Running your code with custom input…"
      : "Running your code against " + tests.length + " test cases and checking its Python structure…";
    compilerRunHint.textContent = "Executing tests…";
    compilerExecutionTime.textContent = "";
    pythonWorker.postMessage({ type: "run-tests", code: source, tests, requirements, manual });
    pythonRunTimer = window.setTimeout(() => {
      pythonWorker?.terminate();
      pythonWorker = null;
      pythonWorkerReady = false;
      runPythonCodeButton.disabled = true;
      setPythonEngineStatus("Execution timed out", "error");
      pythonProgramOutput.textContent = "Execution stopped after 30 seconds. Check for an accidental infinite loop. Reopen Code Lab to restart Python.";
      compilerExecutionTime.textContent = "30,000 ms limit";
    }, 30000);
  });


  // First-visit story entry and Learn / Practise gateway.
  const INTRO_SEEN_KEY = "bytequest-intro-seen-v1";
  const INTRO_ARTWORK_URL = "assets/Frog Knight Enters the Code Realm.png";
  const introScreen = byId("introScreen");
  const adventurePicker = byId("adventurePicker");
  const introArtwork = byId("introArtwork");
  const pickerBackdrop = byId("pickerBackdrop");
  let selectedMode = "";
  let selectedLanguage = "";

  function rememberIntroSeen() {
    try { localStorage.setItem(INTRO_SEEN_KEY, "1"); } catch { /* storage is optional */ }
  }

  function prepareIntroArtwork() {
    // The exact approved first illustration is expected at this repo path.
    introArtwork.src = INTRO_ARTWORK_URL;
    pickerBackdrop.style.backgroundImage = `url("${INTRO_ARTWORK_URL}")`;
  }

  introArtwork.addEventListener("error", () => {
    byId("introArtworkFallback").hidden = false;
    introArtwork.hidden = true;
  });

  function showIntro() {
    adventurePicker.hidden = true;
    introScreen.hidden = false;
    document.body.classList.add("world-transition-active");
    prepareIntroArtwork();
  }

  function showAdventurePicker() {
    rememberIntroSeen();
    introScreen.hidden = true;
    adventurePicker.hidden = false;
    document.body.classList.add("world-transition-active");
    prepareIntroArtwork();
  }

  function closeAdventurePicker() {
    showIntro();
    rememberIntroSeen();
  }

  function updatePickerContinue() {
    byId("continueAdventureButton").disabled = !(selectedMode && selectedLanguage);
    byId("pickerFeedback").textContent = selectedMode && selectedLanguage
      ? `${selectedMode === "learn" ? "Learn" : "Practise"} ${selectedLanguage === "html-css" ? "HTML & CSS" : selectedLanguage} — your adventure is ready.`
      : "Choose a goal and language to continue.";
  }

  document.querySelectorAll("[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
      selectedMode = button.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach(option => {
        const active = option === button;
        option.setAttribute("aria-pressed", String(active));
        option.classList.toggle("is-selected", active);
      });
      updatePickerContinue();
    });
  });

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => {
      selectedLanguage = button.dataset.language;
      document.querySelectorAll("[data-language]").forEach(option => {
        const active = option === button;
        option.setAttribute("aria-pressed", String(active));
        option.classList.toggle("is-selected", active);
      });
      updatePickerContinue();
    });
  });

  byId("journeysNavButton").addEventListener("click", () => {
    startBackgroundMusic();
    // Re-open the world chooser at any time without replaying the cinematic.
    try { selectedMode = localStorage.getItem("bytequest-selected-mode-v1") || ""; selectedLanguage = localStorage.getItem("bytequest-selected-language-v1") || ""; } catch { selectedMode = ""; selectedLanguage = ""; }
    document.querySelectorAll("[data-mode]").forEach(option => { const active = option.dataset.mode === selectedMode; option.setAttribute("aria-pressed", String(active)); option.classList.toggle("is-selected", active); });
    document.querySelectorAll("[data-language]").forEach(option => { const active = option.dataset.language === selectedLanguage; option.setAttribute("aria-pressed", String(active)); option.classList.toggle("is-selected", active); });
    updatePickerContinue();
    showAdventurePicker();
  });

  byId("enterRealmButton").addEventListener("click", () => { startBackgroundMusic(); showAdventurePicker(); });
  byId("skipIntroButton").addEventListener("click", () => { startBackgroundMusic(); showAdventurePicker(); });
  byId("closePickerButton").addEventListener("click", closeAdventurePicker);
  byId("maybeLaterButton").addEventListener("click", closeAdventurePicker);

  byId("continueAdventureButton").addEventListener("click", () => {
    startBackgroundMusic();
    if (!selectedMode || !selectedLanguage) return;

    try {
      localStorage.setItem("bytequest-selected-mode-v1", selectedMode);
      localStorage.setItem("bytequest-selected-language-v1", selectedLanguage);
    } catch { /* selection still works for this visit */ }

    if (selectedLanguage !== "python") {
      const names = { javascript: "JavaScript Jungle", "html-css": "HTML & CSS worlds", java: "Java Empire" };
      byId("pickerFeedback").textContent = `${names[selectedLanguage]} is coming soon. Python Peaks is the first playable world we're building.`;
      return;
    }

    adventurePicker.hidden = true;
    document.body.classList.remove("world-transition-active");
    enterPythonPeaks();
  });

  byId("replayIntroButton").addEventListener("click", () => {
    byId("profileMenu").hidden = true;
    byId("profileButton").setAttribute("aria-expanded", "false");
    showIntro();
  });

  // Always start with the opening scene. The journey selector is opened
  // only by Enter the Realm / Skip Intro / My Journeys, never automatically.
  showIntro();

  updateProgressUI();
  showChallenge("loop", false);
})();