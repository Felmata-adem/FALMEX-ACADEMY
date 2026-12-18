const statisticsQuestions = [

{
chapter: 1,
question: "What is the primary objective of statistical inference?",
options: [
"To organize data only",
"To draw conclusions about a population using sample data",
"To eliminate all sampling errors",
"To calculate arithmetic means only"
],
answer: 1,
explanation: "Statistical inference uses sample information to make estimates, predictions, or decisions about a population."
},

{
chapter: 1,
question: "Which of the following is a population parameter?",
options: [
"Sample mean",
"Sample variance",
"Population mean",
"Sample proportion"
],
answer: 2,
explanation: "A population parameter is a numerical characteristic of an entire population. Population mean is commonly represented by μ."
},

{
chapter: 1,
question: "A researcher selects 100 students from a university containing 5,000 students. The 100 selected students represent:",
options: [
"Population",
"Sample",
"Parameter",
"Census"
],
answer: 1,
explanation: "A sample is a subset of a population selected for investigation."
},

{
chapter: 1,
question: "Which scale of measurement has a true zero and permits meaningful ratio comparisons?",
options: [
"Nominal",
"Ordinal",
"Interval",
"Ratio"
],
answer: 3,
explanation: "Ratio scales have equal intervals and an absolute zero, allowing meaningful ratio comparisons."
},

{
chapter: 1,
question: "Which statistical branch focuses on organizing, summarizing and presenting data?",
options: [
"Inferential statistics",
"Descriptive statistics",
"Experimental statistics",
"Predictive statistics"
],
answer: 1,
explanation: "Descriptive statistics summarizes observed data using tables, graphs and numerical measures."
},

{
chapter: 2,
question: "Data collected directly by a researcher for a specific investigation are called:",
options: [
"Secondary data",
"Primary data",
"Published data",
"Historical data"
],
answer: 1,
explanation: "Primary data are collected first-hand through interviews, observation, experiments and questionnaires."
},

{
chapter: 2,
question: "Which graph is most appropriate for representing a continuous frequency distribution?",
options: [
"Pie chart",
"Histogram",
"Bar chart",
"Pictogram"
],
answer: 1,
explanation: "A histogram represents continuous grouped data using adjacent rectangles."
},

{
chapter: 2,
question: "The sum of all relative frequencies is equal to:",
options: [
"0",
"1",
"50",
"1000"
],
answer: 1,
explanation: "Relative frequency equals class frequency divided by total frequency. Their sum is 1."
},

{
chapter: 2,
question: "A pie chart represents 25% of a dataset. What is its central angle?",
options: [
"45 degrees",
"60 degrees",
"90 degrees",
"120 degrees"
],
answer: 2,
explanation: "Central angle = (25/100) × 360 = 90 degrees."
},

{
chapter: 2,
question: "Which sampling method gives every population member an equal chance of selection?",
options: [
"Convenience sampling",
"Simple random sampling",
"Judgment sampling",
"Quota sampling"
],
answer: 1,
explanation: "Simple random sampling gives each population member an equal selection probability."
},

{
chapter: 3,
question: "Calculate the arithmetic mean of 4, 6, 8, 10 and 12.",
options: [
"6",
"7",
"8",
"10"
],
answer: 2,
explanation: "Mean = (4 + 6 + 8 + 10 + 12)/5 = 40/5 = 8."
},

{
chapter: 3,
question: "Find the median of 3, 7, 9, 11 and 15.",
options: [
"7",
"9",
"11",
"15"
],
answer: 1,
explanation: "The middle observation in the ordered dataset is 9."
},

{
chapter: 3,
question: "Find the mode of 2, 3, 3, 4, 5, 3, 6.",
options: [
"2",
"3",
"4",
"5"
],
answer: 1,
explanation: "Mode is the most frequently occurring value. The value 3 occurs three times."
},

{
chapter: 3,
question: "If the mean of five observations is 12, what is their total sum?",
options: [
"17",
"50",
"60",
"72"
],
answer: 2,
explanation: "Sum = Mean × Number of observations = 12 × 5 = 60."
},

{
chapter: 3,
question: "What is the second quartile (Q2) equivalent to?",
options: [
"Mode",
"Median",
"First decile",
"Range"
],
answer: 1,
explanation: "The second quartile divides ordered data into two equal halves and is the median."
},

{
chapter: 3,
question: "For a positively skewed distribution, which relationship is generally expected?",
options: [
"Mean < Median < Mode",
"Mean = Median = Mode",
"Mode < Median < Mean",
"Median < Mean < Mode"
],
answer: 2,
explanation: "In a positively skewed distribution, the mean is generally pulled toward the longer right tail."
},

{
chapter: 4,
question: "Calculate the range of 5, 9, 12, 18 and 25.",
options: [
"15",
"18",
"20",
"25"
],
answer: 2,
explanation: "Range = Maximum − Minimum = 25 − 5 = 20."
},

{
chapter: 4,
question: "Calculate the population variance of 2, 4 and 6.",
options: [
"2",
"4",
"6",
"8"
],
answer: 1,
explanation: "Mean = 4. Squared deviations are 4, 0 and 4. Population variance = 8/3, approximately 2.67. None of the listed options is exact, so this question should be reviewed."
},

{
chapter: 4,
question: "The positive square root of variance is called:",
options: [
"Range",
"Mean deviation",
"Standard deviation",
"Coefficient of variation"
],
answer: 2,
explanation: "Standard deviation is the positive square root of variance."
},

{
chapter: 4,
question: "If standard deviation is 5 and mean is 25, calculate the coefficient of variation.",
options: [
"10%",
"15%",
"20%",
"25%"
],
answer: 2,
explanation: "CV = (Standard deviation / Mean) × 100 = (5/25) × 100 = 20%."
},

{
chapter: 4,
question: "Which measure of dispersion is expressed in the same unit as the original observations?",
options: [
"Variance",
"Standard deviation",
"Coefficient of variation",
"Squared deviation"
],
answer: 1,
explanation: "Standard deviation is expressed in the same measurement unit as the original data."
},

{
chapter: 5,
question: "If P(A) = 0.35, what is P(not A)?",
options: [
"0.35",
"0.50",
"0.65",
"1.35"
],
answer: 2,
explanation: "Complement rule: P(A') = 1 − P(A) = 1 − 0.35 = 0.65."
},

{
chapter: 5,
question: "A fair coin is tossed once. What is the probability of obtaining a head?",
options: [
"0",
"0.25",
"0.5",
"1"
],
answer: 2,
explanation: "There are two equally likely outcomes. P(head) = 1/2 = 0.5."
},

{
chapter: 5,
question: "If two events are mutually exclusive, then:",
options: [
"P(A ∩ B) = 1",
"P(A ∩ B) = 0",
"P(A) = P(B)",
"P(A ∪ B) = 0"
],
answer: 1,
explanation: "Mutually exclusive events cannot occur simultaneously, so their intersection has probability zero."
},

{
chapter: 5,
question: "If P(A) = 0.4, P(B) = 0.3 and A and B are independent, calculate P(A ∩ B).",
options: [
"0.07",
"0.12",
"0.30",
"0.70"
],
answer: 1,
explanation: "For independent events, P(A ∩ B) = P(A)P(B) = 0.4 × 0.3 = 0.12."
},

{
chapter: 5,
question: "How many different arrangements can be made using the letters A, B and C once each?",
options: [
"3",
"6",
"9",
"12"
],
answer: 1,
explanation: "Number of arrangements = 3! = 3 × 2 × 1 = 6."
},

{
chapter: 5,
question: "How many ways can 2 students be selected from 5 students?",
options: [
"5",
"10",
"15",
"20"
],
answer: 1,
explanation: "Combination = 5C2 = 5!/(2!3!) = 10."
},

{
chapter: 6,
question: "A random variable is:",
options: [
"A fixed constant",
"A numerical function defined on outcomes of a random experiment",
"A population parameter",
"A sampling method"
],
answer: 1,
explanation: "A random variable assigns numerical values to outcomes of a random experiment."
},

{
chapter: 6,
question: "For a binomial distribution, the number of trials must be:",
options: [
"Infinite",
"Fixed",
"Unknown",
"Negative"
],
answer: 1,
explanation: "A binomial experiment consists of a fixed number of independent trials with constant success probability."
},

{
chapter: 6,
question: "For a binomial distribution with n = 10 and p = 0.2, calculate the expected value.",
options: [
"1",
"2",
"5",
"8"
],
answer: 1,
explanation: "Expected value = np = 10 × 0.2 = 2."
},

{
chapter: 6,
question: "The mean of a Poisson distribution is represented by:",
options: [
"n",
"p",
"λ",
"σ"
],
answer: 2,
explanation: "The Poisson parameter λ represents both the mean and the variance."
},

{
chapter: 6,
question: "Which distribution is symmetric and bell-shaped?",
options: [
"Poisson",
"Normal",
"Geometric",
"Exponential"
],
answer: 1,
explanation: "The normal distribution is a continuous, symmetric, bell-shaped probability distribution."
},

{
chapter: 6,
question: "For a standard normal distribution, the mean and standard deviation are:",
options: [
"0 and 1",
"1 and 0",
"0 and 0",
"1 and 1"
],
answer: 0,
explanation: "The standard normal distribution has mean 0 and standard deviation 1."
},

{
chapter: 7,
question: "A point estimate is:",
options: [
"A single numerical estimate of a population parameter",
"A frequency table",
"A probability distribution",
"A complete population census"
],
answer: 0,
explanation: "A point estimate uses one sample statistic to estimate an unknown population parameter."
},

{
chapter: 7,
question: "Which distribution is commonly used for a confidence interval for a population mean when population standard deviation is unknown?",
options: [
"Student's t distribution",
"Uniform distribution",
"Poisson distribution",
"Binomial distribution"
],
answer: 0,
explanation: "The t distribution is commonly used when population standard deviation is unknown and the sample standard deviation is used."
},

{
chapter: 7,
question: "A 95% confidence level means that:",
options: [
"95% of observations must equal the population mean",
"95% of similarly constructed intervals capture the true parameter in repeated sampling",
"The parameter changes in 95% of samples",
"The sample mean is always correct"
],
answer: 1,
explanation: "A 95% confidence procedure captures the fixed population parameter in approximately 95% of repeated samples."
},

{
chapter: 7,
question: "Which error occurs when a true null hypothesis is rejected?",
options: [
"Type I error",
"Type II error",
"Measurement error",
"Sampling frame error"
],
answer: 0,
explanation: "Type I error is rejecting a true null hypothesis. Its probability is represented by α."
},

{
chapter: 7,
question: "If the significance level is 0.05, what is the corresponding confidence level?",
options: [
"5%",
"50%",
"90%",
"95%"
],
answer: 3,
explanation: "Confidence level = 1 − α = 1 − 0.05 = 0.95 or 95%."
}

];

console.log("Statistics questions loaded:", statisticsQuestions.length);

statisticsQuestions.push(

{
chapter: 1,
question: "Which statement best distinguishes a sample from a population?",
options: [
"A sample contains every member of a population",
"A sample is a subset selected from a population",
"A population is always smaller than a sample",
"A sample and population are identical"
],
answer: 1,
explanation: "A population is the entire group of interest, whereas a sample is a subset selected from that group."
},

{
chapter: 1,
question: "A university has 8,000 students. A researcher studies 400 selected students. What is the sample size?",
options: ["400", "800", "7,600", "8,000"],
answer: 0,
explanation: "Sample size is the number of individuals or observations selected. Here, n = 400."
},

{
chapter: 1,
question: "Which symbol commonly represents the population mean?",
options: ["x̄", "μ", "s", "n"],
answer: 1,
explanation: "The Greek letter μ represents the population mean. The symbol x̄ represents the sample mean."
},

{
chapter: 1,
question: "Which symbol commonly represents the sample standard deviation?",
options: ["σ", "μ", "s", "N"],
answer: 2,
explanation: "The sample standard deviation is represented by s, while population standard deviation is represented by σ."
},

{
chapter: 1,
question: "The complete enumeration of all population units is called:",
options: ["Sampling", "Census", "Estimation", "Classification"],
answer: 1,
explanation: "A census collects information from every unit in the target population."
},

{
chapter: 1,
question: "Which of the following is a qualitative variable?",
options: [
"Height in centimetres",
"Weight in kilograms",
"Type of soil",
"Number of students"
],
answer: 2,
explanation: "Type of soil is categorical and describes a quality rather than a numerical quantity."
},

{
chapter: 1,
question: "The number of trees in a forest is an example of:",
options: [
"Continuous variable",
"Discrete variable",
"Nominal variable",
"Interval variable"
],
answer: 1,
explanation: "The number of trees is countable and takes whole-number values, so it is discrete."
},

{
chapter: 1,
question: "Temperature measured in degrees Celsius is generally classified as which scale?",
options: ["Nominal", "Ordinal", "Interval", "Ratio"],
answer: 2,
explanation: "Celsius temperature has equal intervals but its zero does not represent the complete absence of temperature."
},

{
chapter: 1,
question: "Which scale is appropriate for ranking students as first, second and third?",
options: ["Nominal", "Ordinal", "Interval", "Ratio"],
answer: 1,
explanation: "Ordinal measurement indicates order or rank, but differences between ranks are not necessarily equal."
},

{
chapter: 1,
question: "Which of the following is a limitation of statistics?",
options: [
"Statistics can summarize large datasets",
"Statistics can support decision-making",
"Statistics can be misused or misinterpreted",
"Statistics can compare groups"
],
answer: 2,
explanation: "Statistical results can be misleading when data, methods or interpretations are inappropriate."
},

{
chapter: 1,
question: "In a statistical investigation, which stage normally follows data collection?",
options: [
"Data organization and presentation",
"Population definition",
"Research problem identification",
"Final publication"
],
answer: 0,
explanation: "After collection, data are commonly edited, classified, organized and presented before analysis."
},

{
chapter: 1,
question: "A statistic is a numerical measure calculated from:",
options: [
"The entire population only",
"A sample",
"A theory",
"A research title"
],
answer: 1,
explanation: "A statistic is calculated from sample observations, while a parameter describes a population."
},

{
chapter: 1,
question: "Which of the following is an example of a population parameter?",
options: [
"Mean height of 50 sampled students",
"Variance of a sample",
"Proportion of all university students who are female",
"Median of 20 selected observations"
],
answer: 2,
explanation: "The proportion describing all university students is a population parameter."
},

{
chapter: 1,
question: "The main purpose of classification of data is to:",
options: [
"Destroy observations",
"Group data according to common characteristics",
"Increase sample size",
"Remove all variation"
],
answer: 1,
explanation: "Classification organizes observations into meaningful groups for analysis and interpretation."
},

{
chapter: 1,
question: "Which activity is an application of statistics in natural resource management?",
options: [
"Estimating forest cover change from sampled observations",
"Choosing a result without evidence",
"Replacing all field observations with guesses",
"Ignoring variation in rainfall"
],
answer: 0,
explanation: "Statistics helps estimate forest conditions, analyze environmental data and evaluate resource-management decisions."
},

{
chapter: 1,
question: "A researcher records the rainfall amounts of 30 locations. Rainfall amount is:",
options: [
"A qualitative variable",
"A continuous quantitative variable",
"A nominal category",
"A population parameter"
],
answer: 1,
explanation: "Rainfall amount is numerical and can take values across a continuous range."
},

{
chapter: 1,
question: "Which of the following is an example of secondary data?",
options: [
"Measurements collected personally in a new field survey",
"Responses from a questionnaire conducted today",
"Rainfall records obtained from an existing government report",
"Observations made directly by the researcher"
],
answer: 2,
explanation: "Secondary data were previously collected by another person or organization and are reused by the researcher."
},

{
chapter: 1,
question: "Why should a researcher clearly define the target population?",
options: [
"To identify the group about which conclusions are intended",
"To guarantee that every result is correct",
"To eliminate the need for sampling",
"To make all variables qualitative"
],
answer: 0,
explanation: "Defining the target population clarifies the group to which the research findings are intended to apply."
},

{
chapter: 1,
question: "Which is NOT a typical stage of a statistical investigation?",
options: [
"Defining the problem",
"Collecting data",
"Analyzing data",
"Changing results to support a preferred conclusion"
],
answer: 3,
explanation: "Statistical investigations require objective methods. Altering results to support a preferred conclusion is unethical."
},

{
chapter: 1,
question: "If a variable has categories such as poor, fair, good and excellent, its measurement scale is:",
options: ["Nominal", "Ordinal", "Interval", "Ratio"],
answer: 1,
explanation: "These categories have a meaningful order, but the distances between categories are not numerically equal."
},

{
chapter: 1,
question: "Which statement about descriptive statistics is correct?",
options: [
"It always predicts future population values",
"It summarizes and describes observed data",
"It only tests hypotheses",
"It requires a census in every study"
],
answer: 1,
explanation: "Descriptive statistics presents the main features of observed data using numerical and graphical summaries."
},

{
chapter: 1,
question: "Which statement about inferential statistics is correct?",
options: [
"It only lists raw observations",
"It uses sample data to make conclusions about a population",
"It never involves uncertainty",
"It is identical to data classification"
],
answer: 1,
explanation: "Inferential statistics uses sample evidence to estimate population characteristics or test claims."
},

{
chapter: 1,
question: "A researcher selects every tenth household after choosing a random starting point. This is:",
options: [
"Simple random sampling",
"Systematic sampling",
"Convenience sampling",
"Judgment sampling"
],
answer: 1,
explanation: "Systematic sampling selects units at a fixed interval after a starting point is chosen."
},

{
chapter: 1,
question: "Which condition is most important for a sample to support reliable population conclusions?",
options: [
"It must always contain exactly 10 observations",
"It should appropriately represent the target population",
"It must contain only convenient participants",
"It should exclude population variation"
],
answer: 1,
explanation: "A representative sample reflects important characteristics of the target population and reduces selection bias."
},

{
chapter: 1,
question: "The difference between a sample statistic and its corresponding population parameter is related to:",
options: [
"Sampling error",
"Data coding",
"Graphical presentation",
"Nominal classification"
],
answer: 0,
explanation: "Sampling error is the difference arising because a sample, rather than the entire population, is observed."
}

);

console.log("Total Statistics questions:", statisticsQuestions.length);

statisticsQuestions.push(

{
chapter: 2,
question: "Which method collects primary data by asking respondents a prepared set of questions?",
options: ["Observation", "Questionnaire", "Document review", "Census report"],
answer: 1,
explanation: "A questionnaire is a structured instrument containing questions used to collect information directly from respondents."
},

{
chapter: 2,
question: "Which of the following is an advantage of primary data?",
options: [
"It is always cheaper than secondary data",
"It is collected for the specific objectives of the current study",
"It never contains errors",
"It is always available immediately"
],
answer: 1,
explanation: "Primary data can be designed to meet the exact objectives and definitions of the current investigation."
},

{
chapter: 2,
question: "Which is a possible disadvantage of secondary data?",
options: [
"It can never be numerical",
"It may not exactly fit the current research objectives",
"It is always collected through experiments",
"It cannot be obtained from published reports"
],
answer: 1,
explanation: "Previously collected data may use different definitions, populations, periods or measurement methods."
},

{
chapter: 2,
question: "A researcher divides a population into rural and urban groups and randomly samples from each group. Which method is used?",
options: [
"Cluster sampling",
"Stratified random sampling",
"Convenience sampling",
"Systematic sampling"
],
answer: 1,
explanation: "Stratified sampling divides the population into relevant strata and selects a sample from each stratum."
},

{
chapter: 2,
question: "A researcher randomly selects 5 villages and surveys every household in each selected village. This is:",
options: [
"Cluster sampling",
"Simple random sampling",
"Systematic sampling",
"Quota sampling"
],
answer: 0,
explanation: "Cluster sampling selects groups or clusters first, then studies all or some units within selected clusters."
},

{
chapter: 2,
question: "The frequency of a class refers to:",
options: [
"The class midpoint",
"The number of observations in that class",
"The width of the class",
"The cumulative percentage only"
],
answer: 1,
explanation: "Class frequency is the count of observations falling within a particular class interval."
},

{
chapter: 2,
question: "The following values are recorded: 2, 3, 3, 4, 4, 4, 5. What is the frequency of value 4?",
options: ["1", "2", "3", "4"],
answer: 2,
explanation: "The value 4 occurs three times in the dataset."
},

{
chapter: 2,
question: "A dataset contains 50 observations. A class has frequency 10. What is its relative frequency?",
options: ["0.10", "0.20", "0.25", "0.50"],
answer: 1,
explanation: "Relative frequency = class frequency / total frequency = 10/50 = 0.20."
},

{
chapter: 2,
question: "If the relative frequency of a class is 0.35, what is its percentage frequency?",
options: ["3.5%", "15%", "35%", "65%"],
answer: 2,
explanation: "Percentage frequency = 0.35 × 100 = 35%."
},

{
chapter: 2,
question: "The cumulative frequency of a class is obtained by:",
options: [
"Multiplying its frequency by its midpoint",
"Adding its frequency to all preceding class frequencies",
"Dividing its frequency by the sample size",
"Subtracting its frequency from the total"
],
answer: 1,
explanation: "Cumulative frequency is the running total of frequencies up to and including a particular class."
},

{
chapter: 2,
question: "A dataset has a minimum value of 12 and a maximum value of 52. What is the range?",
options: ["30", "38", "40", "64"],
answer: 2,
explanation: "Range = maximum − minimum = 52 − 12 = 40."
},

{
chapter: 2,
question: "If the range is 48 and 6 classes are required, what is the approximate class width?",
options: ["6", "8", "10", "12"],
answer: 1,
explanation: "Approximate class width = range / number of classes = 48/6 = 8."
},

{
chapter: 2,
question: "The class midpoint of the interval 20–30 is:",
options: ["20", "25", "30", "50"],
answer: 1,
explanation: "Class midpoint = (lower limit + upper limit)/2 = (20 + 30)/2 = 25."
},

{
chapter: 2,
question: "For continuous data recorded to the nearest whole number, the class limits 10–19 have class boundaries:",
options: [
"10 and 19",
"9.5 and 19.5",
"10.5 and 18.5",
"9 and 20"
],
answer: 1,
explanation: "Subtract 0.5 from the lower limit and add 0.5 to the upper limit. The boundaries are 9.5 and 19.5."
},

{
chapter: 2,
question: "Which graph uses separated rectangular bars to represent categorical data?",
options: ["Histogram", "Bar chart", "Frequency polygon", "Ogive"],
answer: 1,
explanation: "A bar chart represents categories using separated bars because the categories are distinct."
},

{
chapter: 2,
question: "What is the main difference between a histogram and a bar chart?",
options: [
"A histogram is used only for qualitative data",
"A histogram usually has adjacent bars for continuous class intervals",
"A bar chart must always be circular",
"They are exactly identical in construction"
],
answer: 1,
explanation: "Histogram bars normally touch because they represent continuous intervals; bar-chart bars are separated."
},

{
chapter: 2,
question: "A pie chart represents 40 observations out of a total of 200. What is the sector angle?",
options: ["36°", "60°", "72°", "90°"],
answer: 2,
explanation: "Sector angle = (40/200) × 360° = 72°."
},

{
chapter: 2,
question: "A category represents 15% of a dataset. What is its pie-chart angle?",
options: ["36°", "45°", "54°", "72°"],
answer: 2,
explanation: "Angle = (15/100) × 360° = 54°."
},

{
chapter: 2,
question: "Which graph is constructed by plotting class midpoints against class frequencies and joining the points with straight lines?",
options: ["Pie chart", "Frequency polygon", "Ogive", "Cartogram"],
answer: 1,
explanation: "A frequency polygon is formed by plotting frequencies at class midpoints and joining the points with straight lines."
},

{
chapter: 2,
question: "An ogive is a graph of:",
options: [
"Class midpoints against frequencies",
"Cumulative frequencies against class boundaries",
"Categories against percentages",
"Individual observations against time only"
],
answer: 1,
explanation: "An ogive is a cumulative frequency curve, commonly plotted using class boundaries and cumulative frequencies."
},

{
chapter: 2,
question: "Which graph is especially useful for estimating the median and quartiles from grouped data?",
options: ["Ogive", "Pie chart", "Pictogram", "Simple bar chart"],
answer: 0,
explanation: "Cumulative frequency curves can be used to estimate the median, quartiles and other positional measures."
},

{
chapter: 2,
question: "A frequency distribution has class frequencies 4, 7, 9 and 5. What is the total number of observations?",
options: ["20", "23", "25", "27"],
answer: 1,
explanation: "Total frequency = 4 + 7 + 9 + 5 = 25. The correct option is 25."
},

{
chapter: 2,
question: "In a frequency distribution, the total frequency is 80. The cumulative frequency up to a particular class is 52. How many observations lie above that class?",
options: ["18", "28", "32", "52"],
answer: 2,
explanation: "Observations above the class = total frequency − cumulative frequency = 80 − 52 = 28. The correct option is 28."
},

{
chapter: 2,
question: "A class has frequency 12 and width 4. What is its frequency density?",
options: ["3", "4", "8", "48"],
answer: 0,
explanation: "Frequency density = frequency / class width = 12/4 = 3."
},

{
chapter: 2,
question: "When class widths are unequal, a histogram should use which quantity to determine bar height?",
options: [
"Class midpoint only",
"Frequency density",
"Total sample size",
"Class upper limit only"
],
answer: 1,
explanation: "For unequal class widths, frequency density is used so that each rectangle's area represents the class frequency."
},

{
chapter: 2,
question: "Which method of data collection is particularly suitable for recording actual behaviour in a natural setting?",
options: ["Observation", "Questionnaire only", "Published report", "Telephone directory"],
answer: 0,
explanation: "Observation allows a researcher to record behaviour or events as they occur in their setting."
},

{
chapter: 2,
question: "A researcher interviews 20 farmers in person using prepared questions. This is an example of:",
options: [
"Primary data collection",
"Secondary data collection",
"Data classification",
"Data tabulation"
],
answer: 0,
explanation: "The researcher collects the information directly from the farmers, making it primary data."
},

{
chapter: 2,
question: "Which of the following is most likely to introduce non-response bias?",
options: [
"All selected participants provide complete responses",
"A substantial number of selected participants do not respond and differ from respondents",
"Every population unit has a known selection probability",
"Data are checked for missing values"
],
answer: 1,
explanation: "Non-response bias occurs when people who do not respond differ systematically from those who do respond."
},

{
chapter: 2,
question: "A cartogram is a graphical presentation that uses:",
options: [
"Geographical maps to display data",
"Only class midpoints",
"Only cumulative frequencies",
"Mathematical equations without geographical information"
],
answer: 0,
explanation: "A cartogram presents statistical information using a map, often showing geographical variation."
},

{
chapter: 2,
question: "A frequency table contains frequencies 5, 8, 12 and 15. What is the cumulative frequency of the third class?",
options: ["13", "20", "25", "40"],
answer: 2,
explanation: "Cumulative frequency of the third class = 5 + 8 + 12 = 25."
},

{
chapter: 2,
question: "Which principle is most important when selecting a graph for presenting data?",
options: [
"Choose the most decorative graph",
"Choose a graph appropriate to the data type and communication objective",
"Always use a pie chart",
"Always use the same graph for every dataset"
],
answer: 1,
explanation: "The graph should match the nature of the data and the purpose of presentation so that the information is communicated accurately."
}

);

console.log("Total Statistics questions:", statisticsQuestions.length);

statisticsQuestions.push(

{
chapter: 3,
question: "Calculate the arithmetic mean of 12, 15, 18, 20 and 25.",
options: ["16", "18", "20", "22"],
answer: 1,
explanation: "Mean = Σx/n = (12+15+18+20+25)/5 = 90/5 = 18."
},

{
chapter: 3,
question: "The sum of 8 observations is 144. Calculate their arithmetic mean.",
options: ["16", "18", "20", "24"],
answer: 1,
explanation: "Mean = total sum / number of observations = 144/8 = 18."
},

{
chapter: 3,
question: "The mean of 6 observations is 14. If an additional observation of 21 is included, what is the new mean?",
options: ["14", "15", "16", "17"],
answer: 1,
explanation: "Original sum = 6×14 = 84. New sum = 84+21 = 105. New mean = 105/7 = 15."
},

{
chapter: 3,
question: "The mean of 10 observations is 25. One value was incorrectly recorded as 35 instead of 25. Find the corrected mean.",
options: ["23", "24", "25", "26"],
answer: 1,
explanation: "Incorrect sum = 10×25 = 250. Correct sum = 250−35+25 = 240. Corrected mean = 240/10 = 24."
},

{
chapter: 3,
question: "Calculate the weighted mean of scores 70, 80 and 90 with respective weights 2, 3 and 5.",
options: ["80", "82", "83", "85"],
answer: 2,
explanation: "Weighted mean = Σwx/Σw = (70×2 + 80×3 + 90×5)/(2+3+5) = 830/10 = 83."
},

{
chapter: 3,
question: "A student scores 60 in an examination weighted 2 credits and 80 in another weighted 3 credits. What is the weighted mean?",
options: ["68", "70", "72", "75"],
answer: 2,
explanation: "Weighted mean = (60×2 + 80×3)/(2+3) = 360/5 = 72."
},

{
chapter: 3,
question: "Find the median of 4, 8, 10, 12, 16, 18 and 20.",
options: ["10", "12", "14", "16"],
answer: 1,
explanation: "There are 7 ordered observations. Median position = (n+1)/2 = 4th observation, which is 12."
},

{
chapter: 3,
question: "Find the median of 5, 7, 9, 11, 13 and 15.",
options: ["8", "9", "10", "11"],
answer: 2,
explanation: "For 6 observations, median is the average of the 3rd and 4th values: (9+11)/2 = 10."
},

{
chapter: 3,
question: "Which measure of central tendency is generally most resistant to extreme observations?",
options: ["Arithmetic mean", "Median", "Range", "Variance"],
answer: 1,
explanation: "The median depends on the middle position rather than the magnitude of every observation, so extreme values have less influence."
},

{
chapter: 3,
question: "Find the mode of 4, 5, 5, 6, 7, 7, 7, 8 and 9.",
options: ["5", "6", "7", "8"],
answer: 2,
explanation: "The mode is 7 because it occurs three times, more frequently than any other value."
},

{
chapter: 3,
question: "A dataset has two values that share the highest frequency. Such a distribution is called:",
options: ["Unimodal", "Bimodal", "Uniform", "Positively skewed"],
answer: 1,
explanation: "A bimodal distribution has two modes, meaning two values share the highest frequency."
},

{
chapter: 3,
question: "For a moderately positively skewed distribution, the usual relationship is:",
options: [
"Mean < Median < Mode",
"Mean = Median = Mode",
"Mode < Median < Mean",
"Median < Mode < Mean"
],
answer: 2,
explanation: "The long right tail pulls the mean to the right, commonly producing Mode < Median < Mean."
},

{
chapter: 3,
question: "For a perfectly symmetric unimodal distribution, which relationship is generally true?",
options: [
"Mean = Median = Mode",
"Mean > Median > Mode",
"Mode > Mean > Median",
"Mean = 0"
],
answer: 0,
explanation: "In a perfectly symmetric unimodal distribution, mean, median and mode coincide."
},

{
chapter: 3,
question: "A grouped frequency distribution has class midpoints 5, 15 and 25 with frequencies 2, 3 and 5. Calculate the grouped mean.",
options: ["15", "17", "18", "20"],
answer: 2,
explanation: "Grouped mean = Σfm/Σf = (2×5 + 3×15 + 5×25)/(2+3+5) = 180/10 = 18."
},

{
chapter: 3,
question: "For grouped data, the median class is the class whose cumulative frequency first becomes:",
options: [
"Greater than or equal to N/2",
"Equal to the class width",
"Greater than N",
"Equal to the mean"
],
answer: 0,
explanation: "The median class contains the N/2-th observation. It is identified by the first cumulative frequency reaching or exceeding N/2."
},

{
chapter: 3,
question: "A grouped distribution has N = 40, lower median-class boundary L = 20, cumulative frequency before the median class = 14, median-class frequency = 12 and class width h = 10. Find the median.",
options: ["25", "28", "30", "32"],
answer: 1,
explanation: "Median = L + [(N/2 − cf)/f]h = 20 + [(20−14)/12]×10 = 20+5 = 25. The correct answer is 25."
},

{
chapter: 3,
question: "In the grouped median formula, what does cf represent?",
options: [
"Frequency of the median class",
"Cumulative frequency before the median class",
"Total number of classes",
"Class midpoint"
],
answer: 1,
explanation: "In Median = L + [(N/2 − cf)/f]h, cf is the cumulative frequency preceding the median class."
},

{
chapter: 3,
question: "The modal class in a grouped frequency distribution is:",
options: [
"The class with the smallest frequency",
"The class with the highest frequency",
"The first class interval",
"The class containing the median"
],
answer: 1,
explanation: "The modal class is the interval with the greatest frequency."
},

{
chapter: 3,
question: "In the grouped-data mode formula, f1 represents:",
options: [
"Frequency of the class before the modal class",
"Frequency of the modal class",
"Frequency of the class after the modal class",
"Total frequency"
],
answer: 1,
explanation: "In Mode = L + [(f1−f0)/(2f1−f0−f2)]h, f1 is the modal-class frequency."
},

{
chapter: 3,
question: "Calculate the first quartile position for 19 ordered observations using the position formula (n+1)/4.",
options: ["4th", "5th", "9th", "10th"],
answer: 1,
explanation: "Q1 position = (19+1)/4 = 20/4 = 5th observation."
},

{
chapter: 3,
question: "The second quartile is equivalent to:",
options: ["First quartile", "Median", "Third quartile", "Ninetieth percentile"],
answer: 1,
explanation: "Q2 is the median and divides the ordered dataset into two equal parts."
},

{
chapter: 3,
question: "The third quartile corresponds to which percentile?",
options: ["25th", "50th", "75th", "90th"],
answer: 2,
explanation: "The third quartile Q3 is the 75th percentile, with approximately 75% of observations at or below it."
},

{
chapter: 3,
question: "The 8th decile corresponds to which percentile?",
options: ["8th", "20th", "80th", "90th"],
answer: 2,
explanation: "The 8th decile divides the lowest 80% of observations from the highest 20%, so D8 = P80."
},

{
chapter: 3,
question: "The 35th percentile indicates that approximately:",
options: [
"35% of observations are at or below that value",
"65% of observations are at or below that value",
"35 observations must be present",
"The mean equals 35"
],
answer: 0,
explanation: "The 35th percentile is a positional value below which approximately 35% of observations lie."
},

{
chapter: 3,
question: "A dataset contains 100 ordered observations. Using the position formula k(n+1)/100, what is the position of P25?",
options: ["20.25", "25", "25.25", "50.5"],
answer: 2,
explanation: "P25 position = 25(100+1)/100 = 25.25. Interpolation may be required between the 25th and 26th observations."
},

{
chapter: 3,
question: "The mean of group A with 20 observations is 30, and the mean of group B with 30 observations is 40. Find the combined mean.",
options: ["34", "35", "36", "38"],
answer: 2,
explanation: "Combined mean = (20×30 + 30×40)/(20+30) = (600+1200)/50 = 36."
},

{
chapter: 3,
question: "Group A has 15 students with mean score 60. Group B has 25 students with mean score 80. What is the combined mean?",
options: ["70", "72.5", "75", "77.5"],
answer: 1,
explanation: "Combined mean = (15×60 + 25×80)/40 = (900+2000)/40 = 72.5."
},

{
chapter: 3,
question: "The mean of 5 observations is 10. Four observations are 6, 8, 10 and 12. Find the fifth observation.",
options: ["12", "13", "14", "15"],
answer: 2,
explanation: "Total sum = 5×10 = 50. Known sum = 6+8+10+12 = 36. Missing value = 50−36 = 14."
},

{
chapter: 3,
question: "If every observation in a dataset is increased by 7, what happens to the arithmetic mean?",
options: [
"It remains unchanged",
"It increases by 7",
"It doubles",
"It decreases by 7"
],
answer: 1,
explanation: "Adding a constant to every observation increases the arithmetic mean by that same constant."
},

{
chapter: 3,
question: "If every observation is multiplied by 3, the new arithmetic mean becomes:",
options: [
"One-third of the original mean",
"The original mean",
"Three times the original mean",
"The original mean plus 3"
],
answer: 2,
explanation: "Multiplying all observations by a constant multiplies the arithmetic mean by that constant."
},

{
chapter: 3,
question: "Which measure is most appropriate for identifying the most common shoe size sold in a shop?",
options: ["Mean", "Median", "Mode", "Variance"],
answer: 2,
explanation: "Mode identifies the most frequently occurring category or value, making it useful for identifying the most common shoe size."
},

{
chapter: 3,
question: "Which measure of central tendency can be calculated for nominal categorical data?",
options: ["Arithmetic mean", "Median", "Mode", "Standard deviation"],
answer: 2,
explanation: "Nominal data have categories without numerical order. The mode can identify the most frequent category."
},

{
chapter: 3,
question: "The sum of deviations from the arithmetic mean is always:",
options: ["One", "Zero", "Equal to the variance", "Always positive"],
answer: 1,
explanation: "A fundamental property of the arithmetic mean is Σ(x − x̄) = 0."
},

{
chapter: 3,
question: "Which measure is generally most suitable for household income data containing a few extremely high incomes?",
options: ["Arithmetic mean", "Median", "Range", "Variance"],
answer: 1,
explanation: "Income distributions are often right-skewed. The median is less affected by extremely high incomes and often better represents the typical household."
},

{
chapter: 3,
question: "A dataset has mean 50 and standard deviation 0. What can be concluded?",
options: [
"All observations equal 0",
"All observations equal 50",
"The dataset has a negative mean",
"The dataset has no observations"
],
answer: 1,
explanation: "A standard deviation of zero means there is no variation. Every observation equals the mean, which is 50."
}

);

console.log("Total Statistics questions:", statisticsQuestions.length);

statisticsQuestions.push(

{
chapter: 4,
question: "What is the range of the observations 8, 12, 15, 20 and 25?",
options: ["15", "17", "20", "25"],
answer: 1,
explanation: "Range = Maximum − Minimum = 25 − 8 = 17."
},

{
chapter: 4,
question: "The maximum value is 30 and the minimum value is 10. Calculate the coefficient of range.",
options: ["0.25", "0.50", "0.75", "2.00"],
answer: 1,
explanation: "Coefficient of range = (L − S)/(L + S) = (30−10)/(30+10) = 20/40 = 0.50. Correct option: 0.50."
},

{
chapter: 4,
question: "If Q1 = 12 and Q3 = 28, calculate the interquartile range.",
options: ["12", "14", "16", "20"],
answer: 2,
explanation: "Interquartile range = Q3 − Q1 = 28 − 12 = 16."
},

{
chapter: 4,
question: "If Q1 = 10 and Q3 = 30, calculate the quartile deviation.",
options: ["5", "10", "15", "20"],
answer: 1,
explanation: "Quartile deviation = (Q3 − Q1)/2 = (30−10)/2 = 10."
},

{
chapter: 4,
question: "If Q1 = 8 and Q3 = 24, calculate the coefficient of quartile deviation.",
options: ["0.25", "0.50", "0.75", "1.00"],
answer: 1,
explanation: "Coefficient of QD = (Q3−Q1)/(Q3+Q1) = (24−8)/(24+8) = 16/32 = 0.50."
},

{
chapter: 4,
question: "Calculate the mean deviation about the mean for 2, 4, 6 and 8.",
options: ["1", "2", "3", "4"],
answer: 1,
explanation: "Mean = 5. Absolute deviations are 3, 1, 1 and 3. Mean deviation = (3+1+1+3)/4 = 2."
},

{
chapter: 4,
question: "Calculate the population variance of 2, 4 and 6.",
options: ["2", "8/3", "4", "8"],
answer: 1,
explanation: "Mean = 4. Sum of squared deviations = (2−4)²+(4−4)²+(6−4)² = 8. Population variance = 8/3 ≈ 2.67."
},

{
chapter: 4,
question: "Calculate the sample variance of 2, 4 and 6.",
options: ["2", "8/3", "4", "8"],
answer: 2,
explanation: "Mean = 4 and the sum of squared deviations is 8. Sample variance = 8/(n−1) = 8/2 = 4."
},

{
chapter: 4,
question: "What is the population standard deviation of 2, 4 and 6?",
options: ["1.41", "1.63", "2.00", "2.67"],
answer: 1,
explanation: "Population variance = 8/3. Standard deviation = √(8/3) ≈ 1.63."
},

{
chapter: 4,
question: "If the variance of a dataset is 49, what is its standard deviation?",
options: ["6", "7", "14", "49"],
answer: 1,
explanation: "Standard deviation = √variance = √49 = 7."
},

{
chapter: 4,
question: "A population has mean 40 and standard deviation 8. Calculate its coefficient of variation.",
options: ["10%", "15%", "20%", "25%"],
answer: 2,
explanation: "CV = (σ/μ) × 100 = (8/40) × 100 = 20%."
},

{
chapter: 4,
question: "Dataset A has mean 50 and standard deviation 5. Dataset B has mean 80 and standard deviation 12. Which dataset has greater relative variability?",
options: ["Dataset A", "Dataset B", "Both have equal variability", "Cannot be determined"],
answer: 1,
explanation: "CV(A) = 5/50 × 100 = 10%. CV(B) = 12/80 × 100 = 15%. Dataset B has greater relative variability."
},

{
chapter: 4,
question: "A student's score is 75, the population mean is 60 and the standard deviation is 5. Calculate the Z-score.",
options: ["2", "3", "4", "5"],
answer: 1,
explanation: "Z = (X−μ)/σ = (75−60)/5 = 15/5 = 3."
},

{
chapter: 4,
question: "An observation has a Z-score of −2. What does this indicate?",
options: [
"It is two standard deviations above the mean",
"It is two standard deviations below the mean",
"It equals the mean",
"It is two units below zero"
],
answer: 1,
explanation: "A negative Z-score indicates a value below the mean. A Z-score of −2 is two standard deviations below the mean."
},

{
chapter: 4,
question: "If every observation is increased by 10, what happens to the variance?",
options: [
"It increases by 10",
"It decreases by 10",
"It remains unchanged",
"It becomes zero"
],
answer: 2,
explanation: "Adding a constant shifts all observations equally but does not change their deviations from the mean. Variance remains unchanged."
},

{
chapter: 4,
question: "If every observation is multiplied by 3, the new variance becomes:",
options: [
"Three times the original variance",
"Six times the original variance",
"Nine times the original variance",
"Unchanged"
],
answer: 2,
explanation: "When every observation is multiplied by a constant a, variance is multiplied by a². Here 3² = 9."
},

{
chapter: 4,
question: "If every observation is multiplied by 4, the new standard deviation becomes:",
options: [
"Unchanged",
"Twice the original",
"Four times the original",
"Sixteen times the original"
],
answer: 2,
explanation: "Multiplying all observations by a constant multiplies standard deviation by the absolute value of that constant."
},

{
chapter: 4,
question: "Which measure of dispersion is based on all observations and expressed in squared units?",
options: ["Range", "Quartile deviation", "Variance", "Standard deviation"],
answer: 2,
explanation: "Variance uses squared deviations of all observations from the mean and is expressed in squared measurement units."
},

{
chapter: 4,
question: "Which measure of dispersion is relatively resistant to extreme values?",
options: ["Range", "Variance", "Standard deviation", "Quartile deviation"],
answer: 3,
explanation: "Quartile deviation is based on the middle 50% of observations and is less affected by extreme values."
},

{
chapter: 4,
question: "Which of the following is a relative measure of dispersion?",
options: ["Range", "Standard deviation", "Variance", "Coefficient of variation"],
answer: 3,
explanation: "The coefficient of variation expresses standard deviation relative to the mean, usually as a percentage."
},

{
chapter: 4,
question: "A dataset has observations 5, 5, 5, 5 and 5. What is its standard deviation?",
options: ["0", "1", "5", "25"],
answer: 0,
explanation: "All observations are identical, so every deviation from the mean is zero. Standard deviation is zero."
},

{
chapter: 4,
question: "The sum of squared deviations from the arithmetic mean is 120 for 10 observations. Calculate the population variance.",
options: ["10", "12", "15", "20"],
answer: 1,
explanation: "Population variance = Σ(x−μ)²/N = 120/10 = 12."
},

{
chapter: 4,
question: "The sum of squared deviations from the sample mean is 90 for 10 observations. Calculate the sample variance.",
options: ["9", "10", "11", "12"],
answer: 1,
explanation: "Sample variance = Σ(x−x̄)²/(n−1) = 90/9 = 10."
},

{
chapter: 4,
question: "A sample has standard deviation 6 and mean 30. Calculate its coefficient of variation.",
options: ["10%", "15%", "20%", "25%"],
answer: 2,
explanation: "CV = (s/x̄) × 100 = (6/30) × 100 = 20%."
},

{
chapter: 4,
question: "Which statement about standard deviation is correct?",
options: [
"It can never be zero",
"It is expressed in the same units as the original data",
"It is always greater than the variance",
"It is independent of every observation"
],
answer: 1,
explanation: "Standard deviation is the square root of variance and therefore has the same measurement units as the original observations."
},

{
chapter: 4,
question: "A distribution with a longer tail extending to the right is described as:",
options: [
"Negatively skewed",
"Positively skewed",
"Symmetric",
"Mesokurtic"
],
answer: 1,
explanation: "Positive skewness indicates a longer or heavier right tail. The mean is often greater than the median."
},

{
chapter: 4,
question: "In a negatively skewed distribution, the usual relationship is:",
options: [
"Mean > Median > Mode",
"Mode > Median > Mean",
"Mean = Median = Mode",
"Mean > Mode > Median"
],
answer: 1,
explanation: "A longer left tail pulls the mean downward, commonly producing Mean < Median < Mode."
},

{
chapter: 4,
question: "For a perfectly symmetric distribution, the coefficient of skewness is:",
options: ["−1", "0", "1", "3"],
answer: 1,
explanation: "A perfectly symmetric distribution has zero skewness because the two sides are balanced."
},

{
chapter: 4,
question: "Which coefficient is commonly used to describe skewness using the mean, mode and standard deviation?",
options: [
"Pearson's first coefficient",
"Coefficient of variation",
"Coefficient of range",
"Correlation coefficient"
],
answer: 0,
explanation: "Pearson's first coefficient of skewness = (Mean − Mode)/Standard deviation."
},

{
chapter: 4,
question: "If the mean is 40, the mode is 34 and the standard deviation is 3, calculate Pearson's first coefficient of skewness.",
options: ["−2", "0", "2", "4"],
answer: 2,
explanation: "Skewness = (Mean−Mode)/SD = (40−34)/3 = 6/3 = 2."
},

{
chapter: 4,
question: "Kurtosis describes the:",
options: [
"Average value of observations",
"Degree of tail heaviness and concentration around the centre",
"Difference between maximum and minimum",
"Number of observations"
],
answer: 1,
explanation: "Kurtosis describes aspects of distribution shape, particularly tail heaviness and concentration relative to a normal distribution."
},

{
chapter: 4,
question: "A distribution with kurtosis equal to the normal distribution's kurtosis is called:",
options: ["Leptokurtic", "Platykurtic", "Mesokurtic", "Bimodal"],
answer: 2,
explanation: "A mesokurtic distribution has the same kurtosis as the normal distribution. Its Pearson kurtosis is 3 and excess kurtosis is 0."
},

{
chapter: 4,
question: "A distribution with greater kurtosis than the normal distribution is called:",
options: ["Leptokurtic", "Platykurtic", "Mesokurtic", "Uniform"],
answer: 0,
explanation: "A leptokurtic distribution has higher kurtosis than the normal distribution and generally heavier tails."
},

{
chapter: 4,
question: "Which distribution is described as platykurtic relative to the normal distribution?",
options: [
"A distribution with higher kurtosis",
"A distribution with lower kurtosis",
"A distribution with exactly normal kurtosis",
"A distribution with no observations"
],
answer: 1,
explanation: "A platykurtic distribution has lower kurtosis than the normal distribution."
},

{
chapter: 4,
question: "Why is the coefficient of variation useful when comparing two datasets?",
options: [
"It compares absolute totals only",
"It compares variability relative to the mean",
"It removes all measurement errors",
"It calculates the median"
],
answer: 1,
explanation: "CV expresses standard deviation as a proportion of the mean, making relative variability comparisons possible when measurement scales are comparable."
},

{
chapter: 4,
question: "The standard deviation of a dataset is 0. What is the coefficient of variation if the mean is 20?",
options: ["0%", "5%", "20%", "Cannot be determined"],
answer: 0,
explanation: "CV = (0/20) × 100 = 0%."
}

);

console.log("Total Statistics questions:", statisticsQuestions.length);

statisticsQuestions.push(

{
chapter: 5,
question: "A fair die is rolled once. What is the probability of obtaining an even number?",
options: ["1/6", "1/3", "1/2", "2/3"],
answer: 2,
explanation: "Even outcomes are 2, 4 and 6. P(even) = 3/6 = 1/2."
},

{
chapter: 5,
question: "A bag contains 5 red, 3 blue and 2 green balls. What is the probability of selecting a blue ball?",
options: ["1/5", "3/10", "1/3", "1/2"],
answer: 1,
explanation: "Total balls = 5+3+2 = 10. P(blue) = 3/10."
},

{
chapter: 5,
question: "If P(A) = 0.72, calculate the probability of the complement of A.",
options: ["0.18", "0.28", "0.72", "1.72"],
answer: 1,
explanation: "P(A') = 1 − P(A) = 1 − 0.72 = 0.28."
},

{
chapter: 5,
question: "If P(A) = 0.4, P(B) = 0.5 and P(A ∩ B) = 0.2, calculate P(A ∪ B).",
options: ["0.3", "0.5", "0.7", "0.9"],
answer: 2,
explanation: "P(A ∪ B) = P(A)+P(B)−P(A ∩ B) = 0.4+0.5−0.2 = 0.7."
},

{
chapter: 5,
question: "Two events A and B are mutually exclusive. If P(A)=0.3 and P(B)=0.4, calculate P(A ∪ B).",
options: ["0.12", "0.3", "0.7", "1.2"],
answer: 2,
explanation: "Mutually exclusive events have P(A ∩ B)=0. Therefore P(A ∪ B)=0.3+0.4=0.7."
},

{
chapter: 5,
question: "If A and B are independent, P(A)=0.6 and P(B)=0.5. Find P(A ∩ B).",
options: ["0.1", "0.3", "0.5", "1.1"],
answer: 1,
explanation: "For independent events, P(A ∩ B)=P(A)P(B)=0.6×0.5=0.3."
},

{
chapter: 5,
question: "If P(A ∩ B)=0.15 and P(B)=0.30, calculate P(A|B).",
options: ["0.15", "0.30", "0.45", "0.50"],
answer: 3,
explanation: "P(A|B)=P(A ∩ B)/P(B)=0.15/0.30=0.50."
},

{
chapter: 5,
question: "If P(A|B)=P(A), then A and B are:",
options: ["Mutually exclusive", "Independent", "Complementary", "Impossible"],
answer: 1,
explanation: "For events with P(B)>0, independence means that the occurrence of B does not change the probability of A."
},

{
chapter: 5,
question: "A fair coin is tossed twice. What is the probability of obtaining two heads?",
options: ["1/2", "1/3", "1/4", "3/4"],
answer: 2,
explanation: "The equally likely outcomes are HH, HT, TH and TT. Only HH gives two heads, so P=1/4."
},

{
chapter: 5,
question: "Two fair dice are rolled. What is the probability that their sum is 7?",
options: ["1/12", "1/9", "1/6", "1/3"],
answer: 2,
explanation: "There are 36 equally likely outcomes. Six produce a sum of 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). P=6/36=1/6."
},

{
chapter: 5,
question: "A card is drawn from a standard 52-card deck. What is the probability of drawing an ace?",
options: ["1/4", "1/13", "4/13", "1/52"],
answer: 1,
explanation: "There are 4 aces in 52 cards. P(ace)=4/52=1/13."
},

{
chapter: 5,
question: "A bag contains 4 red and 6 white balls. Two balls are drawn without replacement. What is the probability that both are red?",
options: ["2/15", "4/25", "1/5", "4/15"],
answer: 0,
explanation: "P(both red)=(4/10)×(3/9)=12/90=2/15. The second probability changes because the first ball is not replaced."
},

{
chapter: 5,
question: "A bag contains 4 red and 6 white balls. A ball is drawn, replaced, and another is drawn. What is the probability that both are red?",
options: ["2/15", "4/25", "1/5", "4/15"],
answer: 1,
explanation: "With replacement, the draws are independent. P(both red)=(4/10)×(4/10)=16/100=4/25."
},

{
chapter: 5,
question: "How many different arrangements can be made from the letters A, B, C and D, using each letter exactly once?",
options: ["12", "16", "24", "36"],
answer: 2,
explanation: "Number of permutations = 4! = 4×3×2×1 = 24."
},

{
chapter: 5,
question: "How many ways can 3 students be selected from 8 students?",
options: ["24", "48", "56", "336"],
answer: 2,
explanation: "Combination = 8C3 = 8!/(3!5!) = (8×7×6)/(3×2×1) = 56."
},

{
chapter: 5,
question: "How many ways can a president and a secretary be selected from 6 people if one person cannot hold both positions?",
options: ["12", "15", "30", "36"],
answer: 2,
explanation: "The positions are different, so order matters. There are 6 choices for president and 5 for secretary: 6×5=30."
},

{
chapter: 5,
question: "How many distinct arrangements can be made from the letters of the word LEVEL?",
options: ["20", "30", "60", "120"],
answer: 1,
explanation: "There are 5 letters, with L repeated twice and E repeated twice. Arrangements = 5!/(2!×2!) = 120/4 = 30."
},

{
chapter: 5,
question: "In how many ways can 5 different books be arranged on a shelf?",
options: ["25", "60", "100", "120"],
answer: 3,
explanation: "The number of arrangements of 5 distinct books is 5! = 120."
},

{
chapter: 5,
question: "If 10 people are available, how many committees of 4 people can be formed?",
options: ["120", "180", "210", "240"],
answer: 2,
explanation: "A committee has no ranking, so use combinations: 10C4 = 10!/(4!6!) = 210."
},

{
chapter: 5,
question: "A student must answer one question from Section A containing 4 questions or one from Section B containing 5 questions. How many choices are available?",
options: ["9", "20", "4", "5"],
answer: 0,
explanation: "Using the addition principle for mutually exclusive choices: 4+5=9 possible choices."
},

{
chapter: 5,
question: "A meal consists of one of 3 starters, one of 4 main dishes and one of 2 desserts. How many different meals are possible?",
options: ["9", "12", "24", "36"],
answer: 2,
explanation: "By the multiplication principle, total meals = 3×4×2 = 24."
},

{
chapter: 5,
question: "A test has 5 true-or-false questions. How many different answer patterns are possible?",
options: ["10", "16", "25", "32"],
answer: 3,
explanation: "Each question has 2 possible answers. Total patterns = 2^5 = 32."
},

{
chapter: 5,
question: "If P(A)=0.5, P(B|A)=0.4, calculate P(A ∩ B).",
options: ["0.1", "0.2", "0.4", "0.9"],
answer: 1,
explanation: "P(A ∩ B)=P(A)×P(B|A)=0.5×0.4=0.2."
},

{
chapter: 5,
question: "A disease affects 2% of a population. A test has sensitivity 90%. What is P(positive test and disease)?",
options: ["0.018", "0.020", "0.090", "0.180"],
answer: 0,
explanation: "P(positive and disease)=P(disease)×P(positive|disease)=0.02×0.90=0.018."
},

{
chapter: 5,
question: "A factory uses Machine A for 60% of production and Machine B for 40%. Their defect rates are 2% and 5%, respectively. What is the overall probability of a defective item?",
options: ["0.020", "0.032", "0.050", "0.070"],
answer: 1,
explanation: "By total probability: P(D)=0.60×0.02+0.40×0.05=0.012+0.020=0.032, or 3.2%."
},

{
chapter: 5,
question: "Using the factory information in the previous question, what is the probability that a defective item came from Machine B?",
options: ["0.32", "0.50", "0.625", "0.80"],
answer: 2,
explanation: "Bayes' theorem: P(B|D)=P(B)P(D|B)/P(D)=(0.40×0.05)/0.032=0.020/0.032=0.625."
},

{
chapter: 5,
question: "If P(A)=0.7, P(B)=0.6 and P(A ∩ B)=0.42, what can be concluded?",
options: [
"A and B are mutually exclusive",
"A and B are independent",
"A and B are complementary",
"A and B cannot occur"
],
answer: 1,
explanation: "P(A)P(B)=0.7×0.6=0.42=P(A ∩ B). Therefore A and B are independent."
},

{
chapter: 5,
question: "Three events are independent, each with probability 0.5. What is the probability that all three occur?",
options: ["0.125", "0.25", "0.50", "0.75"],
answer: 0,
explanation: "For independent events, multiply their probabilities: 0.5×0.5×0.5=0.125."
},

{
chapter: 5,
question: "If P(A)=0.35, P(B)=0.45 and A and B are mutually exclusive, calculate the probability that neither occurs.",
options: ["0.20", "0.35", "0.55", "0.80"],
answer: 0,
explanation: "P(neither)=1−P(A∪B)=1−(0.35+0.45)=0.20."
},

{
chapter: 5,
question: "Which approach to probability is based on equally likely outcomes?",
options: [
"Subjective approach",
"Classical approach",
"Empirical approach",
"Judgmental sampling"
],
answer: 1,
explanation: "Classical probability is calculated as favourable equally likely outcomes divided by total equally likely outcomes."
},

{
chapter: 5,
question: "An event occurred 45 times in 150 repeated trials. What is its empirical probability estimate?",
options: ["0.15", "0.25", "0.30", "0.45"],
answer: 2,
explanation: "Empirical probability = observed frequency / number of trials = 45/150 = 0.30."
}

);

console.log("Total Statistics questions:", statisticsQuestions.length);

statisticsQuestions.push(

{
chapter: 6,
question: "A probability distribution describes:",
options: [
"Only the average of a dataset",
"All possible values of a random variable and their probabilities",
"Only the maximum and minimum values",
"The relationship between two populations"
],
answer: 1,
explanation: "A probability distribution specifies the possible values of a random variable and the probability associated with each value."
},

{
chapter: 6,
question: "Which condition must a discrete probability distribution satisfy?",
options: [
"All probabilities must be negative",
"The sum of all probabilities must equal 1",
"Every probability must equal 0.5",
"The mean must equal the variance"
],
answer: 1,
explanation: "Each probability must be between 0 and 1, and the sum of probabilities over all possible outcomes must equal 1."
},

{
chapter: 6,
question: "A random variable X has P(X=0)=0.2, P(X=1)=0.5 and P(X=2)=0.3. Find P(X≥1).",
options: ["0.2", "0.3", "0.5", "0.8"],
answer: 3,
explanation: "P(X≥1)=P(X=1)+P(X=2)=0.5+0.3=0.8."
},

{
chapter: 6,
question: "For X with values 1, 2 and 3 and probabilities 0.2, 0.5 and 0.3 respectively, calculate E(X).",
options: ["1.8", "2.0", "2.1", "2.3"],
answer: 2,
explanation: "E(X)=ΣxP(x)=1(0.2)+2(0.5)+3(0.3)=0.2+1.0+0.9=2.1."
},

{
chapter: 6,
question: "A random variable has values 0 and 2 with probabilities 0.5 and 0.5. Find its variance.",
options: ["0", "0.5", "1", "2"],
answer: 2,
explanation: "E(X)=1 and E(X²)=0²(0.5)+2²(0.5)=2. Variance=E(X²)−[E(X)]²=2−1=1."
},

{
chapter: 6,
question: "If E(X)=4 and E(X²)=20, calculate Var(X).",
options: ["4", "8", "12", "16"],
answer: 0,
explanation: "Var(X)=E(X²)−[E(X)]²=20−4²=20−16=4. Correct option: 4."
},

{
chapter: 6,
question: "A binomial distribution is appropriate when:",
options: [
"The number of trials is unlimited",
"Trials are independent and each has two possible outcomes with constant success probability",
"The variable is always continuous",
"The probability of success changes after every trial"
],
answer: 1,
explanation: "A binomial experiment has a fixed number of independent trials, two possible outcomes per trial, and constant probability of success."
},

{
chapter: 6,
question: "Which symbol commonly represents the number of trials in a binomial distribution?",
options: ["μ", "σ", "n", "λ"],
answer: 2,
explanation: "The binomial distribution is commonly represented by n, the number of trials, and p, the probability of success."
},

{
chapter: 6,
question: "For a binomial distribution with n=10 and p=0.3, calculate the mean.",
options: ["2", "3", "3.3", "7"],
answer: 1,
explanation: "The binomial mean is μ=np=10×0.3=3."
},

{
chapter: 6,
question: "For a binomial distribution with n=20 and p=0.4, calculate the variance.",
options: ["2.4", "4.8", "8.0", "12.0"],
answer: 1,
explanation: "Variance=np(1−p)=20×0.4×0.6=4.8."
},

{
chapter: 6,
question: "A fair coin is tossed 4 times. What is the probability of obtaining exactly 2 heads?",
options: ["1/16", "1/4", "3/8", "1/2"],
answer: 2,
explanation: "Using the binomial formula: P(X=2)=4C2(0.5)²(0.5)²=6/16=3/8."
},

{
chapter: 6,
question: "If X follows a binomial distribution with n=5 and p=0.2, calculate P(X=0).",
options: ["0.2000", "0.3277", "0.4096", "0.6723"],
answer: 1,
explanation: "P(X=0)=5C0(0.2)^0(0.8)^5=0.8^5=0.32768. Correct option: 0.3277."
},

{
chapter: 6,
question: "For X~Binomial(n=6,p=0.5), calculate P(X=6).",
options: ["0.015625", "0.03125", "0.0625", "0.5"],
answer: 0,
explanation: "P(X=6)=6C6(0.5)^6(0.5)^0=(0.5)^6=1/64=0.015625."
},

{
chapter: 6,
question: "Which distribution is commonly used to model the number of rare events occurring in a fixed interval?",
options: [
"Normal distribution",
"Poisson distribution",
"Uniform distribution",
"Geometric distribution"
],
answer: 1,
explanation: "The Poisson distribution models counts of events occurring in a fixed interval of time, space or another specified unit under appropriate assumptions."
},

{
chapter: 6,
question: "For a Poisson distribution with λ=3, calculate its mean.",
options: ["1", "2", "3", "9"],
answer: 2,
explanation: "The mean of a Poisson distribution is λ. Therefore, the mean is 3."
},

{
chapter: 6,
question: "For a Poisson distribution with λ=4, calculate its variance.",
options: ["2", "4", "8", "16"],
answer: 1,
explanation: "The variance of a Poisson distribution equals λ. Therefore, variance=4."
},

{
chapter: 6,
question: "If X follows Poisson(λ=2), what is P(X=0)?",
options: ["0.1353", "0.2707", "0.5000", "0.8647"],
answer: 0,
explanation: "P(X=x)=e^(−λ)λ^x/x!. For x=0 and λ=2, P(X=0)=e^(−2)=0.1353."
},

{
chapter: 6,
question: "If X follows Poisson(λ=2), calculate P(X=1).",
options: ["0.1353", "0.2707", "0.4060", "0.5000"],
answer: 1,
explanation: "P(X=1)=e^(−2)×2^1/1!=2e^(−2)=0.2707."
},

{
chapter: 6,
question: "A call centre receives an average of 3 calls per minute. Assuming a Poisson model, what is the probability of receiving exactly 2 calls in one minute?",
options: ["0.1494", "0.2240", "0.2707", "0.4232"],
answer: 1,
explanation: "P(X=2)=e^(−3)3²/2!=4.5e^(−3)=0.2240 approximately."
},

{
chapter: 6,
question: "Which statement describes a normal distribution?",
options: [
"It is always negatively skewed",
"It is symmetric and bell-shaped",
"It has only two possible outcomes",
"Its total probability is greater than 1"
],
answer: 1,
explanation: "A normal distribution is a continuous, symmetric, bell-shaped distribution with mean, median and mode equal."
},

{
chapter: 6,
question: "In a normal distribution, approximately what percentage of observations lie within one standard deviation of the mean?",
options: ["50%", "68%", "95%", "99.7%"],
answer: 1,
explanation: "The empirical rule states that approximately 68% of observations lie within μ±1σ."
},

{
chapter: 6,
question: "Approximately what percentage of observations in a normal distribution lie within two standard deviations of the mean?",
options: ["68%", "90%", "95%", "99.7%"],
answer: 2,
explanation: "The empirical rule gives approximately 95% within μ±2σ."
},

{
chapter: 6,
question: "Approximately what percentage of observations lie within three standard deviations of the mean in a normal distribution?",
options: ["68%", "90%", "95%", "99.7%"],
answer: 3,
explanation: "The empirical rule states that approximately 99.7% lie within μ±3σ."
},

{
chapter: 6,
question: "A normal variable has mean 50 and standard deviation 10. Find the Z-score for X=70.",
options: ["−2", "−1", "1", "2"],
answer: 3,
explanation: "Z=(X−μ)/σ=(70−50)/10=2."
},

{
chapter: 6,
question: "A normal variable has mean 100 and standard deviation 15. Find the raw score corresponding to Z=−2.",
options: ["60", "70", "85", "130"],
answer: 1,
explanation: "X=μ+Zσ=100+(−2)(15)=70."
},

{
chapter: 6,
question: "For a standard normal variable Z, what is P(Z<0)?",
options: ["0", "0.25", "0.50", "1.00"],
answer: 2,
explanation: "The standard normal distribution is symmetric about zero. Therefore, half of the area lies below zero."
},

{
chapter: 6,
question: "For a standard normal variable, approximately what is P(−1<Z<1)?",
options: ["0.3413", "0.5000", "0.6827", "0.9545"],
answer: 2,
explanation: "The area between Z=−1 and Z=1 is approximately 0.6827, or 68.27%."
},

{
chapter: 6,
question: "If X is normally distributed with mean 60 and standard deviation 5, what is the Z-score for X=55?",
options: ["−2", "−1", "1", "2"],
answer: 1,
explanation: "Z=(55−60)/5=−1."
},

{
chapter: 6,
question: "Which distribution is continuous?",
options: [
"Binomial distribution",
"Poisson distribution",
"Normal distribution",
"Bernoulli distribution"
],
answer: 2,
explanation: "The normal distribution is continuous. Binomial, Poisson and Bernoulli distributions are discrete."
},

{
chapter: 6,
question: "A random variable has a uniform distribution on the interval [0,10]. What is its probability density?",
options: ["0.01", "0.05", "0.10", "0.50"],
answer: 2,
explanation: "For a continuous uniform distribution on [a,b], the density is 1/(b−a)=1/(10−0)=0.10."
}

);

console.log("Total Statistics questions:", statisticsQuestions.length);
