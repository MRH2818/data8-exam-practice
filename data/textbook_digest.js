// Auto-extracted from https://inferentialthinking.com/ via tools/download_textbook.py
window.DATA8_TEXTBOOK_DIGEST = {
  "1": {
    "num": "1",
    "title": "What is Data Science?",
    "url": "https://inferentialthinking.com/chapters/01/what-is-data-science",
    "sections": [
      {
        "num": "1.1",
        "title": "Introduction",
        "url": "https://inferentialthinking.com/chapters/01/1/intro",
        "summary": [
          "Downloads Download 1.1 Introduction Data are descriptions of the world around us, collected through observation and stored on computers. Computers enable us to infer properties of the world from these descriptions. Data science is the discipline of drawing conclusions from data using computation. There are three core aspects of effective data analysis: exploration, prediction, and inference. This text develops a consistent approach to all three, introducing statistical ideas and fundamental ideas in computer science concurrently. We focus on a minimal set of core techniques that can be applied to a vast range of real-world applications. A foundation in data science requires not only understanding statistical and computational techniques, but also recognizing how they apply to real scenarios.",
          "For whatever aspect of the world we wish to study—whether it’s the Earth’s weather, the world’s markets, political polls, or the human mind—data we collect typically offer an incomplete description of the subject at hand. A central challenge of data science is to make reliable conclusions using this partial information.",
          "In this endeavor, we will combine two essential tools: computation and randomization. For example, we may want to understand climate change trends using temperature observations. Computers will allow us to use all available information to draw conclusions. Rather than focusing only on the average temperature of a region, we will consider the whole range of temperatures together to construct a more nuanced analysis. Randomness will allow us to consider the many different ways in which incomplete information might be completed. Rather than assuming that temperatures vary in a particular way, we will learn to use randomness as a way to imagine many possible scenarios that are all consistent with the data we observe."
        ],
        "codeExamples": []
      },
      {
        "num": "1.2",
        "title": "Why Data Science?",
        "url": "https://inferentialthinking.com/chapters/01/2/why-data-science",
        "summary": [
          "Downloads Download 1.2 Why Data Science? Most important decisions are made with only partial information and uncertain outcomes. However, the degree of uncertainty for many decisions can be reduced sharply by access to large data sets and the computational tools required to analyze them effectively. Data-driven decision making has already transformed a tremendous breadth of industries, including finance, advertising, manufacturing, and real estate. At the same time, a wide range of academic disciplines are evolving rapidly to incorporate large-scale data analysis into their theory and practice.",
          "Studying data science enables individuals to bring these techniques to bear on their work, their scientific endeavors, and their personal decisions. Critical thinking has long been a hallmark of a rigorous education, but critiques are often most effective when supported by data. A critical analysis of any aspect of the world, may it be business or social science, involves inductive reasoning; conclusions can rarely be proven outright, but only supported by the available evidence. Data science provides the means to make precise, reliable, and quantitative arguments about any set of observations. With unprecedented access to information and computing, critical thinking about any aspect of the world that can be measured would be incomplete without effective inferential techniques.",
          "The world has too many unanswered questions and difficult challenges to leave this critical reasoning to only a few specialists. All educated members of society can build the capacity to reason about data. The tools, techniques, and data sets are all readily available; this text aims to make them accessible to everyone."
        ],
        "codeExamples": []
      },
      {
        "num": "1.3",
        "title": "Plotting the Classics",
        "url": "https://inferentialthinking.com/chapters/01/3/plotting-the-classics",
        "summary": [
          "Downloads Download 1.3 Plotting the Classics from datascience import * from datascience.predicates import are path_data = '../../../../data/' import numpy as np import matplotlib matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import warnings warnings.simplefilter(action=\"ignore\", category=FutureWarning) from urllib.request import urlopen import re def read_url(url): return re.sub('\\\\s+', ' ', urlopen(url).read().decode()) In this example, we will explore statistics for two classic novels: The Adventures of Huckleberry Finn by Mark Twain, and Little Women by Louisa May Alcott. The text of any book can be read by a computer at great speed. Books published before 1923 are currently in the public domain , meaning that everyone has the right to copy or use the text in any way. Project Gutenberg is a website that publishes public domain books online. Using Python, we can load the text of these books directly from the web.",
          "This example is meant to illustrate some of the broad themes of this text. Don’t worry if the details of the program don’t yet make sense. Instead, focus on interpreting the images generated below. Later sections of the text will describe most of the features of the Python programming language used below.",
          "First, we read the text of both books into lists of chapters, called huck_finn_chapters and little_women_chapters . In Python, a name cannot contain any spaces, and so we will often use an underscore _ to stand in for a space. The = in the lines below give a name on the left to the result of some computation described on the right. A uniform resource locator or URL is an address on the Internet for some content; in this case, the text of a book. The # symbol starts a comment, which is ignored by the computer but helpful for people reading the code."
        ],
        "codeExamples": [
          "from datascience import *\nfrom datascience.predicates import are\npath_data = '../../../../data/'\nimport numpy as np\nimport matplotlib\nmatplotlib.use('Agg')\n%matplotlib inline\nimport matplotlib.pyplot as plots\nplots.style.use('fivethirtyeight')\nimport warnings\nwarnings.simplefilter(action=\"ignore\", category=FutureWarning)\n\nfrom urllib.request import urlopen \nimport re\ndef read_url(url): \n    return re.sub('\\\\s+', ' ', urlopen(url).read().decode())",
          "# Display the chapters of Huckleberry Finn in a table.\n\nTable().with_column('Chapters', huck_finn_chapters)"
        ]
      }
    ]
  },
  "2": {
    "num": "2",
    "title": "Causality and Experiments",
    "url": "https://inferentialthinking.com/chapters/02/causality-and-experiments",
    "sections": [
      {
        "num": "2.1",
        "title": "John Snow and the Broad Street Pump",
        "url": "https://inferentialthinking.com/chapters/02/1/observation-and-visualization-john-snow-and-the-br",
        "summary": [
          "Downloads Download 2.1 Observation and Visualization: John Snow and the Broad Street Pump One of the most powerful examples of astute observation eventually leading to the establishment of causality dates back more than 150 years. To get your mind into the right timeframe, try to imagine London in the 1850’s. It was the world’s wealthiest city but many of its people were desperately poor. Charles Dickens, then at the height of his fame, was writing about their plight. Disease was rife in the poorer parts of the city, and cholera was among the most feared. It was not yet known that germs cause disease; the leading theory was that “miasmas” were the main culprit. Miasmas manifested themselves as bad smells, and were thought to be invisible poisonous particles arising out of decaying matter. Parts of London did smell very bad, especially in hot weather. To protect themselves against infection, those who could afford to held sweet-smelling things to their noses.",
          "For several years, a doctor by the name of John Snow had been following the devastating waves of cholera that hit England from time to time. The disease arrived suddenly and was almost immediately deadly: people died within a day or two of contracting it, hundreds could die in a week, and the total death toll in a single wave could reach tens of thousands. Snow was skeptical of the miasma theory. He had noticed that while entire households were wiped out by cholera, the people in neighboring houses sometimes remained completely unaffected. As they were breathing the same air—and miasmas—as their neighbors, there was no compelling association between bad smells and the incidence of cholera.",
          "Snow had also noticed that the onset of the disease almost always involved vomiting and diarrhea. He therefore believed that the infection was carried by something people ate or drank, not by the air that they breathed. His prime suspect was water contaminated by sewage."
        ],
        "codeExamples": []
      },
      {
        "num": "2.2",
        "title": "Snow’s “Grand Experiment”",
        "url": "https://inferentialthinking.com/chapters/02/2/snow-s-grand-experiment",
        "summary": [
          "Downloads Download 2.2 Snow’s “Grand Experiment” Encouraged by what he had learned in Soho, Snow completed a more thorough analysis. For some time, he had been gathering data on cholera deaths in an area of London that was served by two water companies. The Lambeth water company drew its water upriver from where sewage was discharged into the River Thames. Its water was relatively clean. But the Southwark and Vauxhall (S&V) company drew its water below the sewage discharge, and thus its supply was contaminated.",
          "The map below shows the areas served by the two companies. Snow honed in on the region where the two service areas overlap.",
          "Snow noticed that there was no systematic difference between the people who were supplied by S&V and those supplied by Lambeth. “Each company supplies both rich and poor, both large houses and small; there is no difference either in the condition or occupation of the persons receiving the water of the different Companies … there is no difference whatever in the houses or the people receiving the supply of the two Water Companies, or in any of the physical conditions with which they are surrounded …”"
        ],
        "codeExamples": []
      },
      {
        "num": "2.3",
        "title": "Establishing Causality",
        "url": "https://inferentialthinking.com/chapters/02/3/establishing-causality",
        "summary": [
          "Downloads Download 2.3 Establishing Causality In the language developed earlier in the section, you can think of the people in the S&V houses as the treatment group, and those in the Lambeth houses as the control group. A crucial element in Snow’s analysis was that the people in the two groups were comparable to each other, apart from the treatment.",
          "In order to establish whether it was the water supply that was causing cholera, Snow had to compare two groups that were similar to each other in all but one aspect—their water supply. Only then would he be able to ascribe the differences in their outcomes to the water supply. If the two groups had been different in some other way as well, it would have been difficult to point the finger at the water supply as the source of the disease. For example, if the treatment group consisted of factory workers and the control group did not, then differences between the outcomes in the two groups could have been due to the water supply, or to factory work, or both. The final picture would have been much more fuzzy.",
          "Snow’s brilliance lay in identifying two groups that would make his comparison clear. He had set out to establish a causal relation between contaminated water and cholera infection, and to a great extent he succeeded, even though the miasmatists ignored and even ridiculed him. Of course, Snow did not understand the detailed mechanism by which humans contract cholera. That discovery was made in 1883, when the German scientist Robert Koch isolated the Vibrio cholerae , the bacterium that enters the human small intestine and causes cholera."
        ],
        "codeExamples": []
      },
      {
        "num": "2.4",
        "title": "Randomization",
        "url": "https://inferentialthinking.com/chapters/02/4/randomization",
        "summary": [
          "Downloads Download 2.4 Randomization An excellent way to avoid confounding is to assign individuals to the treatment and control groups at random , and then administer the treatment to those who were assigned to the treatment group. Randomization keeps the two groups similar apart from the treatment.",
          "If you are able to randomize individuals into the treatment and control groups, you are running a randomized controlled experiment , also known as a randomized controlled trial (RCT). Sometimes, people’s responses in an experiment are influenced by their knowing which group they are in. So you might want to run a blind experiment in which individuals do not know whether they are in the treatment group or the control group. To make this work, you will have to give the control group a placebo , which is something that looks exactly like the treatment but in fact has no effect.",
          "Randomized controlled experiments have long been a gold standard in the medical field, for example in establishing whether a new drug works. They are also becoming more commonly used in other fields such as economics."
        ],
        "codeExamples": []
      },
      {
        "num": "2.5",
        "title": "Endnote",
        "url": "https://inferentialthinking.com/chapters/02/5/endnote",
        "summary": [
          "Downloads Download 2.5 Endnote 2.5.1 Terminology and Further Reading ¶ Terminology in this chapter",
          "John Snow is sometimes called the father of epidemiology, but he was an anesthesiologist by profession. One of his patients was Queen Victoria, who was an early recipient of anesthetics during childbirth.",
          "Florence Nightingale, the originator of modern nursing practices and famous for her work in the Crimean War, was a die-hard miasmatist. She had no time for theories about contagion and germs, and was not one for mincing her words. “There is no end to the absurdities connected with this doctrine,” she said. “Suffice it to say that in the ordinary sense of the word, there is no proof such as would be admitted in any scientific enquiry that there is any such thing as contagion.”"
        ],
        "codeExamples": []
      }
    ]
  },
  "3": {
    "num": "3",
    "title": "Programming in Python",
    "url": "https://inferentialthinking.com/chapters/03/programming-in-python",
    "sections": [
      {
        "num": "3.1",
        "title": "Expressions",
        "url": "https://inferentialthinking.com/chapters/03/1/expressions",
        "summary": [
          "Downloads Download 3.1 Expressions Programming languages are much simpler than human languages. Nonetheless, there are some rules of grammar to learn in any language, and that is where we will begin. In this text, we will use the Python programming language. Learning the grammar rules is essential, and the same rules used in the most basic programs are also central to more sophisticated programs.",
          "Programs are made up of expressions , which describe to the computer how to combine pieces of data. For example, a multiplication expression consists of a * symbol between two numerical expressions. Expressions, such as 3 * 4 , are evaluated by the computer. The value (the result of evaluation ) of the last expression in each cell, 12 in this case, is displayed below the cell.",
          "3 * 4 12 The grammar rules of a programming language are rigid. In Python, the * symbol cannot appear twice in a row. The computer will not try to interpret an expression that differs from its prescribed expression structures. Instead, it will show a SyntaxError error. The Syntax of a language is its set of grammar rules, and a SyntaxError indicates that an expression structure doesn’t match any of the rules of the language."
        ],
        "codeExamples": []
      },
      {
        "num": "3.2",
        "title": "Names",
        "url": "https://inferentialthinking.com/chapters/03/2/names",
        "summary": [
          "Downloads Download 3.2 Names Names are given to values in Python using an assignment statement. In an assignment, a name is followed by = , which is followed by any expression. The value of the expression to the right of = is assigned to the name. Once a name has a value assigned to it, the value will be substituted for that name in future expressions.",
          "a = 10 b = 20 a + b 30 A previously assigned name can be used in the expression to the right of = .",
          "quarter = 1/4 half = 2 * quarter half 0.5 However, only the current value of an expression is assigned to a name. If that value changes later, names that were defined in terms of that value will not change automatically."
        ],
        "codeExamples": []
      },
      {
        "num": "3.3",
        "title": "Call Expressions",
        "url": "https://inferentialthinking.com/chapters/03/3/calls",
        "summary": [
          "Downloads Download 3.3 Call Expressions Call expressions invoke functions, which are named operations. The name of the function appears first, followed by expressions in parentheses.",
          "abs(-12) 12 round(5 - 1.3) 4 max(2, 2 + 3, 4) 5 In this last example, the max function is called on three arguments : 2, 5, and 4. The value of each expression within parentheses is passed to the function, and the function returns the final value of the full call expression. The max function can take any number of arguments and returns the maximum.",
          "A few functions are available by default, such as abs and round , but most functions that are built into the Python language are stored in a collection of functions called a module . An import statement is used to provide access to a module, such as math or operator ."
        ],
        "codeExamples": []
      },
      {
        "num": "3.4",
        "title": "Introduction to Tables",
        "url": "https://inferentialthinking.com/chapters/03/4/introduction-to-tables",
        "summary": [
          "Downloads Download 3.4 Introduction to Tables from datascience import * path_data = '../../../assets/data/' import numpy as np %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') cones = Table.read_table(path_data + 'cones.csv') nba = Table.read_table(path_data + 'nba_salaries.csv').relabeled(3, 'SALARY') movies = Table.read_table(path_data + 'movies_by_year.csv') We can now apply Python to analyze data. We will work with data stored in Table structures.",
          "Tables are a fundamental way of representing data sets. A table can be viewed in two ways:",
          "a sequence of named columns that each describe a single attribute of all entries in a data set, or"
        ],
        "codeExamples": [
          "from datascience import *\npath_data = '../../../assets/data/'\nimport numpy as np\n%matplotlib inline\nimport matplotlib.pyplot as plots\nplots.style.use('fivethirtyeight')\n\ncones = Table.read_table(path_data + 'cones.csv')\nnba = Table.read_table(path_data + 'nba_salaries.csv').relabeled(3, 'SALARY')\nmovies = Table.read_table(path_data + 'movies_by_year.csv')"
        ]
      }
    ]
  },
  "4": {
    "num": "4",
    "title": "Data Types",
    "url": "https://inferentialthinking.com/chapters/04/data-types",
    "sections": [
      {
        "num": "4.1",
        "title": "Numbers",
        "url": "https://inferentialthinking.com/chapters/04/1/numbers",
        "summary": [
          "Downloads Download 4.1 Numbers Computers are designed to perform numerical calculations, but there are some important details about working with numbers that every programmer working with quantitative data should know. Python (like most other programming languages) distinguishes between two different types of numbers:",
          "Integers are called int values in the Python language. They can only represent whole numbers (negative, zero, or positive) that don’t have a fractional component",
          "Real numbers are called float values (or floating point values ) in the Python language. They can represent whole or fractional numbers but have some limitations."
        ],
        "codeExamples": []
      },
      {
        "num": "4.2",
        "title": "Strings",
        "url": "https://inferentialthinking.com/chapters/04/2/strings",
        "summary": [
          "Downloads Download 4.2 Strings Much of the world’s data is text, and a piece of text represented in a computer is called a string . A string can represent a word, a sentence, or even the contents of every book in a library. Since text can include numbers (like this: 5) or truth values (True), a string can also describe those things.",
          "The meaning of an expression depends both upon its structure and the types of values that are being combined. So, for instance, adding two strings together produces another string. This expression is still an addition expression, but it is combining a different type of value.",
          "\"data\" + \"science\" 'datascience' Addition is completely literal; it combines these two strings together without regard for their contents. It doesn’t add a space because these are different words; that’s up to the programmer (you) to specify."
        ],
        "codeExamples": []
      },
      {
        "num": "4.3",
        "title": "Comparisons",
        "url": "https://inferentialthinking.com/chapters/04/3/comparison",
        "summary": [
          "Downloads Download 4.3 Comparisons Boolean values most often arise from comparison operators. Python includes a variety of operators that compare values. For example, 3 is larger than 1 + 1 .",
          "3 > 1 + 1 True The value True indicates that the comparison is valid; Python has confirmed this simple fact about the relationship between 3 and 1+1 . The full set of common comparison operators are listed below.",
          "An expression can contain multiple comparisons, and they all must hold in order for the whole expression to be True . For example, we can express that 1+1 is between 1 and 3 using the following expression."
        ],
        "codeExamples": []
      }
    ]
  },
  "5": {
    "num": "5",
    "title": "Sequences",
    "url": "https://inferentialthinking.com/chapters/05/sequences",
    "sections": [
      {
        "num": "5.1",
        "title": "Arrays",
        "url": "https://inferentialthinking.com/chapters/05/1/arrays",
        "summary": [
          "Downloads Download 5.1 Arrays from datascience import * path_data = '../../../assets/data/' While there are many kinds of collections in Python, we will work primarily with arrays in this class. We’ve already seen that the make_array function can be used to create arrays of numbers.",
          "Arrays can also contain strings or other types of values, but a single array can only contain a single kind of data. (It usually doesn’t make sense to group together unlike data anyway.) For example:",
          "english_parts_of_speech = make_array(\"noun\", \"pronoun\", \"verb\", \"adverb\", \"adjective\", \"conjunction\", \"preposition\", \"interjection\") english_parts_of_speech array(['noun', 'pronoun', 'verb', 'adverb', 'adjective', 'conjunction', 'preposition', 'interjection'], dtype='<U12') Returning to the temperature data, we create arrays of average daily high temperatures for the decades surrounding 1850, 1900, 1950, and 2000."
        ],
        "codeExamples": [
          "english_parts_of_speech = make_array(\"noun\", \"pronoun\", \"verb\", \"adverb\", \"adjective\", \"conjunction\", \"preposition\", \"interjection\")\nenglish_parts_of_speech",
          "baseline_high = 14.48\nhighs = make_array(baseline_high - 0.880, \n                   baseline_high - 0.093,\n                   baseline_high + 0.105, \n                   baseline_high + 0.684)\nhighs"
        ]
      },
      {
        "num": "5.2",
        "title": "Ranges",
        "url": "https://inferentialthinking.com/chapters/05/2/ranges",
        "summary": [
          "Downloads Download 5.2 Ranges A range is an array of numbers in increasing or decreasing order, each separated by a regular interval. Ranges are useful in a surprisingly large number of situations, so it’s worthwhile to learn about them.",
          "Ranges are defined using the np.arange function, which takes either one, two, or three arguments: a start, and end, and a ‘step’.",
          "If you pass one argument to np.arange , this becomes the end value, with start=0 , step=1 assumed. Two arguments give the start and end with step=1 assumed. Three arguments give the start , end and step explicitly."
        ],
        "codeExamples": [
          "np.arange(end): An array starting with 0 of increasing consecutive integers, stopping before end.",
          "np.arange(5)"
        ]
      },
      {
        "num": "5.3",
        "title": "More on Arrays",
        "url": "https://inferentialthinking.com/chapters/05/3/more-on-arrays",
        "summary": [
          "Downloads Download 5.3 More on Arrays It’s often necessary to compute something that involves data from more than one array. If two arrays are of the same size, Python makes it easy to do calculations involving both arrays.",
          "For our first example, we return once more to the temperature data. This time, we create arrays of average daily high and low temperatures for the decades surrounding 1850, 1900, 1950, and 2000.",
          "from datascience import * import numpy as np path_data = '../../../assets/data/' baseline_high = 14.48 highs = make_array(baseline_high - 0.880, baseline_high - 0.093, baseline_high + 0.105, baseline_high + 0.684) highs array([13.6 , 14.387, 14.585, 15.164]) baseline_low = 3.00 lows = make_array(baseline_low - 0.872, baseline_low - 0.629, baseline_low - 0.126, baseline_low + 0.728) lows array([2.128, 2.371, 2.874, 3.728]) Suppose we’d like to compute the average daily range of temperatures for each decade. That is, we want to subtract the average daily high in the 1850s from the average daily low in the 1850s, and the same for each other decade."
        ],
        "codeExamples": [
          "baseline_high = 14.48\nhighs = make_array(baseline_high - 0.880, \n                   baseline_high - 0.093,\n                   baseline_high + 0.105, \n                   baseline_high + 0.684)\nhighs",
          "baseline_low = 3.00\nlows = make_array(baseline_low - 0.872, baseline_low - 0.629,\n                  baseline_low - 0.126, baseline_low + 0.728)\nlows"
        ]
      }
    ]
  },
  "6": {
    "num": "6",
    "title": "Tables",
    "url": "https://inferentialthinking.com/chapters/06/tables",
    "sections": [
      {
        "num": "6.1",
        "title": "Sorting Rows",
        "url": "https://inferentialthinking.com/chapters/06/1/sorting-rows",
        "summary": [
          "Downloads Download 6.1 Sorting Rows “The NBA is the highest paying professional sports league in the world,” reported CNN in March 2016. The table nba_salaries contains the salaries of all National Basketball Association players in 2015-2016.",
          "Each row represents one player. The columns are:",
          "The code for the positions is PG (Point Guard), SG (Shooting Guard), PF (Power Forward), SF (Small Forward), and C (Center). But what follows doesn’t involve details about how basketball is played."
        ],
        "codeExamples": [
          "from datascience import *\nimport numpy as np\npath_data = '../../../assets/data/'\nnp.set_printoptions(threshold=50)",
          "# This table can be found online: https://www.statcrunch.com/app/index.php?dataid=1843341\nnba_salaries = Table.read_table(path_data + 'nba_salaries.csv')\nnba_salaries"
        ]
      },
      {
        "num": "6.2",
        "title": "Selecting Rows",
        "url": "https://inferentialthinking.com/chapters/06/2/selecting-rows",
        "summary": [
          "Downloads Download 6.2 Selecting Rows Often, we would like to extract just those rows that correspond to entries with a particular feature. For example, we might want only the rows corresponding to the Warriors, or to players who earned more than $ 10 \\$10 $10 million. Or we might just want the top five earners.",
          "from datascience import * import numpy as np path_data = '../../../assets/data/' np.set_printoptions(threshold=50) nba_salaries = Table.read_table(path_data + 'nba_salaries.csv') nba = nba_salaries.relabeled(\"'15-'16 SALARY\", 'SALARY') 6.2.1 Specified Rows ¶ The Table method take does just that – it takes a specified set of rows. Its argument is a row index or array of indices, and it creates a new table consisting of only those rows.",
          "For example, if we wanted just the first row of nba , we could use take as follows."
        ],
        "codeExamples": [
          "from datascience import *\nimport numpy as np\npath_data = '../../../assets/data/'\nnp.set_printoptions(threshold=50)",
          "nba_salaries = Table.read_table(path_data + 'nba_salaries.csv')\nnba = nba_salaries.relabeled(\"'15-'16 SALARY\", 'SALARY')"
        ]
      },
      {
        "num": "6.3",
        "title": "Example: Population Trends",
        "url": "https://inferentialthinking.com/chapters/06/3/example-population-trends",
        "summary": [
          "Downloads Download 6.3 Example: Population Trends We are now ready to work with large tables of data. The file below contains “Annual Estimates of the Resident Population by Single Year of Age and Sex for the United States.” Notice that read_table can read data directly from a URL.",
          "from datascience import * import numpy as np path_data = '../../../assets/data/' np.set_printoptions(threshold=50) # As of August 2021, this census file is online here: data = 'http://www2.census.gov/programs-surveys/popest/technical-documentation/file-layouts/2010-2019/nc-est2019-agesex-res.csv' # A local copy can be accessed here in case census.gov moves the file: # data = path_data + 'nc-est2019-agesex-res.csv' full_census_table = Table.read_table(data) full_census_table Loading... Only the first 10 rows of the table are displayed. Later we will see how to display the entire table; however, this is typically not useful with large tables.",
          "A description of the table appears online."
        ],
        "codeExamples": [
          "from datascience import *\nimport numpy as np\npath_data = '../../../assets/data/'\nnp.set_printoptions(threshold=50)",
          "# As of August 2021, this census file is online here: \ndata = 'http://www2.census.gov/programs-surveys/popest/technical-documentation/file-layouts/2010-2019/nc-est2019-agesex-res.csv'\n\n# A local copy can be accessed here in case census.gov moves the file:\n# data = path_data + 'nc-est2019-agesex-res.csv'\n\nfull_census_table = Table.read_table(data)\nfull_census_table"
        ]
      },
      {
        "num": "6.4",
        "title": "Example: Sex Ratios",
        "url": "https://inferentialthinking.com/chapters/06/4/example-sex-ratios",
        "summary": [
          "Downloads Download 6.4 Example: Sex Ratios In this section we will continue using the us_pop table from the previous section. But this time we will focus on population trends in relation to the SEX column.",
          "from datascience import * import numpy as np path_data = '../../../assets/data/' import matplotlib matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') # As of August 2021, this census file is online here: data = 'http://www2.census.gov/programs-surveys/popest/technical-documentation/file-layouts/2010-2019/nc-est2019-agesex-res.csv' # A local copy can be accessed here in case census.gov moves the file: # data = path_data + 'nc-est2019-agesex-res.csv' full_census_table = Table.read_table(data) #full_census_table partial_census_table = full_census_table.select('SEX', 'AGE', 'POPESTIMATE2014', 'POPESTIMATE2019') #partial_census_table us_pop = partial_census_table.relabeled('POPESTIMATE2014', '2014').relabeled('POPESTIMATE2019', '2019') us_pop Loading... 6.4.1 The Code Used in the SEX Column ¶ The contents of the AGE , 2014 , and 2019 columns are straightforward to understand. The AGE column contains ages in completed years. The special value 999 represents the entire population regardless of age, and 100 represents “100 or more”. The 2014 and 2019 columns contain estimates of the US population in each of the two years.",
          "The SEX column, however, is more difficult to interpret."
        ],
        "codeExamples": [
          "# As of August 2021, this census file is online here: \ndata = 'http://www2.census.gov/programs-surveys/popest/technical-documentation/file-layouts/2010-2019/nc-est2019-agesex-res.csv'\n\n# A local copy can be accessed here in case census.gov moves the file:\n# data = path_data + 'nc-est2019-agesex-res.csv'\n\nfull_census_table = Table.read_table(data)\n#full_census_table\n\npartial_census_table = full_census_table.select('SEX', 'AGE', 'POPESTIMATE2014', 'POPESTIMATE2019')\n#partial_census_table\n\nus_pop = partial_census_table.relabeled('POPESTIMATE2014', '2014').relabeled('POPESTIMATE2019', '2019')",
          "ratios = Table().with_columns(\n    'AGE', females.column('AGE'),\n    '2019 F:M RATIO', females.column('2019')/males.column('2019')\n)\nratios"
        ]
      }
    ]
  },
  "7": {
    "num": "7",
    "title": "Visualization",
    "url": "https://inferentialthinking.com/chapters/07/visualization",
    "sections": [
      {
        "num": "7.1",
        "title": "Visualizing Categorical Distributions",
        "url": "https://inferentialthinking.com/chapters/07/1/visualizing-categorical-distributions",
        "summary": [
          "Downloads Download 7.1 Visualizing Categorical Distributions Data come in many forms that are not numerical. Data can be pieces of music, or places on a map. They can also be categories into which you can place individuals. Here are some examples of categorical variables.",
          "The individuals are cartons of ice-cream, and the variable is the flavor in the carton.",
          "The individuals are professional basketball players, and the variable is the player’s team."
        ],
        "codeExamples": [
          "from datascience import *\nimport matplotlib\npath_data = '../../../assets/data/'\nmatplotlib.use('Agg')\n%matplotlib inline\nimport matplotlib.pyplot as plots\nplots.style.use('fivethirtyeight')\nimport numpy as np\nnp.set_printoptions(threshold=50)",
          "icecream = Table().with_columns(\n    'Flavor', make_array('Chocolate', 'Strawberry', 'Vanilla'),\n    'Number of Cartons', make_array(16, 5, 9)\n)\nicecream"
        ]
      },
      {
        "num": "7.2",
        "title": "Visualizing Numerical Distributions",
        "url": "https://inferentialthinking.com/chapters/07/2/visualizing-numerical-distributions",
        "summary": [
          "Downloads Download 7.2 Visualizing Numerical Distributions Many of the variables that data scientists study are quantitative or numerical . Their values are numbers on which you can perform arithmetic. Examples that we have seen include the number of periods in chapters of a book, the amount of money made by movies, and the age of people in the United States.",
          "The values of a categorical variable can be given numerical codes, but that doesn’t make the variable quantitative. In the example in which we studied Census data broken down by age group, the categorial variable SEX had the numerical codes 1 for ‘Male,’ 2 for ‘Female,’ and 0 for the aggregate of both groups 1 and 2 . While 0, 1, and 2 are numbers, in this context it doesn’t make sense to subtract 1 from 2, or take the average of 0, 1, and 2, or perform other arithmetic on the three values. SEX is a categorical variable even though the values have been given a numerical code.",
          "from datascience import * import numpy as np path_data = '../../../assets/data/' %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') For our main example, we will return to a dataset that we studied when we were visualizing categorical data. It is the table top , which consists of data from U.S.A.'s top grossing movies of all time (as of 2017). For convenience, here is the description of the table again."
        ],
        "codeExamples": [
          "top = Table.read_table(path_data + 'top_movies_2017.csv')\n# Make the numbers in the Gross and Gross (Adjusted) columns look nicer:\ntop.set_format([2, 3], NumberFormatter)",
          "millions = top.select(0).with_columns('Adjusted Gross', \n                                     np.round(top.column(3)/1e6, 2))\nmillions"
        ]
      },
      {
        "num": "7.3",
        "title": "Overlaid Graphs",
        "url": "https://inferentialthinking.com/chapters/07/3/overlaid-graphs",
        "summary": [
          "Downloads Download 7.3 Overlaid Graphs In this chapter, we have learned how to visualize data by drawing graphs. A common use of such visualizations is to compare two datasets. In this section, we will see how to overlay plots, that is, draw them in a single graphic on a common pair of axes.",
          "For the overlay to make sense, the graphs that are being overlaid must represent the same variables and be measured in the same units.",
          "To draw overlaid graphs, the methods scatter , plot , and barh can all be called in the same way. For scatter and plot , one column must serve as the common horizontal axis for all the overlaid graphs. For barh , one column must serve as the common axis which is the set of categories. The general call looks like:"
        ],
        "codeExamples": [
          "sons_heights = Table.read_table(path_data + 'sons_heights.csv')\nsons_heights",
          "# Read the full Census table\ndata = 'http://www2.census.gov/programs-surveys/popest/technical-documentation/file-layouts/2010-2019/nc-est2019-agesex-res.csv'\nfull_census_table = Table.read_table(data)\n\n# Select columns from the full table and relabel some of them\npartial_census_table = full_census_table.select('SEX', 'AGE', 'POPESTIMATE2014', 'POPESTIMATE2019')\nus_pop = partial_census_table.relabeled('POPESTIMATE2014', '2014').relabeled('POPESTIMATE2019', '2019')\n\n# Access the rows corresponding to all children, ages 0-18\nchildren = us_pop.where('SEX', are.equal_to(0)).where('AGE', are.below(19)).drop('SEX')\nchildren.show()"
        ]
      }
    ]
  },
  "8": {
    "num": "8",
    "title": "Functions and Tables",
    "url": "https://inferentialthinking.com/chapters/08/functions-and-tables",
    "sections": [
      {
        "num": "8.1",
        "title": "Applying a Function to a Column",
        "url": "https://inferentialthinking.com/chapters/08/1/applying-a-function-to-a-column",
        "summary": [
          "Downloads Download 8.1 Applying a Function to a Column We have seen many examples of creating new columns of tables by applying functions to existing columns or to other arrays. All of those functions took arrays as their arguments. But frequently we will want to convert the entries in a column by a function that doesn’t take an array as its argument. For example, it might take just one number as its argument, as in the function cut_off_at_100 defined below.",
          "from datascience import * import matplotlib path_data = '../../../assets/data/' matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np def cut_off_at_100(x): \"\"\"The smaller of x and 100\"\"\" return min(x, 100) cut_off_at_100(17) 17 cut_off_at_100(117) 100 cut_off_at_100(100) 100 The function cut_off_at_100 simply returns its argument if the argument is less than or equal to 100. But if the argument is greater than 100, it returns 100.",
          "In our earlier examples using Census data, we saw that the variable AGE had a value 100 that meant “100 years old or older”. Cutting off ages at 100 in this manner is exactly what cut_off_at_100 does."
        ],
        "codeExamples": [
          "def cut_off_at_100(x):\n    \"\"\"The smaller of x and 100\"\"\"\n    return min(x, 100)",
          "ages = Table().with_columns(\n    'Person', make_array('A', 'B', 'C', 'D', 'E', 'F'),\n    'Age', make_array(17, 117, 52, 100, 6, 101)\n)\nages"
        ]
      },
      {
        "num": "8.2",
        "title": "Classifying by One Variable",
        "url": "https://inferentialthinking.com/chapters/08/2/classifying-by-one-variable",
        "summary": [
          "Downloads Download 8.2 Classifying by One Variable Data scientists often need to classify individuals into groups according to shared features, and then identify some characteristics of the groups. For example, in the example using Galton’s data on heights, we saw that it was useful to classify families according to the parents’ midparent heights, and then find the average height of the children in each group.",
          "This section is about classifying individuals into categories that are not numerical. We begin by recalling the basic use of group .",
          "from datascience import * path_data = '../../../assets/data/' import matplotlib matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np 8.2.1 Counting the Number in Each Category ¶ The group method with a single argument counts the number of rows for each category in a column. The result contains one row per unique value in the grouped column."
        ],
        "codeExamples": [
          "cones = Table().with_columns(\n    'Flavor', make_array('strawberry', 'chocolate', 'chocolate', 'strawberry', 'chocolate'),\n    'Price', make_array(3.55, 4.75, 6.55, 5.25, 5.25)\n)\ncones",
          "# For each distinct value in `Flavor, access all the rows\n# and create an array of `Price`\n\ncones_choc = cones.where('Flavor', are.equal_to('chocolate')).column('Price')\ncones_strawb = cones.where('Flavor', are.equal_to('strawberry')).column('Price')\n\n# Display the arrays in a table\n\ngrouped_cones = Table().with_columns(\n    'Flavor', make_array('chocolate', 'strawberry'),\n    'Array of All the Prices', make_array(cones_choc, cones_strawb)\n)\n\n# Append a column with the sum of the `Price` values in each array\n\nprice_totals = grouped_cones.with_column(\n    'Sum of the Array', make_array(sum(cones_choc), sum(cones_strawb))\n)\nprice_totals"
        ]
      },
      {
        "num": "8.3",
        "title": "Cross-Classifying by More than One Variable",
        "url": "https://inferentialthinking.com/chapters/08/3/cross-classifying-by-more-than-one-variable",
        "summary": [
          "Downloads Download 8.3 Cross-Classifying by More than One Variable When individuals have multiple features, there are many different ways to classify them. For example, if we have a population of college students for each of whom we have recorded a major and the number of years in college, then the students could be classified by major, or by year, or by a combination of major and year.",
          "The group method also allows us to classify individuals according to multiple variables. This is called cross-classifying .",
          "from datascience import * path_data = '../../../assets/data/' import numpy as np import matplotlib matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') 8.3.1 Two Variables: Counting the Number in Each Paired Category ¶ The table more_cones records the flavor, color, and price of six ice cream cones."
        ],
        "codeExamples": [
          "more_cones = Table().with_columns(\n    'Flavor', make_array('strawberry', 'chocolate', 'chocolate', 'strawberry', 'chocolate', 'bubblegum'),\n    'Color', make_array('pink', 'light brown', 'dark brown', 'pink', 'dark brown', 'pink'),\n    'Price', make_array(3.55, 4.75, 5.25, 5.25, 5.25, 4.75)\n)\n\nmore_cones",
          "full_table = Table.read_table(path_data + 'educ_inc.csv')\nca_2014 = full_table.where('Year', are.equal_to('1/1/14 0:00')).where('Age', are.not_equal_to('00 to 17'))\nca_2014"
        ]
      },
      {
        "num": "8.4",
        "title": "Joining Tables by Columns",
        "url": "https://inferentialthinking.com/chapters/08/4/joining-tables-by-columns",
        "summary": [
          "Downloads Download 8.4 Joining Tables by Columns Often, data about the same individuals is maintained in more than one table. For example, one university office might have data about each student’s time to completion of degree, while another has data about the student’s tuition and financial aid.",
          "To understand the students’ experience, it may be helpful to put the two datasets together. If the data are in two tables, each with one row per student, then we would want to put the columns together, making sure to match the rows so that each student’s information remains on a single row.",
          "Let us do this in the context of a simple example, and then use the method with a larger dataset."
        ],
        "codeExamples": [
          "cones = Table().with_columns(\n    'Flavor', make_array('strawberry', 'vanilla', 'chocolate', 'strawberry', 'chocolate'),\n    'Price', make_array(3.55, 4.75, 6.55, 5.25, 5.75)\n)\ncones",
          "ratings = Table().with_columns(\n    'Kind', make_array('strawberry', 'chocolate', 'vanilla'),\n    'Stars', make_array(2.5, 3.5, 4)\n)\nratings"
        ]
      },
      {
        "num": "8.5",
        "title": "Bike Sharing in the Bay Area",
        "url": "https://inferentialthinking.com/chapters/08/5/bike-sharing-in-the-bay-area",
        "summary": [
          "Downloads Download 8.5 Bike Sharing in the Bay Area We end this chapter by using all the methods we have learned to examine a new and large dataset. We will also introduce map_table , a powerful visualization tool.",
          "The Bay Area Bike Share service published a dataset describing every bicycle rental from September 2014 to August 2015 in their system. There were 354,152 rentals in all. The columns are:",
          "Name of the Start Station and code for Start Terminal"
        ],
        "codeExamples": [
          "from datascience import *\n%matplotlib inline\npath_data = '../../../assets/data/'\nimport matplotlib.pyplot as plt\nplt.style.use('fivethirtyeight')\nimport math\nfrom scipy import stats\nimport numpy as np\nimport warnings\nwarnings.simplefilter(action='ignore', category=np.VisibleDeprecationWarning)",
          "trips = Table.read_table(path_data + 'trip.csv')\ntrips"
        ]
      }
    ]
  },
  "9": {
    "num": "9",
    "title": "Randomness",
    "url": "https://inferentialthinking.com/chapters/09/randomness",
    "sections": [
      {
        "num": "9.1",
        "title": "Conditional Statements",
        "url": "https://inferentialthinking.com/chapters/09/1/conditional-statements",
        "summary": [
          "Downloads Download 9.1 Conditional Statements In many situations, actions and results depends on a specific set of conditions being satisfied. For example, individuals in randomized controlled trials receive the treatment if they have been assigned to the treatment group. A gambler makes money if she wins her bet.",
          "In this section we will learn how to describe such situations using code. A conditional statement is a multi-line statement that allows Python to choose among different alternatives based on the truth value of an expression. While conditional statements can appear anywhere, they appear most often within the body of a function in order to express alternative behavior depending on argument values.",
          "A conditional statement always begins with an if header, which is a single line followed by an indented body. The body is only executed if the expression directly following if (called the if expression ) evaluates to a true value. If the if expression evaluates to a false value, then the body of the if is skipped."
        ],
        "codeExamples": [
          "def sign(x):\n    \n    if x > 0:\n        return 'Positive'",
          "def sign(x):\n    \n    if x > 0:\n        return 'Positive'\n    \n    elif x < 0:\n        return 'Negative'"
        ]
      },
      {
        "num": "9.2",
        "title": "Iteration",
        "url": "https://inferentialthinking.com/chapters/09/2/iteration",
        "summary": [
          "Downloads Download 9.2 Iteration It is often the case in programming – especially when dealing with randomness – that we want to repeat a process multiple times. For example, recall the game of betting on one roll of a die with the following rules:",
          "If the die shows 1 or 2 spots, my net gain is -1 dollar.",
          "If the die shows 3 or 4 spots, my net gain is 0 dollars."
        ],
        "codeExamples": [
          "def bet_on_one_roll():\n    \"\"\"Returns my net gain on one bet\"\"\"\n    x = np.random.choice(np.arange(1, 7))  # roll a die once and record the number of spots\n    if x <= 2:\n        return -1\n    elif x <= 4:\n        return 0\n    elif x <= 6:\n        return 1",
          "for animal in make_array('cat', 'dog', 'rabbit'):\n    print(animal)"
        ]
      },
      {
        "num": "9.3",
        "title": "Simulation",
        "url": "https://inferentialthinking.com/chapters/09/3/simulation",
        "summary": [
          "Downloads Download 9.3 Simulation Simulation is the process of using a computer to mimic a physical experiment. In this class, those experiments will almost invariably involve chance.",
          "We have seen how to simulate the results of tosses of a coin. The steps in that simulation were examples of the steps that will constitute every simulation we do in this course. In this section we will set out those steps and follow them in examples.",
          "Decide which quantity you want to simulate. For example, you might decide that you want to simulate the outcomes of tosses of a coin. Each simulated value will be a Head or a Tail."
        ],
        "codeExamples": [
          "coin = make_array('Heads', 'Tails')",
          "ten_tosses = np.random.choice(coin, 10)\nten_tosses"
        ]
      },
      {
        "num": "9.4",
        "title": "The Monty Hall Problem",
        "url": "https://inferentialthinking.com/chapters/09/4/monty-hall-problem",
        "summary": [
          "Downloads Download 9.4 The Monty Hall Problem This problem has flummoxed many people over the years, mathematicians included . Let’s see if we can work it out by simulation.",
          "The setting is derived from a television game show called “Let’s Make a Deal”. Monty Hall hosted this show in the 1960’s, and it has since led to a number of spin-offs. An exciting part of the show was that while the contestants had the chance to win great prizes, they might instead end up with “zonks” that were less desirable. This is the basis for what is now known as the Monty Hall problem .",
          "The setting is a game show in which the contestant is faced with three closed doors. Behind one of the doors is a fancy car, and behind each of the other two there is a goat. The contestant doesn’t know where the car is, and has to attempt to find it under the following rules."
        ],
        "codeExamples": [
          "goats = make_array('first goat', 'second goat')",
          "def other_goat(x):\n    if x == 'first goat':\n        return 'second goat'\n    elif x == 'second goat':\n        return 'first goat'"
        ]
      },
      {
        "num": "9.5",
        "title": "Finding Probabilities",
        "url": "https://inferentialthinking.com/chapters/09/5/finding-probabilities",
        "summary": [
          "Downloads Download 9.5 Finding Probabilities Over the centuries, there has been considerable philosophical debate about what probabilities are. Some people think that probabilities are relative frequencies; others think they are long run relative frequencies; still others think that probabilities are a subjective measure of their own personal degree of uncertainty.",
          "In this course, most probabilities will be relative frequencies, though many will have subjective interpretations. Regardless, the ways in which probabilities are calculated and combined are consistent across the different interpretations.",
          "Math is the main tool for finding probabilities exactly, though computers are useful for this purpose too. Simulation can provide excellent approximations, with high probability. In this section, we will informally develop a few simple rules that govern the calculation of probabilities. In subsequent sections we will return to simulations to approximate probabilities of complex events."
        ],
        "codeExamples": [
          "rolls = np.arange(1, 51, 1)\nresults = Table().with_columns(\n    'Rolls', rolls,\n    'Chance of at least one 6', 1 - (5/6)**rolls\n)\nresults"
        ]
      }
    ]
  },
  "10": {
    "num": "10",
    "title": "Sampling and Empirical Distributions",
    "url": "https://inferentialthinking.com/chapters/10/sampling-and-empirical-distributions",
    "sections": [
      {
        "num": "10.1",
        "title": "Empirical Distributions",
        "url": "https://inferentialthinking.com/chapters/10/1/empirical-distributions",
        "summary": [
          "Downloads Download 10.1 Empirical Distributions In data science, the word “empirical” means “observed”. Empirical distributions are distributions of observed data, such as data in random samples.",
          "In this section we will generate data and see what the empirical distribution looks like.",
          "Our setting is a simple experiment: rolling a die multiple times and keeping track of which face appears. The table die contains the numbers of spots on the faces of a die. All the numbers appear exactly once, as we are assuming that the die is fair."
        ],
        "codeExamples": [
          "die = Table().with_column('Face', np.arange(1, 7, 1))\ndie",
          "die_bins = np.arange(0.5, 6.6, 1)\ndie.hist(bins = die_bins)"
        ]
      },
      {
        "num": "10.2",
        "title": "Sampling from a Population",
        "url": "https://inferentialthinking.com/chapters/10/2/sampling-from-a-population",
        "summary": [
          "Downloads Download 10.2 Sampling from a Population The law of averages also holds when the random sample is drawn from individuals in a large population.",
          "As an example, we will study a population of flight delay times. The table united contains data for United Airlines domestic flights departing from San Francisco in the summer of 2015. The data are made publicly available by the Bureau of Transportation Statistics in the United States Department of Transportation.",
          "There are 13,825 rows, each corresponding to a flight. The columns are the date of the flight, the flight number, the destination airport code, and the departure delay time in minutes. Some delay times are negative: those flights left early."
        ],
        "codeExamples": [
          "united = Table.read_table(path_data + 'united_summer2015.csv')\nunited",
          "delay_bins = np.append(np.arange(-20, 301, 10), 600)\nunited.hist('Delay', bins = delay_bins, unit = 'minute')"
        ]
      },
      {
        "num": "10.3",
        "title": "Empirical Distribution of a Statistic",
        "url": "https://inferentialthinking.com/chapters/10/3/empirical-distribution-of-a-statistic",
        "summary": [
          "Downloads Download 10.3 Empirical Distribution of a Statistic The Law of Averages implies that with high probability, the empirical distribution of a large random sample will resemble the distribution of the population from which the sample was drawn.",
          "The resemblance is visible in two histograms: the empirical histogram of a large random sample is likely to resemble the histogram of the population.",
          "As a reminder, here is the histogram of the delays of all the flights in united , and an empirical histogram of the delays of a random sample of 1,000 of these flights."
        ],
        "codeExamples": [
          "united = Table.read_table(path_data + 'united_summer2015.csv')",
          "delay_bins = np.arange(-20, 201, 10)\nunited.hist('Delay', bins = delay_bins, unit = 'minute')\nplots.title('Population');"
        ]
      },
      {
        "num": "10.4",
        "title": "Random Sampling in Python",
        "url": "https://inferentialthinking.com/chapters/10/4/random-sampling-in-python",
        "summary": [
          "Downloads Download 10.4 Random Sampling in Python This section summarizes the ways you have learned to sample at random using Python, and introduces a new way.",
          "If you are sampling from a population of individuals whose data are represented in the rows of a table, then you can use the Table method sample to randomly select rows of the table. That is, you can use sample to select a random sample of individuals.",
          "from datascience import * path_data = '../../../assets/data/' import matplotlib matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np faces = np.arange(1, 7) die = Table().with_columns('Face', faces) die Loading... Run the cell below to simulate 7 rolls of a die."
        ],
        "codeExamples": [
          "faces = np.arange(1, 7)\ndie = Table().with_columns('Face', faces)\ndie",
          "actors = Table.read_table(path_data + 'actors.csv')\nactors"
        ]
      }
    ]
  },
  "11": {
    "num": "11",
    "title": "Testing Hypotheses",
    "url": "https://inferentialthinking.com/chapters/11/testing-hypotheses",
    "sections": [
      {
        "num": "11.1",
        "title": "Assessing a Model",
        "url": "https://inferentialthinking.com/chapters/11/1/assessing-a-model",
        "summary": [
          "Downloads Download 11.1 Assessing a Model In data science, a model is a set of assumptions about data. Often, models include assumptions about chance processes used to generate data.",
          "Sometimes, data scientists have to decide whether or not a model is good. In this section we will discuss an example of making such a decision.",
          "from datascience import * %matplotlib inline path_data = '../../../../assets/data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np 11.1.1 Jury Selection ¶ Data science can be a powerful tool for exposing racism and inequality in our society. This section is about a case where data provided evidence of racial bias in jury selection."
        ],
        "codeExamples": [
          "sample_proportions(sample_size, eligible_population).item(0)",
          "def one_simulated_count():\n    return sample_size * sample_proportions(sample_size, eligible_population).item(0)"
        ]
      },
      {
        "num": "11.2",
        "title": "Multiple Categories",
        "url": "https://inferentialthinking.com/chapters/11/2/multiple-categories",
        "summary": [
          "Downloads Download 11.2 Multiple Categories Whether jury panels are representative of the eligible population continues to be an important question. We will address it in the context of more recent panels than that of Robert Swain in the 1960s.",
          "The general process of assessment will be the same as before. But this time we will consider panelists in multiple racial and ethnic categories, not just two. From a technical perspective, this will mean that we have to come up with a new statistic to simulate. Once we have simulated it and arrived at a conclusion, we will examine some of the underlying causes of the discrepancies that we observe.",
          "from datascience import * %matplotlib inline path_data = '../../../../data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np 11.2.1 Jury Selection in Alameda County ¶ In 2010, the American Civil Liberties Union (ACLU) of Northern California presented a report on jury selection in Alameda County, California. The report concluded that certain racial and ethnic groups are underrepresented among jury panelists in Alameda County, and suggested some reforms of the process by which eligible jurors are assigned to panels. In this section, we will analyze the data provided by the ACLU."
        ],
        "codeExamples": [
          "jury = Table().with_columns(\n    'Ethnicity', make_array('Asian/PI', 'Black/AA', 'Caucasian', 'Hispanic', 'Other'),\n    'Eligible', make_array(0.15, 0.18, 0.54, 0.12, 0.01),\n    'Panels', make_array(0.26, 0.08, 0.54, 0.08, 0.04)\n)\n\njury",
          "eligible_population = jury.column('Eligible')\nsample_distribution = sample_proportions(1453, eligible_population)\npanels_and_sample = jury.with_column('Random Sample', sample_distribution)\npanels_and_sample"
        ]
      },
      {
        "num": "11.3",
        "title": "Decisions and Uncertainty",
        "url": "https://inferentialthinking.com/chapters/11/3/decisions-and-uncertainty",
        "summary": [
          "Downloads Download 11.3 Decisions and Uncertainty The statistical and computational methodology that we developed for assessing models about jury selection fit into a general framework of decision making called statistical tests of hypotheses . Using statistical tests as a way of making decisions is standard in many fields and has a standard terminology.",
          "In this section we will describe the general sequence of the steps used in statistical tests, along with some terminology.",
          "Though our example is from the biological sciences, you will see that the statistical and computational steps in the process are consistent with the corresponding steps in our analyses of data from the legal system. However, the biological data are about plants, not human beings and injustice. So the context and interpretation of the calculations below are far more simple."
        ],
        "codeExamples": [
          "mendel_proportions = make_array(0.75, 0.25)\nmendel_proportion_purple = mendel_proportions.item(0)\nsample_size = 929",
          "def one_simulated_distance():\n    sample_proportion_purple = sample_proportions(929, mendel_proportions).item(0)\n    return 100 * abs(sample_proportion_purple - mendel_proportion_purple)"
        ]
      },
      {
        "num": "11.4",
        "title": "Error Probabilities",
        "url": "https://inferentialthinking.com/chapters/11/4/error-probabilities",
        "summary": [
          "Downloads Download 11.4 Error Probabilities In the process by which we decide which of two hypotheses is better supported by our data, the final step involves a judgment about the consistency of the data and the null hypothesis. While this step results in a good decision a vast majority of the time, it can sometimes lead us astray. The reason is chance variation. For example, even when the null hypothesis is true, chance variation might cause the sample to look quite different from what the null hypothesis predicts.",
          "from datascience import * %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np 11.4.1 Wrong Conclusions ¶ If you are testing a null hypothesis against the alternative that the null hypothesis isn’t true, then there are four ways of classifying reality and the result of the test.",
          "In two out of the four cells of this table, the test result is wrong. One type of error occurs if the test favors the alternative hypothesis when in fact the null hypothesis is true. The other type of error occurs if the test favors the null hypothesis when in fact the alternative hypothesis is true."
        ],
        "codeExamples": [
          "fair_coin = [0.5, 0.5]\n\ndef one_simulated_statistic():\n    number_of_heads = 2000 * sample_proportions(2000, fair_coin).item(0)\n    return abs(number_of_heads - 1000)\n\nrepetitions = 50000\n\nstatistics = make_array()\nfor i in np.arange(50000):\n    statistics = np.append(statistics, one_simulated_statistic())\n\nresults = Table().with_column('|Number of Heads - 1000|', statistics)\nresults.hist(bins = np.arange(0, 101, 5), left_end=45)\nplots.title('2000 Tosses');",
          "np.count_nonzero(statistics >= 45) / repetitions"
        ]
      }
    ]
  },
  "12": {
    "num": "12",
    "title": "Comparing Two Samples",
    "url": "https://inferentialthinking.com/chapters/12/comparing-two-samples",
    "sections": [
      {
        "num": "12.1",
        "title": "A/B Testing",
        "url": "https://inferentialthinking.com/chapters/12/1/ab-testing",
        "summary": [
          "Downloads Download 12.1 A/B Testing In modern data analytics, deciding whether two numerical samples come from the same underlying distribution is called A/B testing . The name refers to the labels of the two samples, A and B.",
          "We will develop the method in the context of an example. The data come from a sample of newborns in a large hospital system. We will treat it as if it were a simple random sample though the sampling was done in multiple stages. Stat Labs by Deborah Nolan and Terry Speed has details about a larger dataset from which this set is drawn.",
          "from datascience import * path_data = '../../../assets/data/' import numpy as np import matplotlib matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') 12.1.1 Smokers and Nonsmokers ¶ The table births contains the following variables for 1,174 mother-baby pairs: the baby’s birth weight in ounces, the number of gestational days, the mother’s age in completed years, the mother’s height in inches, pregnancy weight in pounds, and whether or not the mother smoked during pregnancy."
        ],
        "codeExamples": [
          "births = Table.read_table(path_data + 'baby.csv')\nbirths",
          "means_table = smoking_and_birthweight.group('Maternal Smoker', np.average)\nmeans_table"
        ]
      },
      {
        "num": "12.2",
        "title": "Causality",
        "url": "https://inferentialthinking.com/chapters/12/2/causality",
        "summary": [
          "Downloads Download 12.2 Causality from datascience import * %matplotlib inline path_data = '../../../assets/data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np Our methods for comparing two samples have a powerful use in the analysis of randomized controlled experiments. Since the treatment and control groups are assigned randomly in such experiments, differences in their outcomes can be compared to what would happen just due to chance if the treatment had no effect at all. If the observed differences are more marked than what we would predict as purely due to chance, we will have evidence of causation . Because of the unbiased assignment of individuals to the treatment and control groups, differences in the outcomes of the two groups can be ascribed to the treatment.",
          "The key to the analysis of randomized controlled experiments is understanding exactly how chance enters the picture. This helps us set up clear null and alternative hypotheses. Once that’s done, we can simply use the methods of the previous sections to complete the analysis.",
          "Let’s see how to do this in an example."
        ],
        "codeExamples": [
          "bta = Table.read_table(path_data + 'bta.csv')\nbta.show()",
          "bta.group('Group', np.average)"
        ]
      },
      {
        "num": "12.3",
        "title": "Deflategate",
        "url": "https://inferentialthinking.com/chapters/12/3/deflategate",
        "summary": [
          "Downloads Download 12.3 Deflategate On January 18, 2015, the Indianapolis Colts and the New England Patriots played the American Football Conference (AFC) championship game to determine which of those teams would play in the Super Bowl. After the game, there were allegations that the Patriots’ footballs had not been inflated as much as the regulations required; they were softer. This could be an advantage, as softer balls might be easier to catch.",
          "For several weeks, the world of American football was consumed by accusations, denials, theories, and suspicions: the press labeled the topic Deflategate, after the Watergate political scandal of the 1970’s. The National Football League (NFL) commissioned an independent analysis. In this example, we will perform our own analysis of the data.",
          "Pressure is often measured in pounds per square inch (psi). NFL rules stipulate that game balls must be inflated to have pressures in the range 12.5 psi and 13.5 psi. Each team plays with 12 balls. Teams have the responsibility of maintaining the pressure in their own footballs, but game officials inspect the balls. Before the start of the AFC game, all the Patriots’ balls were at about 12.5 psi. Most of the Colts’ balls were at about 13.0 psi. However, these pre-game data were not recorded."
        ],
        "codeExamples": [
          "football = Table.read_table(path_data + 'deflategate.csv')\nfootball.show()",
          "patriots_start = 12.5 * np.ones(11)\ncolts_start = 13 * np.ones(4)\nstart = np.append(patriots_start, colts_start)\nstart"
        ]
      }
    ]
  },
  "13": {
    "num": "13",
    "title": "Estimation",
    "url": "https://inferentialthinking.com/chapters/13/estimation",
    "sections": [
      {
        "num": "13.1",
        "title": "Percentiles",
        "url": "https://inferentialthinking.com/chapters/13/1/percentiles",
        "summary": [
          "Downloads Download 13.1 Percentiles Numerical data can be sorted in increasing or decreasing order. Thus the values of a numerical data set have a rank order . A percentile is the value at a particular rank.",
          "For example, if your score on a test is on the 95th percentile, a common interpretation is that only 5% of the scores were higher than yours. The median is the 50th percentile; it is commonly assumed that 50% the values in a data set are above the median.",
          "But some care is required in giving percentiles a precise definition that works for all ranks and all lists. To see why, consider an extreme example where all the students in a class score 75 on a test. Then 75 is a natural candidate for the median, but it’s not true that 50% of the scores are above 75. Also, 75 is an equally natural candidate for the 95th percentile or the 25th or any other percentile. Ties – that is, equal data values – have to be taken into account when defining percentiles."
        ],
        "codeExamples": [
          "sizes = make_array(12, 17, 6, 9, 7)",
          "np.sort(sizes)"
        ]
      },
      {
        "num": "13.2",
        "title": "The Bootstrap",
        "url": "https://inferentialthinking.com/chapters/13/2/bootstrap",
        "summary": [
          "Downloads Download 13.2 The Bootstrap A data scientist is using the data in a random sample to estimate an unknown parameter. She uses the sample to calculate the value of a statistic that she will use as her estimate.",
          "Once she has calculated the observed value of her statistic, she could just present it as her estimate and go on her merry way. But she’s a data scientist. She knows that her random sample is just one of numerous possible random samples, and thus her estimate is just one of numerous plausible estimates.",
          "It looks as though the data scientist is stuck."
        ],
        "codeExamples": [
          "sf2019 = Table.read_table(path_data + 'san_francisco_2019.csv')",
          "sf_bins = np.arange(0, 726000, 25000)\nsf2019.select('Total Compensation').hist(bins=sf_bins)"
        ]
      },
      {
        "num": "13.3",
        "title": "Confidence Intervals",
        "url": "https://inferentialthinking.com/chapters/13/3/confidence-intervals",
        "summary": [
          "Downloads Download 13.3 Confidence Intervals We have developed a method for estimating a parameter by using random sampling and the bootstrap. Our method produces an interval of estimates, to account for chance variability in the random sample. By providing an interval of estimates instead of just one estimate, we give ourselves some wiggle room.",
          "In the previous example we saw that our process of estimation produced a good interval about 95% of the time, a “good” interval being one that contains the parameter. We say that we are 95% confident that the process results in a good interval. Our interval of estimates is called a 95% confidence interval for the parameter, and 95% is called the confidence level of the interval.",
          "The method is called the bootstrap percentile method because the interval is formed by picking off two percentiles of the bootstrapped estimates."
        ],
        "codeExamples": [
          "births = Table.read_table(path_data + 'baby.csv')",
          "percentile(50, ratios.column(2))"
        ]
      },
      {
        "num": "13.4",
        "title": "Using Confidence Intervals",
        "url": "https://inferentialthinking.com/chapters/13/4/using-confidence-intervals",
        "summary": [
          "Downloads Download 13.4 Using Confidence Intervals A confidence interval has a single purpose – to estimate an unknown parameter based on data in a random sample. In the last section, we said that the interval (36%, 42%) was an approximate 95% confidence interval for the percent of smokers among mothers in the population. That was a formal way of saying that by our estimate, the percent of smokers among the mothers in the population was somewhere between 36% and 42%, and that our process of estimation is correct about 95% of the time.",
          "It is important to resist the impulse to use confidence intervals for other purposes. For example, recall that we calculated the interval (26.9 years, 27.6 years) as an approximate 95% confidence interval for the average age of mothers in the population. A dismayingly common misuse of the interval is to conclude that about 95% of the women were between 26.9 years and 27.6 years old. You don’t need to know much about confidence intervals to see that this can’t be right – you wouldn’t expect 95% of mothers to all be within a few months of each other in age. Indeed, the histogram of the sampled ages shows quite a bit of variation.",
          "from datascience import * %matplotlib inline path_data = '../../../assets/data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np births = Table.read_table(path_data + 'baby.csv') births.select('Maternal Age').hist() A small percent of the sampled ages are in the (26.9, 27.6) interval, and you would expect a similar small percent in the population. The interval just estimates one number: the average of all the ages in the population."
        ],
        "codeExamples": [
          "births = Table.read_table(path_data + 'baby.csv')",
          "hodgkins = Table.read_table(path_data + 'hodgkins.csv')"
        ]
      }
    ]
  },
  "14": {
    "num": "14",
    "title": "Why the Mean Matters",
    "url": "https://inferentialthinking.com/chapters/14/why-the-mean-matters",
    "sections": [
      {
        "num": "14.1",
        "title": "Properties of the Mean",
        "url": "https://inferentialthinking.com/chapters/14/1/properties-of-the-mean",
        "summary": [
          "Downloads Download 14.1 Properties of the Mean In this course, we have used the words “average” and “mean” interchangeably, and will continue to do so. The definition of the mean will be familiar to you from your high school days or even earlier.",
          "Definition. The average or mean of a collection of numbers is the sum of all the elements of the collection, divided by the number of elements in the collection.",
          "The methods np.average and np.mean return the mean of an array."
        ],
        "codeExamples": [
          "not_symmetric = make_array(2, 3, 3, 9)",
          "np.average(not_symmetric)"
        ]
      },
      {
        "num": "14.2",
        "title": "Variability",
        "url": "https://inferentialthinking.com/chapters/14/2/variability",
        "summary": [
          "Downloads Download 14.2 Variability The mean tells us where a histogram balances. But in almost every histogram we have seen, the values spread out on both sides of the mean. How far from the mean can they be? To answer this question, we will develop a measure of variability about the mean.",
          "We will start by describing how to calculate the measure. Then we will see why it is a good measure to calculate.",
          "from datascience import * %matplotlib inline path_data = '../../../assets/data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np 14.2.1 The Rough Size of Deviations from Average ¶ For simplicity, we will begin our calculations in the context of a simple array any_numbers consisting of just four values. As you will see, our method will extend easily to any other array of values."
        ],
        "codeExamples": [
          "any_numbers = make_array(1, 2, 2, 10)",
          "# Step 1. The average.\n\nmean = np.mean(any_numbers)\nmean"
        ]
      },
      {
        "num": "14.3",
        "title": "The SD and the Normal Curve",
        "url": "https://inferentialthinking.com/chapters/14/3/sd-and-the-normal-curve",
        "summary": [
          "Downloads Download 14.3 The SD and the Normal Curve We know that the mean is the balance point of the histogram. Unlike the mean, the SD is usually not easy to identify by looking at the histogram.",
          "However, there is one shape of distribution for which the SD is almost as clearly identifiable as the mean. That is the bell-shaped disribution. This section examines that shape, as it appears frequently in probability histograms and also in some histograms of data.",
          "from datascience import * %matplotlib inline path_data = '../../../assets/data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import math import numpy as np 14.3.1 A Roughly Bell-Shaped Histogram of Data ¶ Let us look at the distribution of heights of mothers in our familiar sample of 1,174 mother-newborn pairs. The mothers’ heights have a mean of 64 inches and an SD of 2.5 inches. Unlike the heights of the basketball players, the mothers’ heights are distributed fairly symmetrically about the mean in a bell-shaped curve."
        ],
        "codeExamples": [
          "baby = Table.read_table(path_data + 'baby.csv')",
          "heights = baby.column('Maternal Height')\nmean_height = np.round(np.mean(heights), 1)\nmean_height"
        ]
      },
      {
        "num": "14.4",
        "title": "The Central Limit Theorem",
        "url": "https://inferentialthinking.com/chapters/14/4/central-limit-theorem",
        "summary": [
          "Downloads Download 14.4 The Central Limit Theorem Very few of the data histograms that we have seen in this course have been bell shaped. When we have come across a bell shaped distribution, it has almost invariably been an empirical histogram of a statistic based on a random sample.",
          "The examples below show two very different situations in which an approximate bell shape appears in such histograms.",
          "from datascience import * %matplotlib inline path_data = '../../../assets/data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import math import numpy as np from scipy import stats colors = Table.read_table(path_data + 'roulette_wheel.csv').column('Color') pockets = make_array('0','00') for i in np.arange(1, 37): pockets = np.append(pockets, str(i)) wheel = Table().with_columns( 'Pocket', pockets, 'Color', colors ) 14.4.1 Net Gain in Roulette ¶ In an earlier section, the bell appeared as the rough shape of the total amount of money we would make if we placed the same bet repeatedly on different spins of a roulette wheel."
        ],
        "codeExamples": [
          "colors = Table.read_table(path_data + 'roulette_wheel.csv').column('Color')\npockets = make_array('0','00')\nfor i in np.arange(1, 37):\n    pockets = np.append(pockets, str(i)) \n\nwheel = Table().with_columns(\n    'Pocket', pockets,\n    'Color', colors\n)",
          "def red_winnings(color):\n    if color == 'red':\n        return 1\n    else:\n        return -1"
        ]
      },
      {
        "num": "14.5",
        "title": "The Variability of the Sample Mean",
        "url": "https://inferentialthinking.com/chapters/14/5/variability-of-the-sample-mean",
        "summary": [
          "Downloads Download 14.5 The Variability of the Sample Mean By the Central Limit Theorem, the probability distribution of the mean of a large random sample is roughly normal. The bell curve is centered at the population mean. Some of the sample means are higher, and some lower, but the deviations from the population mean are roughly symmetric on either side, as we have seen repeatedly. Formally, probability theory shows that the sample mean is an unbiased estimate of the population mean.",
          "In our simulations, we also noticed that the means of larger samples tend to be more tightly clustered around the population mean than means of smaller samples. In this section, we will quantify the variability of the sample mean and develop a relation between the variability and the sample size.",
          "from datascience import * import numpy as np path_data = '../../../assets/data/' %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') Let’s start with our table of flight delays. The mean delay is about 16.7 minutes, and the distribution of delays is skewed to the right."
        ],
        "codeExamples": [
          "united = Table.read_table(path_data + 'united_summer2015.csv')\ndelay = united.select('Delay')",
          "pop_mean = np.mean(delay.column('Delay'))\npop_mean"
        ]
      },
      {
        "num": "14.6",
        "title": "Choosing a Sample Size",
        "url": "https://inferentialthinking.com/chapters/14/6/choosing-a-sample-size",
        "summary": [
          "Downloads Download 14.6 Choosing a Sample Size Candidate A is contesting an election. A polling organization wants to estimate the proportion of voters who will vote for her. Let’s suppose that they plan to take a simple random sample of voters, though in reality their method of sampling would be more complex. How can they decide how large their sample should be, to get a desired level of accuracy?",
          "We are now in a position to answer this question, after making a few assumptions:",
          "The population of voters is very large and that therefore we can just as well assume that the random sample will be drawn with replacement."
        ],
        "codeExamples": [
          "pop_50 = make_array(1, 1, 1, 1, 1, 0, 0, 0, 0, 0)\npop_90 = make_array(1, 1, 1, 1, 1, 1, 1, 1, 1, 0)\n\ncoins = Table().with_columns(\n   \"Proportion of 1's: 0.5\", pop_50,\n   \"Proportion of 1's: 0.9\", pop_90,\n)\ncoins.hist(bins=np.arange(-0.5, 1.6, 1))\nplots.scatter(0.5, -0.02, marker='^', color='darkblue', s=60)\nplots.scatter(0.9, -0.02, marker='^', color='gold', s=60)\nplots.ylim(-0.05, 1);",
          "sd = make_array()\nfor i in np.arange(1, 10, 1):\n    # Create an array of i 1's and (10-i) 0's\n    population = np.append(np.ones(i), 1-np.ones(10-i))\n    sd = np.append(sd, np.std(population))\n    \nzero_one_sds = Table().with_columns(\n    \"Population Proportion of 1's\", np.arange(0.1, 1, 0.1),\n    \"Population SD\", sd\n)\n\nzero_one_sds"
        ]
      }
    ]
  },
  "15": {
    "num": "15",
    "title": "Prediction",
    "url": "https://inferentialthinking.com/chapters/15/prediction",
    "sections": [
      {
        "num": "15.1",
        "title": "Correlation",
        "url": "https://inferentialthinking.com/chapters/15/1/correlation",
        "summary": [
          "Downloads Download 15.1 Correlation In this section we will develop a measure of how tightly clustered a scatter diagram is about a straight line. Formally, this is called measuring linear association .",
          "from datascience import * %matplotlib inline path_data = '../../../assets/data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import math import numpy as np from scipy import stats def r_scatter(r): plots.figure(figsize=(5,5)) \"Generate a scatter plot with a correlation approximately r\" x = np.random.normal(0, 1, 1000) z = np.random.normal(0, 1, 1000) y = r*x + (np.sqrt(1-r**2))*z plots.scatter(x, y) plots.xlim(-4, 4) plots.ylim(-4, 4) The table hybrid contains data on hybrid passenger cars sold in the United States from 1997 to 2013. The data were adapted from the online data archive of Prof. Larry Winner of the University of Florida. The columns:",
          "msrp : manufacturer’s suggested retail price in 2013 dollars"
        ],
        "codeExamples": [
          "def r_scatter(r):\n    plots.figure(figsize=(5,5))\n    \"Generate a scatter plot with a correlation approximately r\"\n    x = np.random.normal(0, 1, 1000)\n    z = np.random.normal(0, 1, 1000)\n    y = r*x + (np.sqrt(1-r**2))*z\n    plots.scatter(x, y)\n    plots.xlim(-4, 4)\n    plots.ylim(-4, 4)",
          "hybrid = Table.read_table(path_data + 'hybrid.csv')"
        ]
      },
      {
        "num": "15.2",
        "title": "The Regression Line",
        "url": "https://inferentialthinking.com/chapters/15/2/regression-line",
        "summary": [
          "Downloads Download 15.2 The Regression Line The correlation coefficient r r r doesn’t just measure how clustered the points in a scatter plot are about a straight line. It also helps identify the straight line about which the points are clustered. In this section we will retrace the path that Galton and Pearson took to discover that line.",
          "As we have seen, our dataset on the heights of parents and their adult children indicates a linear association between the two variables. The linearity was confirmed when our predictions of the children’s heights based on the midparent heights roughly followed a straight line.",
          "from datascience import * import numpy as np path_data = '../../../assets/data/' %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') original = Table.read_table(path_data + 'family_heights.csv') heights = Table().with_columns( 'MidParent', original.column('midparentHeight'), 'Child', original.column('childHeight') ) def predict_child(mpht): \"\"\"Return a prediction of the height of a child whose parents have a midparent height of mpht. The prediction is the average height of the children whose midparent height is in the range mpht plus or minus 0.5 inches. \"\"\" close_points = heights.where('MidParent', are.between(mpht-0.5, mpht + 0.5)) return close_points.column('Child').mean() heights_with_predictions = heights.with_column( 'Prediction', heights.apply(predict_child, 'MidParent') ) heights_with_predictions.scatter('MidParent') 15.2.1 Measuring in Standard Units ¶ Let’s see if we can find a way to identify this line. First, notice that linear association doesn’t depend on the units of measurement – we might as well measure both variables in standard units."
        ],
        "codeExamples": [
          "original = Table.read_table(path_data + 'family_heights.csv')\n\nheights = Table().with_columns(\n    'MidParent', original.column('midparentHeight'),\n    'Child', original.column('childHeight')\n    )",
          "def predict_child(mpht):\n    \"\"\"Return a prediction of the height of a child \n    whose parents have a midparent height of mpht.\n    \n    The prediction is the average height of the children \n    whose midparent height is in the range mpht plus or minus 0.5 inches.\n    \"\"\"\n    \n    close_points = heights.where('MidParent', are.between(mpht-0.5, mpht + 0.5))\n    return close_points.column('Child').mean()"
        ]
      },
      {
        "num": "15.3",
        "title": "The Method of Least Squares",
        "url": "https://inferentialthinking.com/chapters/15/3/method-of-least-squares",
        "summary": [
          "Downloads Download 15.3 The Method of Least Squares We have developed the equation of the regression line that runs through a football shaped scatter plot. But not all scatter plots are football shaped, not even linear ones. Does every scatter plot have a “best” line that goes through it? If so, can we still use the formulas for the slope and intercept developed in the previous section, or do we need new ones?",
          "To address these questions, we need a reasonable definition of “best”. Recall that the purpose of the line is to predict or estimate values of y y y , given values of x x x . Estimates typically aren’t perfect. Each one is off the true value by an error . A reasonable criterion for a line to be the “best” is for it to have the smallest possible overall error among all straight lines.",
          "In this section we will make this criterion precise and see if we can identify the best straight line under the criterion."
        ],
        "codeExamples": [
          "def standard_units(any_numbers):\n    \"Convert any array of numbers to standard units.\"\n    return (any_numbers - np.mean(any_numbers))/np.std(any_numbers)  \n\ndef correlation(t, x, y):\n    return np.mean(standard_units(t.column(x))*standard_units(t.column(y)))\n\ndef slope(table, x, y):\n    r = correlation(table, x, y)\n    return r * np.std(table.column(y))/np.std(table.column(x))\n\ndef intercept(table, x, y):\n    a = slope(table, x, y)\n    return np.mean(table.column(y)) - a * np.mean(table.column(x))\n\ndef fit(table, x, y):\n    \"\"\"Return the height of the regression line at each x value.\"\"\"\n    a = slope(table, x, y)\n    b = intercept(table, x, y)\n    return a * table.column(x) + b",
          "little_women = Table.read_table(path_data + 'little_women.csv')\nlittle_women = little_women.move_to_start('Periods')\nlittle_women.show(3)"
        ]
      },
      {
        "num": "15.4",
        "title": "Least Squares Regression",
        "url": "https://inferentialthinking.com/chapters/15/4/least-squares-regression",
        "summary": [
          "Downloads Download 15.4 Least Squares Regression In an earlier section, we developed formulas for the slope and intercept of the regression line through a football shaped scatter diagram. It turns out that the slope and intercept of the least squares line have the same formulas as those we developed, regardless of the shape of the scatter plot .",
          "We saw this in the example about Little Women, but let’s confirm it in an example where the scatter plot clearly isn’t football shaped. For the data, we are once again indebted to the rich data archive of Prof. Larry Winner of the University of Florida. A 2013 study in the International Journal of Exercise Science studied collegiate shot put athletes and examined the relation between strength and shot put distance. The population consists of 28 female collegiate athletes. Strength was measured by the the biggest amount (in kilograms) that the athlete lifted in the “1RM power clean” in the pre-season. The distance (in meters) was the athlete’s personal best.",
          "from datascience import * %matplotlib inline path_data = '../../../assets/data/' import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') import numpy as np def standard_units(any_numbers): \"Convert any array of numbers to standard units.\" return (any_numbers - np.mean(any_numbers))/np.std(any_numbers) def correlation(t, x, y): return np.mean(standard_units(t.column(x))*standard_units(t.column(y))) def slope(table, x, y): r = correlation(table, x, y) return r * np.std(table.column(y))/np.std(table.column(x)) def intercept(table, x, y): a = slope(table, x, y) return np.mean(table.column(y)) - a * np.mean(table.column(x)) def fit(table, x, y): \"\"\"Return the height of the regression line at each x value.\"\"\" a = slope(table, x, y) b = intercept(table, x, y) return a * table.column(x) + b shotput = Table.read_table(path_data + 'shotput.csv') shotput Loading... shotput.scatter('Weight Lifted') That’s not a football shaped scatter plot. In fact, it seems to have a slight non-linear component. But if we insist on using a straight line to make our predictions, there is still one best straight line among all straight lines."
        ],
        "codeExamples": [
          "def standard_units(any_numbers):\n    \"Convert any array of numbers to standard units.\"\n    return (any_numbers - np.mean(any_numbers))/np.std(any_numbers)  \n\ndef correlation(t, x, y):\n    return np.mean(standard_units(t.column(x))*standard_units(t.column(y)))\n\ndef slope(table, x, y):\n    r = correlation(table, x, y)\n    return r * np.std(table.column(y))/np.std(table.column(x))\n\ndef intercept(table, x, y):\n    a = slope(table, x, y)\n    return np.mean(table.column(y)) - a * np.mean(table.column(x))\n\ndef fit(table, x, y):\n    \"\"\"Return the height of the regression line at each x value.\"\"\"\n    a = slope(table, x, y)\n    b = intercept(table, x, y)\n    return a * table.column(x) + b",
          "shotput = Table.read_table(path_data + 'shotput.csv')"
        ]
      },
      {
        "num": "15.5",
        "title": "Visual Diagnostics",
        "url": "https://inferentialthinking.com/chapters/15/5/visual-diagnostics",
        "summary": [
          "Downloads Download 15.5 Visual Diagnostics Suppose a data scientist has decided to use linear regression to estimate values of one variable (called the response variable) based on another variable (called the predictor). To see how well this method of estimation performs, the data scientist must measure how far off the estimates are from the actual values. These differences are called residuals .",
          "A residual is what’s left over – the residue – after estimation.",
          "Residuals are the vertical distances of the points from the regression line. There is one residual for each point in the scatter plot. The residual is the difference between the observed value of y y y and the fitted value of y y y , so for the point ( x , y ) (x, y) ( x , y ) ,"
        ],
        "codeExamples": [
          "family_heights = Table.read_table(path_data + 'family_heights.csv')\nheights = family_heights.select('midparentHeight', 'childHeight')\nheights = heights.relabel(0, 'MidParent').relabel(1, 'Child')\nhybrid = Table.read_table(path_data + 'hybrid.csv')",
          "def standard_units(x):\n    return (x - np.mean(x))/np.std(x)\n\ndef correlation(table, x, y):\n    x_in_standard_units = standard_units(table.column(x))\n    y_in_standard_units = standard_units(table.column(y))\n    return np.mean(x_in_standard_units * y_in_standard_units)\n\ndef slope(table, x, y):\n    r = correlation(table, x, y)\n    return r * np.std(table.column(y))/np.std(table.column(x))\n\ndef intercept(table, x, y):\n    a = slope(table, x, y)\n    return np.mean(table.column(y)) -  a * np.mean(table.column(x))\n\ndef fit(table, x, y):\n    a = slope(table, x, y)\n    b = intercept(table, x, y)\n    return a * table.column(x) + b"
        ]
      },
      {
        "num": "15.6",
        "title": "Numerical Diagnostics",
        "url": "https://inferentialthinking.com/chapters/15/6/numerical-diagnostics",
        "summary": [
          "Downloads Download 15.6 Numerical Diagnostics from datascience import * path_data = '../../../assets/data/' import numpy as np from scipy import stats import matplotlib matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') In addition to visualization, we can use numerical properties of residuals to assess the quality of regression. We will not prove these properties mathematically. Rather, we will observe them by computation and see what they tell us about the regression.",
          "All of the facts listed below hold for all shapes of scatter plots, whether or not they are linear.",
          "family_heights = Table.read_table(path_data + 'family_heights.csv') heights = family_heights.select('midparentHeight', 'childHeight') heights = heights.relabel(0, 'MidParent').relabel(1, 'Child') dugong = Table.read_table(path_data + 'dugongs.csv') dugong = dugong.move_to_start('Length') hybrid = Table.read_table(path_data + 'hybrid.csv') def standard_units(x): return (x - np.mean(x))/np.std(x) def correlation(table, x, y): x_in_standard_units = standard_units(table.column(x)) y_in_standard_units = standard_units(table.column(y)) return np.mean(x_in_standard_units * y_in_standard_units) def slope(table, x, y): r = correlation(table, x, y) return r * np.std(table.column(y))/np.std(table.column(x)) def intercept(table, x, y): a = slope(table, x, y) return np.mean(table.column(y)) - a * np.mean(table.column(x)) def fit(table, x, y): a = slope(table, x, y) b = intercept(table, x, y) return a * table.column(x) + b def residual(table, x, y): return table.column(y) - fit(table, x, y) def scatter_fit(table, x, y): table.scatter(x, y, s=15) plots.plot(table.column(x), fit(table, x, y), lw=4, color='gold') plots.xlabel(x) plots.ylabel(y) def residual_plot(table, x, y): x_array = table.column(x) t = Table().with_columns( x, x_array, 'residuals', residual(table, x, y) ) t.scatter(x, 'residuals', color='r') xlims = make_array(min(x_array), max(x_array)) plots.plot(xlims, make_array(0, 0), color='darkblue', lw=4) plots.title('Residual Plot') def regression_diagnostic_plots(table, x, y): scatter_fit(table, x, y) residual_plot(table, x, y) heights = heights.with_columns( 'Fitted Value', fit(heights, 'MidParent', 'Child'), 'Residual', residual(heights, 'MidParent', 'Child') ) 15.6.1 Residual Plots Show No Trend ¶ For every linear regression, whether good or bad, the residual plot shows no trend. Overall, it is flat. In other words, the residuals and the predictor variable are uncorrelated."
        ],
        "codeExamples": [
          "family_heights = Table.read_table(path_data + 'family_heights.csv')\nheights = family_heights.select('midparentHeight', 'childHeight')\nheights = heights.relabel(0, 'MidParent').relabel(1, 'Child')\ndugong = Table.read_table(path_data + 'dugongs.csv')\ndugong = dugong.move_to_start('Length')\nhybrid = Table.read_table(path_data + 'hybrid.csv')",
          "round(np.mean(heights.column('Residual')), 10)"
        ]
      }
    ]
  },
  "16": {
    "num": "16",
    "title": "Inference for Regression",
    "url": "https://inferentialthinking.com/chapters/16/inference-for-regression",
    "sections": [
      {
        "num": "16.1",
        "title": "A Regression Model",
        "url": "https://inferentialthinking.com/chapters/16/1/regression-model",
        "summary": [
          "Downloads Download 16.1 A Regression Model In brief, such models say that the underlying relation between the two variables is perfectly linear; this straight line is the signal that we would like to identify. However, we are not able to see the line clearly. What we see are points that are scattered around the line. In each of the points, the signal has been contaminated by random noise . Our inferential goal, therefore, is to separate the signal from the noise.",
          "In greater detail, the regression model specifies that the points in the scatter plot are generated at random as follows.",
          "The relation between x x x and y y y is perfectly linear. We cannot see this “true line” but it exists."
        ],
        "codeExamples": [
          "def standard_units(any_numbers):\n    \"Convert any array of numbers to standard units.\"\n    return (any_numbers - np.mean(any_numbers))/np.std(any_numbers)  \n\ndef correlation(t, x, y):\n    return np.mean(standard_units(t.column(x))*standard_units(t.column(y)))\n\ndef slope(table, x, y):\n    r = correlation(table, x, y)\n    return r * np.std(table.column(y))/np.std(table.column(x))\n\ndef intercept(table, x, y):\n    a = slope(table, x, y)\n    return np.mean(table.column(y)) - a * np.mean(table.column(x))\n\ndef fit(table, x, y):\n    a = slope(table, x, y)\n    b = intercept(table, x, y)\n    return a * table.column(x) + b\n\ndef scatter_fit(table, x, y):\n    plots.scatter(table.column(x), table.column(y), s=20)\n    plots.plot(table.column(x), fit(table, x, y), lw=2, color='gold')\n    plots.xlabel(x)\n    plots.ylabel(y)"
        ]
      },
      {
        "num": "16.2",
        "title": "Inference for the True Slope",
        "url": "https://inferentialthinking.com/chapters/16/2/inference-for-the-true-slope",
        "summary": [
          "Downloads Download 16.2 Inference for the True Slope Our simulations show that if the regression model holds and the sample size is large, then the regression line is likely to be close to the true line. This allows us to estimate the slope of the true line.",
          "We will use our familiar sample of mothers and their newborn babies to develop a method of estimating the slope of the true line. First, let’s see if we believe that the regression model is an appropriate set of assumptions for describing the relation between birth weight and the number of gestational days.",
          "from datascience import * path_data = '../../../assets/data/' import numpy as np import matplotlib matplotlib.use('Agg') %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') np.set_printoptions(legacy='1.13') def standard_units(any_numbers): \"Convert any array of numbers to standard units.\" return (any_numbers - np.mean(any_numbers))/np.std(any_numbers) def correlation(t, x, y): return np.mean(standard_units(t.column(x))*standard_units(t.column(y))) def slope(table, x, y): r = correlation(table, x, y) return r * np.std(table.column(y))/np.std(table.column(x)) def intercept(table, x, y): a = slope(table, x, y) return np.mean(table.column(y)) - a * np.mean(table.column(x)) def fit(table, x, y): a = slope(table, x, y) b = intercept(table, x, y) return a * table.column(x) + b def residual(table, x, y): return table.column(y) - fit(table, x, y) def scatter_fit(table, x, y): plots.scatter(table.column(x), table.column(y), s=20) plots.plot(table.column(x), fit(table, x, y), lw=2, color='gold') plots.xlabel(x) plots.ylabel(y) def draw_and_compare(true_slope, true_int, sample_size): x = np.random.normal(50, 5, sample_size) xlims = np.array([np.min(x), np.max(x)]) eps = np.random.normal(0, 6, sample_size) y = (true_slope*x + true_int) + eps tyche = Table().with_columns( 'x', x, 'y', y ) plots.figure(figsize=(6, 16)) plots.subplot(4, 1, 1) plots.scatter(tyche['x'], tyche['y'], s=20) plots.plot(xlims, true_slope*xlims + true_int, lw=2, color='green') plots.title('True Line, and Points Created') plots.subplot(4, 1, 2) plots.scatter(tyche['x'],tyche['y'], s=20) plots.title('What We Get to See') plots.subplot(4, 1, 3) scatter_fit(tyche, 'x', 'y') plots.xlabel(\"\") plots.ylabel(\"\") plots.title('Regression Line: Estimate of True Line') plots.subplot(4, 1, 4) scatter_fit(tyche, 'x', 'y') plots.ylabel(\"\") xlims = np.array([np.min(tyche['x']), np.max(tyche['x'])]) plots.plot(xlims, true_slope*xlims + true_int, lw=2, color='green') plots.title(\"Regression Line and True Line\") baby = Table.read_table(path_data + 'baby.csv') scatter_fit(baby, 'Gestational Days', 'Birth Weight') correlation(baby, 'Gestational Days', 'Birth Weight') 0.40754279338885108 By and large, the scatter looks fairly evenly distributed around the line, though there are some points that are scattered on the outskirts of the main cloud. The correlation is 0.4 and the regression line has a positive slope."
        ],
        "codeExamples": [
          "from datascience import *\npath_data = '../../../assets/data/'\nimport numpy as np\nimport matplotlib\nmatplotlib.use('Agg')\n%matplotlib inline\nimport matplotlib.pyplot as plots\nplots.style.use('fivethirtyeight')\nnp.set_printoptions(legacy='1.13')",
          "def standard_units(any_numbers):\n    \"Convert any array of numbers to standard units.\"\n    return (any_numbers - np.mean(any_numbers))/np.std(any_numbers)  \n\ndef correlation(t, x, y):\n    return np.mean(standard_units(t.column(x))*standard_units(t.column(y)))\n\ndef slope(table, x, y):\n    r = correlation(table, x, y)\n    return r * np.std(table.column(y))/np.std(table.column(x))\n\ndef intercept(table, x, y):\n    a = slope(table, x, y)\n    return np.mean(table.column(y)) - a * np.mean(table.column(x))\n\ndef fit(table, x, y):\n    a = slope(table, x, y)\n    b = intercept(table, x, y)\n    return a * table.column(x) + b\n\ndef residual(table, x, y):\n    return table.column(y) - fit(table, x, y)\n\ndef scatter_fit(table, x, y):\n    plots.scatter(table.column(x), table.column(y), s=20)\n    plots.plot(table.column(x), fit(table, x, y), lw=2, color='gold')\n    plots.xlabel(x)\n    plots.ylabel(y)"
        ]
      },
      {
        "num": "16.3",
        "title": "Prediction Intervals",
        "url": "https://inferentialthinking.com/chapters/16/3/prediction-intervals",
        "summary": [
          "Downloads Download 16.3 Prediction Intervals One of the primary uses of regression is to make predictions for a new individual who was not part of our original sample but is similar to the sampled individuals. In the language of the model, we want to estimate y y y for a new value of x x x .",
          "Our estimate is the height of the true line at x x x . Of course, we don’t know the true line. What we have as a substitute is the regression line through our sample of points.",
          "The fitted value at a given value of x x x is the regression estimate of y y y based on that value of x x x . In other words, the fitted value at a given value of x x x is the height of the regression line at that x x x ."
        ],
        "codeExamples": [
          "baby = Table.read_table(path_data + 'baby.csv')",
          "def standard_units(any_numbers):\n    \"Convert any array of numbers to standard units.\"\n    return (any_numbers - np.mean(any_numbers))/np.std(any_numbers)  \n\ndef correlation(t, x, y):\n    return np.mean(standard_units(t.column(x))*standard_units(t.column(y)))\n\ndef slope(table, x, y):\n    r = correlation(table, x, y)\n    return r * np.std(table.column(y))/np.std(table.column(x))\n\ndef intercept(table, x, y):\n    a = slope(table, x, y)\n    return np.mean(table.column(y)) - a * np.mean(table.column(x))\n\ndef fit(table, x, y):\n    a = slope(table, x, y)\n    b = intercept(table, x, y)\n    return a * table.column(x) + b\n\ndef residual(table, x, y):\n    return table.column(y) - fit(table, x, y)\n\ndef scatter_fit(table, x, y):\n    plots.scatter(table.column(x), table.column(y), s=20)\n    plots.plot(table.column(x), fit(table, x, y), lw=2, color='gold')\n    plots.xlabel(x)\n    plots.ylabel(y)"
        ]
      }
    ]
  },
  "17": {
    "num": "17",
    "title": "Classification",
    "url": "https://inferentialthinking.com/chapters/17/classification",
    "sections": [
      {
        "num": "17.1",
        "title": "Nearest Neighbors",
        "url": "https://inferentialthinking.com/chapters/17/1/nearest-neighbors",
        "summary": [
          "Downloads Download 17.1 Nearest Neighbors In this section we’ll develop the nearest neighbor method of classification. Just focus on the ideas for now and don’t worry if some of the code is mysterious. Later in the chapter we’ll see how to organize our ideas into code that performs the classification.",
          "import matplotlib #matplotlib.use('Agg') path_data = '../../../assets/data/' from datascience import * %matplotlib inline import matplotlib.pyplot as plt from mpl_toolkits.mplot3d import Axes3D import numpy as np import math import scipy.stats as stats plt.style.use('fivethirtyeight') def standard_units(x): return (x - np.mean(x))/np.std(x) def distance(point1, point2): \"\"\"The distance between two arrays of numbers.\"\"\" return np.sqrt(np.sum((point1 - point2)**2)) def all_distances(training, point): \"\"\"The distance between p (an array of numbers) and the numbers in row i of attribute_table.\"\"\" attributes = training.drop('Class') def distance_from_point(row): return distance(point, np.array(row)) return attributes.apply(distance_from_point) def table_with_distances(training, point): \"\"\"A copy of the training table with the distance from each row to array p.\"\"\" return training.with_column('Distance', all_distances(training, point)) def closest(training, point, k): \"\"\"A table containing the k closest rows in the training table to array p.\"\"\" with_dists = table_with_distances(training, point) sorted_by_distance = with_dists.sort('Distance') topk = sorted_by_distance.take(np.arange(k)) return topk def majority(topkclasses): \"\"\"1 if the majority of the \"Class\" column is 1s, and 0 otherwise.\"\"\" ones = topkclasses.where('Class', are.equal_to(1)).num_rows zeros = topkclasses.where('Class', are.equal_to(0)).num_rows if ones > zeros: return 1 else: return 0 def classify(training, p, k): \"\"\"Classify an example with attributes p using k-nearest neighbor classification with the given training table.\"\"\" closestk = closest(training, p, k) topkclasses = closestk.select('Class') return majority(topkclasses) 17.1.1 Chronic kidney disease ¶ Let’s work through an example. We’re going to work with a data set that was collected to help doctors diagnose chronic kidney disease (CKD). Each row in the data set represents a single patient who was treated in the past and whose diagnosis is known. For each patient, we have a bunch of measurements from a blood test. We’d like to find which measurements are most useful for diagnosing CKD, and develop a way to classify future patients as “has CKD” or “doesn’t have CKD” based on their blood test results.",
          "ckd = Table.read_table(path_data + 'ckd.csv').relabeled('Blood Glucose Random', 'Glucose') ckd Loading... Some of the variables are categorical (words like “abnormal”), and some quantitative. The quantitative variables all have different scales. We’re going to want to make comparisons and estimate distances, often by eye, so let’s select just a few of the variables and work in standard units. Then we won’t have to worry about the scale of each of the different variables."
        ],
        "codeExamples": [
          "def standard_units(x):\n    return (x - np.mean(x))/np.std(x)",
          "ckd = Table.read_table(path_data + 'ckd.csv').relabeled('Blood Glucose Random', 'Glucose')\nckd"
        ]
      },
      {
        "num": "17.2",
        "title": "Training and Testing",
        "url": "https://inferentialthinking.com/chapters/17/2/training-and-testing",
        "summary": [
          "Downloads Download 17.2 Training and Testing How good is our nearest neighbor classifier? To answer this we’ll need to find out how frequently our classifications are correct. If a patient has chronic kidney disease, how likely is our classifier to pick that up?",
          "If the patient is in our training set, we can find out immediately. We already know what class the patient is in. So we can just compare our prediction and the patient’s true class.",
          "But the point of the classifier is to make predictions for new patients not in our training set. We don’t know what class these patients are in but we can make a prediction based on our classifier. How to find out whether the prediction is correct?"
        ],
        "codeExamples": [
          "def standard_units(x):\n    return (x - np.mean(x))/np.std(x)",
          "def classify_grid(training, test, k):\n    c = make_array()\n    for i in range(test.num_rows):\n        # Run the classifier on the ith patient in the test set\n        c = np.append(c, classify(training, make_array(test.row(i)), k))   \n    return c"
        ]
      },
      {
        "num": "17.3",
        "title": "Rows of Tables",
        "url": "https://inferentialthinking.com/chapters/17/3/rows-of-tables",
        "summary": [
          "Downloads Download 17.3 Rows of Tables Now that we have a qualitative understanding of nearest neighbor classification, it’s time to implement our classifier.",
          "Until this chapter, we have worked mostly with single columns of tables. But now we have to see whether one individual is “close” to another. Data for individuals are contained in rows of tables.",
          "So let’s start by taking a closer look at rows."
        ],
        "codeExamples": [
          "def standard_units(x):\n    return (x - np.mean(x))/np.std(x)",
          "ckd = Table.read_table(path_data + 'ckd.csv').relabeled('Blood Glucose Random', 'Glucose')"
        ]
      },
      {
        "num": "17.4",
        "title": "Implementing the Classifier",
        "url": "https://inferentialthinking.com/chapters/17/4/implementing-the-classifier",
        "summary": [
          "Downloads Download 17.4 Implementing the Classifier We are now ready to implement a k k k -nearest neighbor classifier based on multiple attributes. We have used only two attributes so far, for ease of visualization. But usually predictions will be based on many attributes. Here is an example that shows how multiple attributes can be better than pairs.",
          "import matplotlib #matplotlib.use('Agg') path_data = '../../../assets/data/' from datascience import * %matplotlib inline import matplotlib.pyplot as plt from mpl_toolkits.mplot3d import Axes3D import numpy as np import math import scipy.stats as stats plt.style.use('fivethirtyeight') 17.4.1 Banknote authentication ¶ This time we’ll look at predicting whether a banknote (e.g., a $20 bill) is counterfeit or legitimate. Researchers have put together a data set for us, based on photographs of many individual banknotes: some counterfeit, some legitimate. They computed a few numbers from each image, using techniques that we won’t worry about for this course. So, for each banknote, we know a few numbers that were computed from a photograph of it as well as its class (whether it is counterfeit or not). Let’s load it into a table and take a look.",
          "banknotes = Table.read_table(path_data + 'banknote.csv') banknotes Loading... Let’s look at whether the first two numbers tell us anything about whether the banknote is counterfeit or not. Here’s a scatterplot:"
        ],
        "codeExamples": [
          "banknotes = Table.read_table(path_data + 'banknote.csv')\nbanknotes",
          "color_table = Table().with_columns(\n    'Class', make_array(1, 0),\n    'Color', make_array('darkblue', 'gold')\n)"
        ]
      },
      {
        "num": "17.5",
        "title": "The Accuracy of the Classifier",
        "url": "https://inferentialthinking.com/chapters/17/5/accuracy-of-the-classifier",
        "summary": [
          "Downloads Download 17.5 The Accuracy of the Classifier To see how well our classifier does, we might put 50% of the data into the training set and the other 50% into the test set. Basically, we are setting aside some data for later use, so we can use it to measure the accuracy of our classifier. We’ve been calling that the test set . Sometimes people will call the data that you set aside for testing a hold-out set , and they’ll call this strategy for estimating accuracy the hold-out method .",
          "Note that this approach requires great discipline. Before you start applying machine learning methods, you have to take some of your data and set it aside for testing. You must avoid using the test set for developing your classifier: you shouldn’t use it to help train your classifier or tweak its settings or for brainstorming ways to improve your classifier. Instead, you should use it only once, at the very end, after you’ve finalized your classifier, when you want an unbiased estimate of its accuracy.",
          "import matplotlib #matplotlib.use('Agg') path_data = '../../../assets/data/' from datascience import * %matplotlib inline import matplotlib.pyplot as plt from mpl_toolkits.mplot3d import Axes3D import numpy as np import math import scipy.stats as stats plt.style.use('fivethirtyeight') def distance(point1, point2): \"\"\"Returns the distance between point1 and point2 where each argument is an array consisting of the coordinates of the point\"\"\" return np.sqrt(np.sum((point1 - point2)**2)) def all_distances(training, new_point): \"\"\"Returns an array of distances between each point in the training set and the new point (which is a row of attributes)\"\"\" attributes = training.drop('Class') def distance_from_point(row): return distance(np.array(new_point), np.array(row)) return attributes.apply(distance_from_point) def table_with_distances(training, new_point): \"\"\"Augments the training table with a column of distances from new_point\"\"\" return training.with_column('Distance', all_distances(training, new_point)) def closest(training, new_point, k): \"\"\"Returns a table of the k rows of the augmented table corresponding to the k smallest distances\"\"\" with_dists = table_with_distances(training, new_point) sorted_by_distance = with_dists.sort('Distance') topk = sorted_by_distance.take(np.arange(k)) return topk def majority(topkclasses): ones = topkclasses.where('Class', are.equal_to(1)).num_rows zeros = topkclasses.where('Class', are.equal_to(0)).num_rows if ones > zeros: return 1 else: return 0 def classify(training, new_point, k): closestk = closest(training, new_point, k) topkclasses = closestk.select('Class') return majority(topkclasses) wine = Table.read_table(path_data + 'wine.csv') # For converting Class to binary def is_one(x): if x == 1: return 1 else: return 0 wine = wine.with_column('Class', wine.apply(is_one, 0)) 17.5.1 Measuring the Accuracy of Our Wine Classifier ¶ OK, so let’s apply the hold-out method to evaluate the effectiveness of the k k k -nearest neighbor classifier for identifying wines. The data set has 178 wines, so we’ll randomly permute the data set and put 89 of them in the training set and the remaining 89 in the test set."
        ],
        "codeExamples": [
          "wine = Table.read_table(path_data + 'wine.csv')\n\n# For converting Class to binary\n\ndef is_one(x):\n    if x == 1:\n        return 1\n    else:\n        return 0\n    \nwine = wine.with_column('Class', wine.apply(is_one, 0))",
          "shuffled_wine = wine.sample(with_replacement=False) \ntraining_set = shuffled_wine.take(np.arange(89))\ntest_set  = shuffled_wine.take(np.arange(89, 178))"
        ]
      },
      {
        "num": "17.6",
        "title": "Multiple Regression",
        "url": "https://inferentialthinking.com/chapters/17/6/multiple-regression",
        "summary": [
          "Downloads Download 17.6 Multiple Regression from datascience import * path_data = '../../../assets/data/' import numpy as np %matplotlib inline import matplotlib.pyplot as plots plots.style.use('fivethirtyeight') np.set_printoptions(suppress=True) def standard_units(any_numbers): \"Convert any array of numbers to standard units.\" return (any_numbers - np.mean(any_numbers))/np.std(any_numbers) def correlation(t, x, y): return np.mean(standard_units(t.column(x))*standard_units(t.column(y))) Now that we have explored ways to use multiple attributes to predict a categorical variable, let us return to predicting a quantitative variable. Predicting a numerical quantity is called regression, and a commonly used method to use multiple attributes for regression is called multiple linear regression .",
          "The following dataset of house prices and attributes was collected over several years for the city of Ames, Iowa. A description of the dataset appears online . We will focus only a subset of the columns. We will try to predict the sale price column from the other columns.",
          "all_sales = Table.read_table(path_data + 'house.csv') sales = all_sales.where('Bldg Type', '1Fam').where('Sale Condition', 'Normal').select( 'SalePrice', '1st Flr SF', '2nd Flr SF', 'Total Bsmt SF', 'Garage Area', 'Wood Deck SF', 'Open Porch SF', 'Lot Area', 'Year Built', 'Yr Sold') sales.sort('SalePrice') Loading... A histogram of sale prices shows a large amount of variability and a distribution that is clearly not normal. A long tail to the right contains a few houses that had very high prices. The short left tail does not contain any houses that sold for less than $35,000."
        ],
        "codeExamples": [
          "from datascience import *\npath_data = '../../../assets/data/'\nimport numpy as np\n\n%matplotlib inline\nimport matplotlib.pyplot as plots\nplots.style.use('fivethirtyeight')\n\nnp.set_printoptions(suppress=True)",
          "def standard_units(any_numbers):\n    \"Convert any array of numbers to standard units.\"\n    return (any_numbers - np.mean(any_numbers))/np.std(any_numbers)  \n\ndef correlation(t, x, y):\n    return np.mean(standard_units(t.column(x))*standard_units(t.column(y)))"
        ]
      }
    ]
  },
  "18": {
    "num": "18",
    "title": "Updating Predictions",
    "url": "https://inferentialthinking.com/chapters/18/updating-predictions",
    "sections": [
      {
        "num": "18.1",
        "title": "A “More Likely Than Not” Binary Classifier",
        "url": "https://inferentialthinking.com/chapters/18/1/more-likely-than-not-binary-classifier",
        "summary": [
          "Downloads Download 18.1 A “More Likely Than Not” Binary Classifier Let’s try to use data to classify a point into one of two categories, choosing the category that we think is more likely than not. To do this, we not only need the data but also a clear description of how chances are involved.",
          "We will start out in a simple artifical setting just to develop the main technique, and then move to a more intriguing example.",
          "Suppose there is a university class with the following composition:"
        ],
        "codeExamples": [
          "year = np.array(['Second']*60 + ['Third']*40)\nmajor = np.array(['Undeclared']*30+['Declared']*30+['Undeclared']*8+['Declared']*32)\nstudents = Table().with_columns(\n    'Year', year,\n    'Major', major\n)"
        ]
      },
      {
        "num": "18.2",
        "title": "Making Decisions",
        "url": "https://inferentialthinking.com/chapters/18/2/making-decisions",
        "summary": [
          "Downloads Download 18.2 Making Decisions A primary use of Bayes’ Rule is to make decisions based on incomplete information, incorporating new information as it comes in. This section points out the importance of keeping your assumptions in mind as you make decisions.",
          "import matplotlib from datascience import * path_data = '../../../assets/data/' %matplotlib inline import matplotlib.pyplot as plots import numpy as np plots.style.use('fivethirtyeight') def population(prior_prob_disease): n_d = int(prior_prob_disease*100000) n_nd = 100000 - n_d n_pos_d = int(0.99*n_d) n_neg_d = n_d - n_pos_d n_pos_nd = int(0.005*n_nd) n_neg_nd = n_nd - n_pos_nd condition = np.array(['Disease']*n_d + ['No Disease']*n_nd) d_test = np.array(['Positive']*n_pos_d + ['Negative']*n_neg_d) nd_test = np.array(['Positive']*n_pos_nd + ['Negative']*n_neg_nd) test = np.append(d_test, nd_test) t = Table().with_columns( 'True Condition', condition, 'Test Result', test ) return t Many medical tests for diseases return Positive or Negative results. A Positive result means that according to the test, the patient has the disease. A Negative result means the test concludes that the patient doesn’t have the disease.",
          "Medical tests are carefully designed to be very accurate. But few tests are accurate 100% of the time. Almost all tests make errors of two kinds:"
        ],
        "codeExamples": [
          "def population(prior_prob_disease):\n    n_d = int(prior_prob_disease*100000)\n    n_nd = 100000 - n_d\n    n_pos_d = int(0.99*n_d)\n    n_neg_d = n_d - n_pos_d\n    n_pos_nd = int(0.005*n_nd)\n    n_neg_nd = n_nd - n_pos_nd\n    condition = np.array(['Disease']*n_d + ['No Disease']*n_nd)\n    d_test = np.array(['Positive']*n_pos_d + ['Negative']*n_neg_d)\n    nd_test = np.array(['Positive']*n_pos_nd + ['Negative']*n_neg_nd)\n    test = np.append(d_test, nd_test)\n    t = Table().with_columns(\n        'True Condition', condition,\n        'Test Result', test\n    )\n    return t"
        ]
      }
    ]
  }
};
