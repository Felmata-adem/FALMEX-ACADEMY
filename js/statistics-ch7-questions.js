statisticsQuestions.push(

{
chapter: 7,
question: "A sample of five farms produces 12, 15, 14, 16 and 13 tonnes of crop. What is the sample mean?",
options: ["12 tonnes", "13 tonnes", "14 tonnes", "15 tonnes"],
answer: 2,
explanation: "The sample mean is the sum divided by the number of observations: (12+15+14+16+13)/5 = 70/5 = 14 tonnes."
},

{
chapter: 7,
question: "A sample of 100 plots has a mean soil moisture of 25%. The known population standard deviation is 5%. What is the standard error of the mean?",
options: ["0.05%", "0.25%", "0.50%", "5.00%"],
answer: 2,
explanation: "SE = σ/√n = 5/√100 = 5/10 = 0.5 percentage points."
},

{
chapter: 7,
question: "Using a sample mean of 25%, standard error of 0.5%, and Z critical value of 1.96, what is the 95% confidence interval?",
options: ["[24.02%, 25.98%]", "[23.50%, 26.50%]", "[24.50%, 25.50%]", "[22.04%, 27.96%]"],
answer: 0,
explanation: "Margin of error = 1.96 × 0.5 = 0.98. The interval is 25 ± 0.98 = [24.02%, 25.98%]."
},

{
chapter: 7,
question: "A sample contains 18 observations. What are the degrees of freedom for a one-sample t procedure?",
options: ["16", "17", "18", "19"],
answer: 1,
explanation: "For a one-sample t procedure, degrees of freedom are df = n − 1 = 18 − 1 = 17."
},

{
chapter: 7,
question: "A researcher concludes that a water treatment system reduces contamination when, in reality, it does not. What type of error has occurred?",
options: ["Type I error", "Type II error", "Sampling error only", "Measurement accuracy"],
answer: 0,
explanation: "A Type I error occurs when a true null hypothesis is rejected. The researcher incorrectly concludes that the treatment works."
},

{
chapter: 7,
question: "A researcher wants to test whether the average river turbidity exceeds 10 units. Which alternative hypothesis is appropriate?",
options: ["H₁: μ < 10", "H₁: μ ≠ 10", "H₁: μ > 10", "H₁: μ = 10"],
answer: 2,
explanation: "The word exceeds indicates a right-tailed test. Therefore, the alternative hypothesis is H₁: μ > 10."
},

{
chapter: 7,
question: "A sample of 36 households has a mean water consumption of 55 litres. The hypothesized mean is 50 litres and the known population standard deviation is 12 litres. Calculate the Z statistic.",
options: ["1.50", "2.00", "2.50", "3.00"],
answer: 2,
explanation: "SE = 12/√36 = 2. Z = (55 − 50)/2 = 2.5."
},

{
chapter: 7,
question: "A sample of 25 plots has a mean soil pH of 6.4 and a sample standard deviation of 0.5. Test against a hypothesized mean of 6.0. What is the t statistic?",
options: ["2.0", "3.0", "4.0", "5.0"],
answer: 2,
explanation: "SE = s/√n = 0.5/5 = 0.1. Therefore, t = (6.4 − 6.0)/0.1 = 4.0."
},

{
chapter: 7,
question: "A hypothesis test produces a p-value of 0.07. At a significance level of 0.05, what is the correct decision?",
options: ["Reject H₀", "Do not reject H₀", "Accept H₁ as certainly true", "Increase the sample mean"],
answer: 1,
explanation: "Because p = 0.07 is greater than α = 0.05, there is insufficient evidence to reject the null hypothesis."
},

{
chapter: 7,
question: "What does a 95% confidence level mean in repeated sampling?",
options: ["95% of individual observations lie in the interval", "95% of calculated intervals from repeated samples contain the true parameter", "The population mean changes by 95%", "The sample mean is correct with absolute certainty"],
answer: 1,
explanation: "In repeated sampling, approximately 95% of confidence intervals constructed using this method will contain the true population parameter."
},

{
chapter: 7,
question: "Which formula is used to calculate the standard error of the sample mean when the population standard deviation is known?",
options: ["SE = σ/n", "SE = σ/√n", "SE = n/σ", "SE = σ√n"],
answer: 1,
explanation: "When population standard deviation σ is known, the standard error of the sample mean is σ divided by the square root of sample size."
},

{
chapter: 7,
question: "Which distribution is generally used for a one-sample mean test when the population standard deviation is unknown and the population is approximately normal?",
options: ["Uniform distribution", "Poisson distribution", "Student's t-distribution", "Binomial distribution"],
answer: 2,
explanation: "The one-sample t-distribution is used when σ is unknown and the sample standard deviation s is used to estimate it."
},

{
chapter: 7,
question: "If a sample has 30 observations, what are the degrees of freedom for a one-sample t-test?",
options: ["28", "29", "30", "31"],
answer: 1,
explanation: "For a one-sample t-test, df = n − 1 = 30 − 1 = 29."
},

{
chapter: 7,
question: "What is the significance level α in hypothesis testing?",
options: ["The probability of a Type I error", "The probability that the alternative hypothesis is true", "The sample size", "The observed sample mean"],
answer: 0,
explanation: "The significance level α is the maximum probability of rejecting a true null hypothesis, which is a Type I error."
},

{
chapter: 7,
question: "A Type II error occurs when a researcher:",
options: ["Rejects a true null hypothesis", "Fails to reject a false null hypothesis", "Correctly rejects a false null hypothesis", "Uses a large sample"],
answer: 1,
explanation: "A Type II error occurs when the null hypothesis is false but the researcher fails to reject it."
},

{
chapter: 7,
question: "What is the statistical power of a hypothesis test?",
options: ["α", "β", "1 − β", "1 − α"],
answer: 2,
explanation: "Power is 1 − β. It is the probability of correctly rejecting a false null hypothesis."
},

{
chapter: 7,
question: "A researcher tests whether the mean soil pH is different from 6.5. Which alternative hypothesis is appropriate?",
options: ["H₁: μ > 6.5", "H₁: μ < 6.5", "H₁: μ ≠ 6.5", "H₁: μ = 6.5"],
answer: 2,
explanation: "The phrase different from indicates a two-tailed test, so the alternative hypothesis is μ ≠ 6.5."
},

{
chapter: 7,
question: "If the p-value is 0.02 and the significance level is 0.05, what is the decision?",
options: ["Do not reject H₀", "Reject H₀", "Increase α to 0.10 before deciding", "The result is automatically invalid"],
answer: 1,
explanation: "Since p = 0.02 is less than α = 0.05, reject the null hypothesis. The result is statistically significant at the 5% level."
},

{
chapter: 7,
question: "If the sample size increases while the population standard deviation remains constant, what generally happens to the standard error of the sample mean?",
options: ["It increases", "It decreases", "It remains exactly constant", "It becomes equal to the population mean"],
answer: 1,
explanation: "SE = σ/√n. Increasing n increases the denominator, so the standard error decreases."
},

{
chapter: 7,
question: "A confidence interval for a population mean is calculated as 40 ± 3. What is the interval?",
options: ["[37, 43]", "[40, 43]", "[3, 40]", "[36, 44]"],
answer: 0,
explanation: "The lower limit is 40 − 3 = 37 and the upper limit is 40 + 3 = 43."
}

);

console.log("Chapter 7 Statistics questions added:", statisticsQuestions.length);
