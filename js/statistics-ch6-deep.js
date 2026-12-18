notesData.statistics.chapters.push({
title: "Chapter 6: Probability Distribution",
content: `
<h2>CHAPTER 6: PROBABILITY DISTRIBUTION</h2>

<h3>Learning Objectives</h3>
<p>After completing this chapter, students should be able to:</p>
<ul>
<li>Define random variables and probability distributions.</li>
<li>Distinguish discrete and continuous random variables.</li>
<li>Construct and interpret probability mass functions and density functions.</li>
<li>Calculate expected values, variances and standard deviations.</li>
<li>Apply the Binomial and Poisson distributions.</li>
<li>Understand the Normal, Chi-square and Student's t distributions.</li>
<li>Calculate probabilities using standard normal scores and probability tables.</li>
<li>Apply probability distributions to environmental and natural resource research.</li>
</ul>

<h2>6.1. Definition of Random Variable and Probability Distribution</h2>

<h3>6.1.1. Random Variable</h3>
<p>A random variable is a numerical function that assigns a real number to each possible outcome of a random experiment. It is commonly represented by a capital letter such as X or Y.</p>
<p>Examples in natural resource management:</p>
<ul>
<li>X = number of trees surviving in a restoration plot.</li>
<li>X = amount of rainfall recorded in a day.</li>
<li>X = number of seeds germinating in a sample.</li>
<li>X = soil moisture percentage measured at a sampling point.</li>
<li>X = number of erosion incidents observed in a watershed.</li>
</ul>

<h3>6.1.2. Probability Distribution</h3>
<p>A probability distribution describes all possible values of a random variable and the probability associated with each value or range of values.</p>
<p>The sum or total probability of all possible outcomes must equal 1.</p>

<h3>Types of Random Variables</h3>
<table>
<tr><th>Discrete random variable</th><th>Continuous random variable</th></tr>
<tr><td>Takes countable values.</td><td>Takes values throughout an interval.</td></tr>
<tr><td>Usually obtained by counting.</td><td>Usually obtained by measurement.</td></tr>
<tr><td>May take 0, 1, 2, 3, ...</td><td>May take decimal and fractional values.</td></tr>
<tr><td>Examples: number of trees, seeds or farms.</td><td>Examples: rainfall, height, temperature and soil moisture.</td></tr>
</table>

<h3>Worked Example 1: Identifying Random Variables</h3>
<p>Classify the following variables:</p>
<ol>
<li>Number of trees in a plot.</li>
<li>Height of a tree in metres.</li>
<li>Number of households using irrigation.</li>
<li>Daily rainfall in millimetres.</li>
<li>Soil temperature in degrees Celsius.</li>
</ol>
<p><b>Answers:</b></p>
<ul>
<li>Number of trees: Discrete.</li>
<li>Tree height: Continuous.</li>
<li>Number of irrigating households: Discrete.</li>
<li>Rainfall: Continuous.</li>
<li>Soil temperature: Continuous.</li>
</ul>

<h2>6.1.3. Discrete Random Variable and Probability Mass Function (PMF)</h2>
<p>A discrete random variable has a probability mass function, abbreviated PMF. It gives the probability that X takes a particular value.</p>
<p><b>Notation:</b> P(X = x) = p(x).</p>

<h3>Properties of a Valid PMF</h3>
<ol>
<li>Every probability must be non-negative: P(X = x) ≥ 0.</li>
<li>The sum of all probabilities must equal 1: Σp(x) = 1.</li>
<li>Each probability must not exceed 1.</li>
</ol>

<h3>Worked Example 2: Checking a Probability Distribution</h3>
<p>Suppose the number of surviving seedlings X has the following distribution:</p>
<table>
<tr><th>X</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>
<tr><th>P(X=x)</th><td>0.10</td><td>0.20</td><td>0.40</td><td>0.30</td></tr>
</table>
<p>Check whether this is a valid probability distribution.</p>
<p><b>Step 1:</b> Add all probabilities.</p>
<p>0.10 + 0.20 + 0.40 + 0.30 = 1.00.</p>
<p><b>Step 2:</b> Check that every probability is between 0 and 1.</p>
<p>All probabilities satisfy this condition.</p>
<p><b>Conclusion:</b> This is a valid probability distribution.</p>

<h3>Worked Example 3: Finding a Missing Probability</h3>
<p>A random variable X takes the values 0, 1, 2 and 3. The probabilities are 0.15, 0.25, 0.35 and k respectively. Find k.</p>
<p>For a valid PMF, the probabilities must sum to 1.</p>
<p>0.15 + 0.25 + 0.35 + k = 1.</p>
<p>0.75 + k = 1.</p>
<p><b>k = 1 − 0.75 = 0.25.</b></p>

<h3>6.1.4. Cumulative Distribution Function (CDF)</h3>
<p>The cumulative distribution function gives the probability that a random variable is less than or equal to a specified value.</p>
<p><b>F(x) = P(X ≤ x).</b></p>
<p>For a discrete random variable:</p>
<p>F(x) = Σ P(X = t), for all possible t ≤ x.</p>

<h3>Worked Example 4: Constructing a CDF</h3>
<p>Given:</p>
<table>
<tr><th>X</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>
<tr><th>P(X=x)</th><td>0.10</td><td>0.20</td><td>0.40</td><td>0.30</td></tr>
</table>
<p>Calculate the cumulative probabilities.</p>
<ul>
<li>F(0) = P(X ≤ 0) = 0.10.</li>
<li>F(1) = 0.10 + 0.20 = 0.30.</li>
<li>F(2) = 0.10 + 0.20 + 0.40 = 0.70.</li>
<li>F(3) = 0.10 + 0.20 + 0.40 + 0.30 = 1.00.</li>
</ul>
<table>
<tr><th>x</th><th>F(x)</th></tr>
<tr><td>0</td><td>0.10</td></tr>
<tr><td>1</td><td>0.30</td></tr>
<tr><td>2</td><td>0.70</td></tr>
<tr><td>3</td><td>1.00</td></tr>
</table>
<p>The CDF never decreases and approaches 1 as x increases.</p>

<h2>6.1.5. Continuous Random Variable and Probability Density Function (PDF)</h2>
<p>A continuous random variable can take infinitely many possible values within an interval. Its probability distribution is described by a probability density function (PDF), written as f(x).</p>
<p>Unlike a discrete variable, the probability at one exact point is zero for a continuous random variable:</p>
<p>P(X = a) = 0.</p>
<p>Probabilities are calculated over intervals by finding the area under the density curve.</p>

<h3>Properties of a PDF</h3>
<ul>
<li>f(x) ≥ 0 for every x.</li>
<li>The total area under the density curve equals 1.</li>
<li>P(a ≤ X ≤ b) = ∫ from a to b f(x) dx.</li>
<li>For a continuous variable, including or excluding interval endpoints does not change the probability.</li>
</ul>

<h3>Worked Example 5: Uniform Distribution</h3>
<p>Suppose rainfall X is uniformly distributed between 0 and 10 mm. Its density is:</p>
<p>f(x) = 1/10 for 0 ≤ x ≤ 10, and 0 elsewhere.</p>
<p>Find P(2 ≤ X ≤ 6).</p>
<p><b>Step 1:</b> Use the area formula.</p>
<p>P(2 ≤ X ≤ 6) = ∫ from 2 to 6 (1/10) dx.</p>
<p><b>Step 2:</b> Integrate.</p>
<p>= (1/10)(6 − 2).</p>
<p><b>= 0.4 = 40%.</b></p>

<h3>Worked Example 6: Finding a PDF Constant</h3>
<p>Let f(x) = kx for 0 ≤ x ≤ 2, and 0 elsewhere. Find k.</p>
<p><b>Step 1:</b> The total area must equal 1.</p>
<p>∫ from 0 to 2 kx dx = 1.</p>
<p><b>Step 2:</b> Integrate.</p>
<p>k[x²/2] from 0 to 2 = 1.</p>
<p>k(4/2) = 1.</p>
<p>2k = 1.</p>
<p><b>k = 0.5.</b></p>
<p>Therefore, f(x) = 0.5x for 0 ≤ x ≤ 2.</p>

<h3>6.1.6. Relationship Between PDF and CDF</h3>
<p>For a continuous random variable:</p>
<p>F(x) = ∫ from −∞ to x f(t) dt.</p>
<p>Where the derivative exists:</p>
<p>f(x) = dF(x)/dx.</p>
<p>The probability between two values is:</p>
<p>P(a ≤ X ≤ b) = F(b) − F(a).</p>

<h2>6.2. Expectation, Mean and Variance of a Random Variable</h2>

<h3>6.2.1. Expected Value or Mean</h3>
<p>The expected value is the long-run average value of a random variable over many repetitions under the same probability model. It is also called the theoretical mean.</p>

<p><b>For a discrete random variable:</b></p>
<p>E(X) = μ = Σ xP(X=x).</p>

<p><b>For a continuous random variable:</b></p>
<p>E(X) = μ = ∫ from −∞ to ∞ x f(x) dx.</p>

<h3>Worked Example 7: Expected Number of Surviving Trees</h3>
<p>Suppose X is the number of surviving trees in a small experimental group:</p>
<table>
<tr><th>X</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>
<tr><th>P(X=x)</th><td>0.10</td><td>0.20</td><td>0.40</td><td>0.30</td></tr>
</table>
<p>Calculate E(X).</p>
<p><b>Step 1:</b> Multiply each value by its probability.</p>
<p>0(0.10) = 0.</p>
<p>1(0.20) = 0.20.</p>
<p>2(0.40) = 0.80.</p>
<p>3(0.30) = 0.90.</p>
<p><b>Step 2:</b> Add the products.</p>
<p>E(X) = 0 + 0.20 + 0.80 + 0.90.</p>
<p><b>E(X) = 1.90 trees.</b></p>
<p>Interpretation: The theoretical average number of surviving trees per experimental group is 1.9.</p>

<h3>6.2.2. Expected Value of a Function</h3>
<p>For a discrete random variable:</p>
<p>E[g(X)] = Σ g(x)P(X=x).</p>
<p>For a continuous random variable:</p>
<p>E[g(X)] = ∫ g(x)f(x)dx.</p>
<p>An important distinction is:</p>
<p>E(X²) is generally not equal to [E(X)]².</p>

<h3>Worked Example 8: Calculating E(X²)</h3>
<p>Given:</p>
<table>
<tr><th>X</th><td>−1</td><td>0</td><td>1</td></tr>
<tr><th>P(X=x)</th><td>0.20</td><td>0.50</td><td>0.30</td></tr>
</table>
<p>Calculate E(X²).</p>
<p>E(X²) = (−1)²(0.20) + 0²(0.50) + 1²(0.30).</p>
<p>= 1(0.20) + 0 + 1(0.30).</p>
<p><b>E(X²) = 0.50.</b></p>
<p>Now E(X) = (−1)(0.20) + 0(0.50) + 1(0.30) = 0.10.</p>
<p>[E(X)]² = 0.10² = 0.01.</p>
<p>Therefore, E(X²) = 0.50 is not equal to [E(X)]² = 0.01.</p>

<h3>6.2.3. Properties of Expected Value</h3>
<ul>
<li>E(c) = c, where c is a constant.</li>
<li>E(aX) = aE(X).</li>
<li>E(X + c) = E(X) + c.</li>
<li>E(aX + b) = aE(X) + b.</li>
<li>E(X + Y) = E(X) + E(Y), whether or not X and Y are independent, provided the expectations exist.</li>
</ul>

<h3>Worked Example 9: Expected Total Rainfall</h3>
<p>Suppose the expected rainfall on Monday is 8 mm and on Tuesday is 12 mm. Find the expected total rainfall over the two days.</p>
<p>E(X + Y) = E(X) + E(Y).</p>
<p>= 8 + 12.</p>
<p><b>= 20 mm.</b></p>

<h3>6.2.4. Variance of a Random Variable</h3>
<p>Variance measures the spread of possible values around the expected value.</p>
<p><b>Definition:</b></p>
<p>Var(X) = E[(X − μ)²].</p>
<p>An alternative calculation formula is:</p>
<p><b>Var(X) = E(X²) − [E(X)]².</b></p>

<p>For a discrete variable:</p>
<p>Var(X) = Σ (x − μ)²P(X=x).</p>

<h3>Worked Example 10: Variance and Standard Deviation</h3>
<p>Use the following distribution:</p>
<table>
<tr><th>X</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>
<tr><th>P(X=x)</th><td>0.10</td><td>0.20</td><td>0.40</td><td>0.30</td></tr>
</table>
<p>From Worked Example 7, μ = 1.9.</p>
<p><b>Step 1:</b> Calculate E(X²).</p>
<p>E(X²) = 0²(0.10) + 1²(0.20) + 2²(0.40) + 3²(0.30).</p>
<p>= 0 + 0.20 + 1.60 + 2.70.</p>
<p>= 4.50.</p>
<p><b>Step 2:</b> Calculate variance.</p>
<p>Var(X) = E(X²) − μ².</p>
<p>= 4.50 − (1.90)².</p>
<p>= 4.50 − 3.61.</p>
<p><b>Variance = 0.89 trees².</b></p>
<p><b>Step 3:</b> Calculate standard deviation.</p>
<p>SD(X) = √0.89.</p>
<p><b>SD(X) ≈ 0.943.</b></p>

<h3>6.2.5. Properties of Variance</h3>
<ul>
<li>Var(X) ≥ 0.</li>
<li>Var(c) = 0 for a constant c.</li>
<li>Var(X + c) = Var(X).</li>
<li>Var(aX) = a²Var(X).</li>
<li>Var(aX + b) = a²Var(X).</li>
<li>If X and Y are independent, Var(X + Y) = Var(X) + Var(Y).</li>
</ul>

<h3>Worked Example 11: Transformation of Variance</h3>
<p>Suppose Var(X) = 4. Find Var(3X + 5).</p>
<p>Var(aX + b) = a²Var(X).</p>
<p>= 3² × 4.</p>
<p>= 9 × 4.</p>
<p><b>= 36.</b></p>

<h2>6.3. Common Discrete Probability Distributions</h2>

<h2>6.3.1. Binomial Distribution</h2>
<p>The Binomial distribution describes the number of successes in a fixed number of independent trials when each trial has two possible outcomes and the probability of success remains constant.</p>

<h3>Conditions of a Binomial Experiment</h3>
<ol>
<li>There is a fixed number of trials, n.</li>
<li>Each trial has two possible outcomes, commonly success and failure.</li>
<li>Trials are independent.</li>
<li>The probability of success, p, is constant for every trial.</li>
</ol>
<p>Let q = 1 − p, the probability of failure.</p>

<h3>Binomial Probability Formula</h3>
<p><b>P(X = x) = C(n,x)pˣqⁿ⁻ˣ.</b></p>
<p>Where:</p>
<ul>
<li>n = number of trials.</li>
<li>x = number of successes required.</li>
<li>p = probability of success.</li>
<li>q = probability of failure.</li>
<li>C(n,x) = n!/[x!(n−x)!].</li>
</ul>

<h3>Mean and Variance of Binomial Distribution</h3>
<p>Mean: μ = np.</p>
<p>Variance: σ² = npq.</p>
<p>Standard deviation: σ = √(npq).</p>

<h3>Worked Example 12: Seed Germination</h3>
<p>A seed has a 0.70 probability of germinating. Five seeds are planted independently. Find the probability that exactly three seeds germinate.</p>
<p><b>Step 1: Identify parameters.</b></p>
<p>n = 5, x = 3, p = 0.70, q = 0.30.</p>
<p><b>Step 2: Apply the formula.</b></p>
<p>P(X=3) = C(5,3)(0.70)³(0.30)².</p>
<p><b>Step 3: Calculate the combination.</b></p>
<p>C(5,3) = 5!/(3!2!) = 10.</p>
<p><b>Step 4: Calculate powers.</b></p>
<p>(0.70)³ = 0.343.</p>
<p>(0.30)² = 0.09.</p>
<p><b>Step 5: Multiply.</b></p>
<p>P(X=3) = 10 × 0.343 × 0.09.</p>
<p><b>= 0.3087 = 30.87%.</b></p>

<h3>Worked Example 13: Binomial Probability of No Success</h3>
<p>Ten seedlings each have a 0.20 probability of dying independently. Find the probability that none dies.</p>
<p>n = 10, x = 0, p = 0.20, q = 0.80.</p>
<p>P(X=0) = C(10,0)(0.20)⁰(0.80)¹⁰.</p>
<p>= 1 × 1 × 0.107374.</p>
<p><b>≈ 0.1074 = 10.74%.</b></p>

<h3>Worked Example 14: At Least One Success</h3>
<p>A seed has a 0.80 probability of germinating. Four seeds are planted independently. Find the probability that at least one germinates.</p>
<p>Use the complement rule:</p>
<p>P(at least one) = 1 − P(none).</p>
<p>Probability of failure for one seed = 0.20.</p>
<p>P(none) = (0.20)⁴ = 0.0016.</p>
<p>P(at least one) = 1 − 0.0016.</p>
<p><b>= 0.9984 = 99.84%.</b></p>

<h3>Worked Example 15: Binomial Mean and Variance</h3>
<p>A restoration project plants 20 seedlings. The probability of survival of each seedling is 0.75. Assuming independent outcomes, calculate the expected number of surviving seedlings, variance and standard deviation.</p>
<p>n = 20, p = 0.75, q = 0.25.</p>
<p>Mean = np = 20 × 0.75 = <b>15 seedlings.</b></p>
<p>Variance = npq = 20 × 0.75 × 0.25 = <b>3.75.</b></p>
<p>Standard deviation = √3.75 = <b>1.936.</b></p>

<h2>6.3.2. Poisson Distribution</h2>
<p>The Poisson distribution describes the number of times an event occurs in a fixed interval of time, area, length or volume when events occur according to a constant average rate and independently under the Poisson model.</p>
<p>It is useful for counting relatively rare events in a specified interval.</p>

<h3>Examples in Natural Resource Management</h3>
<ul>
<li>Number of forest fires in a district per year.</li>
<li>Number of pest outbreaks in a farm per season.</li>
<li>Number of erosion incidents in a watershed per month.</li>
<li>Number of plant diseases observed in a defined plot.</li>
<li>Number of equipment failures during fieldwork.</li>
</ul>

<h3>Poisson Probability Formula</h3>
<p><b>P(X=x) = (e⁻λ λˣ)/x!</b></p>
<p>Where:</p>
<ul>
<li>λ = expected number of events in the specified interval.</li>
<li>x = required number of events, 0, 1, 2, ...</li>
<li>e ≈ 2.71828.</li>
<li>x! = factorial of x.</li>
</ul>

<h3>Mean, Variance and Standard Deviation</h3>
<p>Mean: E(X) = λ.</p>
<p>Variance: Var(X) = λ.</p>
<p>Standard deviation: SD(X) = √λ.</p>

<h3>Worked Example 16: Forest Fire Incidents</h3>
<p>A forest area experiences an average of 2 fires per year. Assuming a Poisson model, find the probability of exactly 3 fires in one year.</p>
<p><b>Step 1:</b> λ = 2 and x = 3.</p>
<p><b>Step 2:</b> Apply the formula.</p>
<p>P(X=3) = (e⁻² × 2³)/3!.</p>
<p><b>Step 3:</b> Calculate.</p>
<p>e⁻² ≈ 0.135335.</p>
<p>2³ = 8 and 3! = 6.</p>
<p>P(X=3) = (0.135335 × 8)/6.</p>
<p><b>≈ 0.1804 = 18.04%.</b></p>

<h3>Worked Example 17: At Least One Event</h3>
<p>A watershed experiences an average of 1.5 reported erosion incidents per month. Find the probability of at least one incident in a month.</p>
<p>λ = 1.5.</p>
<p>P(X ≥ 1) = 1 − P(X=0).</p>
<p>P(X=0) = e⁻¹·⁵(1.5)⁰/0!.</p>
<p>= e⁻¹·⁵ ≈ 0.22313.</p>
<p>P(X ≥ 1) = 1 − 0.22313.</p>
<p><b>≈ 0.7769 = 77.69%.</b></p>

<h3>Worked Example 18: Poisson Mean and Variance</h3>
<p>The average number of pest outbreaks is 4 per season. Find the mean, variance and standard deviation.</p>
<p>λ = 4.</p>
<p>Mean = λ = <b>4.</b></p>
<p>Variance = λ = <b>4.</b></p>
<p>Standard deviation = √4 = <b>2.</b></p>

<h3>6.3.3. Relationship Between Binomial and Poisson Distributions</h3>
<p>The Poisson distribution can approximate a Binomial distribution when the number of trials is sufficiently large and the probability of success is small.</p>
<p><b>Approximation parameter:</b> λ = np.</p>
<p>For example, when n = 100 and p = 0.02:</p>
<p>λ = 100 × 0.02 = 2.</p>
<p>A Poisson distribution with λ = 2 can be used as an approximation under suitable conditions.</p>

<h2>6.4. Common Continuous Probability Distributions</h2>

<h2>6.4.1. Normal Distribution</h2>
<p>The Normal distribution is one of the most important continuous probability distributions. It is a bell-shaped, symmetric distribution determined by its mean μ and standard deviation σ.</p>

<h3>Characteristics of the Normal Distribution</h3>
<ul>
<li>It is bell-shaped and unimodal.</li>
<li>It is symmetric around the mean.</li>
<li>Mean = Median = Mode.</li>
<li>The total area under the curve equals 1.</li>
<li>Half of the area lies on each side of the mean.</li>
<li>The tails approach but never touch the horizontal axis.</li>
<li>The mean determines the centre of the distribution.</li>
<li>The standard deviation determines the spread.</li>
</ul>

<h3>The Normal Probability Density Function</h3>
<p>f(x) = [1/(σ√(2π))] e^[-(x−μ)²/(2σ²)].</p>
<p>Where μ is the population mean and σ is the population standard deviation.</p>

<h3>The Empirical 68–95–99.7 Rule</h3>
<ul>
<li>Approximately 68% of observations lie within μ ± 1σ.</li>
<li>Approximately 95% lie within μ ± 2σ.</li>
<li>Approximately 99.7% lie within μ ± 3σ.</li>
</ul>
<p>This rule is an approximation for a normal distribution.</p>

<h3>Standard Normal Distribution</h3>
<p>A normal random variable with mean 0 and standard deviation 1 is called a standard normal random variable, represented by Z.</p>
<p><b>Standardization formula:</b></p>
<p>Z = (X − μ)/σ.</p>
<p>The Z-score tells how many standard deviations an observation is above or below the mean.</p>

<h3>Worked Example 19: Calculating a Z-Score</h3>
<p>Suppose the average annual rainfall in a region is 800 mm with a standard deviation of 100 mm. Find the Z-score for a year with rainfall of 950 mm.</p>
<p>X = 950, μ = 800, σ = 100.</p>
<p>Z = (950 − 800)/100.</p>
<p>Z = 150/100.</p>
<p><b>Z = 1.5.</b></p>
<p>Interpretation: Rainfall of 950 mm is 1.5 standard deviations above the average.</p>

<h3>Worked Example 20: Probability Below a Value</h3>
<p>Let X be normally distributed with μ = 100 and σ = 15. Find P(X &lt; 130).</p>
<p><b>Step 1:</b> Convert X to Z.</p>
<p>Z = (130 − 100)/15 = 2.00.</p>
<p><b>Step 2:</b> Use the standard normal table.</p>
<p>For Z = 2.00, the cumulative probability is approximately 0.9772.</p>
<p><b>Answer:</b> P(X &lt; 130) = 0.9772 = 97.72%.</p>

<h3>Worked Example 21: Probability Above a Value</h3>
<p>Using μ = 100 and σ = 15, find P(X &gt; 115).</p>
<p><b>Step 1:</b> Calculate Z.</p>
<p>Z = (115 − 100)/15 = 1.00.</p>
<p><b>Step 2:</b> From the standard normal table:</p>
<p>P(Z &lt; 1.00) = 0.8413.</p>
<p><b>Step 3:</b> Use the complement.</p>
<p>P(Z &gt; 1.00) = 1 − 0.8413.</p>
<p><b>= 0.1587 = 15.87%.</b></p>

<h3>Worked Example 22: Probability Between Two Values</h3>
<p>Suppose annual rainfall X is normally distributed with μ = 800 mm and σ = 100 mm. Find P(700 &lt; X &lt; 900).</p>
<p><b>Step 1:</b> Standardize the lower value.</p>
<p>Z₁ = (700 − 800)/100 = −1.</p>
<p><b>Step 2:</b> Standardize the upper value.</p>
<p>Z₂ = (900 − 800)/100 = 1.</p>
<p><b>Step 3:</b> Use the standard normal table.</p>
<p>P(−1 &lt; Z &lt; 1) ≈ 0.6826.</p>
<p><b>Answer: 68.26%.</b></p>

<h3>How to Use a Standard Normal Table</h3>
<p>Some Z-tables give cumulative probabilities P(Z ≤ z), while others give the area between zero and a positive Z-score. Always identify which type of table is supplied in an examination.</p>
<p>For a cumulative table:</p>
<ul>
<li>P(Z &lt; z) = Φ(z).</li>
<li>P(Z &gt; z) = 1 − Φ(z).</li>
<li>P(a &lt; Z &lt; b) = Φ(b) − Φ(a).</li>
<li>Φ(−z) = 1 − Φ(z).</li>
</ul>
<p>For a table giving area between 0 and a positive Z:</p>
<ul>
<li>For positive z, left-tail area = 0.5 + table area.</li>
<li>For positive z, right-tail area = 0.5 − table area.</li>
<li>For an interval crossing zero, add the two areas on either side of zero.</li>
</ul>

<h3>Worked Example 23: Reading a Mean-to-Z Table</h3>
<p>Find P(0 &lt; Z &lt; 2.00) when the table gives area between zero and a positive Z-score.</p>
<p>Look up row 2.0 and column 0.00.</p>
<p>The table value is approximately 0.4772.</p>
<p><b>Answer: 0.4772 = 47.72%.</b></p>

<h3>Relationship Between Binomial and Normal Distribution</h3>
<p>Under suitable conditions, a Binomial distribution can be approximated by a Normal distribution when n is large and neither p nor q is extremely small.</p>
<p>For X following Binomial(n,p):</p>
<p>μ = np.</p>
<p>σ² = npq.</p>
<p>Z = (X − np)/√(npq).</p>
<p>When approximating discrete Binomial probabilities with a continuous Normal distribution, a continuity correction may be required. For example, P(X ≤ 5) is approximated by P(Y &lt; 5.5).</p>

<h3>Worked Example 24: Normal Approximation to Binomial</h3>
<p>A survey examines 100 independent households. The probability that a household uses a particular improved water source is 0.5. Approximate the probability that 60 or fewer households use it, using a Normal approximation with continuity correction.</p>
<p>n = 100, p = 0.5, q = 0.5.</p>
<p>Mean = np = 100 × 0.5 = 50.</p>
<p>Standard deviation = √(npq) = √25 = 5.</p>
<p>Apply continuity correction: P(X ≤ 60) ≈ P(Y &lt; 60.5).</p>
<p>Z = (60.5 − 50)/5 = 2.10.</p>
<p>From the standard normal table, Φ(2.10) ≈ 0.9821.</p>
<p><b>Approximate probability = 0.9821 = 98.21%.</b></p>

<h2>6.4.2. Chi-Square Distribution (χ²)</h2>
<p>The Chi-square distribution is a continuous probability distribution used in several statistical procedures. It is commonly used in goodness-of-fit tests, tests of independence and inference about population variance under appropriate assumptions.</p>

<h3>Definition</h3>
<p>If Z₁, Z₂, ..., Zᵥ are independent standard normal random variables, then:</p>
<p>χ² = Z₁² + Z₂² + ... + Zᵥ².</p>
<p>This follows a Chi-square distribution with v degrees of freedom.</p>

<h3>Degrees of Freedom</h3>
<p>Degrees of freedom (df) describe the number of independent pieces of information available for estimating or calculating a statistic.</p>
<p>For a Chi-square distribution formed from v independent standard normal variables, df = v.</p>
<p>For a sample variance based on n observations from a normal population, the relevant degrees of freedom are n − 1.</p>

<h3>Properties of the Chi-Square Distribution</h3>
<ul>
<li>It takes only non-negative values.</li>
<li>It is generally right-skewed, especially at low degrees of freedom.</li>
<li>Its shape depends on the degrees of freedom.</li>
<li>As degrees of freedom increase, the distribution becomes less skewed.</li>
<li>Its mean equals df.</li>
<li>Its variance equals 2 × df.</li>
</ul>

<h3>Applications of the Chi-Square Distribution</h3>
<ul>
<li>Chi-square goodness-of-fit test.</li>
<li>Chi-square test of independence of categorical variables.</li>
<li>Testing a population variance under normality assumptions.</li>
</ul>

<h3>Worked Example 25: Chi-Square Degrees of Freedom</h3>
<p>Suppose a Chi-square statistic is formed from 5 independent standard normal variables. Find its degrees of freedom, mean and variance.</p>
<p>df = 5.</p>
<p>Mean = df = <b>5.</b></p>
<p>Variance = 2df = 2 × 5 = <b>10.</b></p>

<h3>Chi-Square Test: Basic Calculation Idea</h3>
<p>For observed frequencies O and expected frequencies E:</p>
<p><b>χ² = Σ[(O − E)²/E].</b></p>
<p>This statistic measures the difference between observed and expected frequencies. The calculated value is compared with a critical value from a Chi-square table using the correct degrees of freedom and significance level.</p>

<h3>Worked Example 26: Goodness of Fit Calculation</h3>
<p>A researcher expects equal numbers of three types of land-use observations. The observed counts are 20, 30 and 10. Calculate the Chi-square statistic under the equal-frequency assumption.</p>
<p><b>Step 1:</b> Total observations = 20 + 30 + 10 = 60.</p>
<p><b>Step 2:</b> Expected frequency for each category = 60/3 = 20.</p>
<p><b>Step 3:</b> Apply the formula.</p>
<p>χ² = (20−20)²/20 + (30−20)²/20 + (10−20)²/20.</p>
<p>= 0 + 100/20 + 100/20.</p>
<p><b>χ² = 10.</b></p>
<p>Degrees of freedom = number of categories − 1 = 3 − 1 = 2.</p>
<p>This calculation gives the test statistic. A conclusion about statistical significance requires comparison with the appropriate critical value or p-value.</p>

<h2>6.4.3. Student's t Distribution</h2>
<p>Student's t distribution is used for statistical inference about a population mean when the population standard deviation is unknown and is estimated using sample data.</p>

<h3>When Is the t Distribution Used?</h3>
<ul>
<li>The population standard deviation σ is unknown.</li>
<li>A sample standard deviation s is used instead.</li>
<li>The sample is random and observations are independent under the sampling design.</li>
<li>For small samples, the population should be approximately normally distributed for the usual one-sample t procedure.</li>
</ul>

<h3>One-Sample t Statistic</h3>
<p><b>t = (x̄ − μ₀)/(s/√n).</b></p>
<p>Where:</p>
<ul>
<li>x̄ = sample mean.</li>
<li>μ₀ = hypothesized population mean.</li>
<li>s = sample standard deviation.</li>
<li>n = sample size.</li>
<li>Degrees of freedom = n − 1.</li>
</ul>

<h3>Properties of Student's t Distribution</h3>
<ul>
<li>It is symmetric around zero.</li>
<li>It is bell-shaped.</li>
<li>It has heavier tails than the standard Normal distribution for small degrees of freedom.</li>
<li>Its shape depends on the degrees of freedom.</li>
<li>As degrees of freedom increase, it approaches the standard Normal distribution.</li>
<li>It is commonly used for confidence intervals and hypothesis tests about a mean when σ is unknown.</li>
</ul>

<h3>Worked Example 27: Calculating a One-Sample t Statistic</h3>
<p>A researcher measures soil pH in 10 randomly selected plots. The sample mean is 6.4 and the sample standard deviation is 0.5. Test the sample mean against a hypothesized population mean of 6.0 by calculating the t statistic.</p>
<p>n = 10, x̄ = 6.4, s = 0.5, μ₀ = 6.0.</p>
<p><b>Step 1:</b> Calculate the standard error.</p>
<p>SE = s/√n = 0.5/√10.</p>
<p>SE ≈ 0.1581.</p>
<p><b>Step 2:</b> Calculate t.</p>
<p>t = (6.4 − 6.0)/0.1581.</p>
<p><b>t ≈ 2.53.</b></p>
<p><b>Step 3:</b> Calculate degrees of freedom.</p>
<p>df = n − 1 = 9.</p>
<p>To decide whether the result is statistically significant, compare the absolute t statistic with the appropriate critical value for the chosen significance level and test direction, or calculate its p-value.</p>

<h3>Normal Distribution versus Student's t Distribution</h3>
<table>
<tr><th>Normal distribution</th><th>Student's t distribution</th></tr>
<tr><td>Uses population standard deviation σ when standardizing a population mean.</td><td>Uses sample standard deviation s when σ is unknown.</td></tr>
<tr><td>Standard Normal distribution has mean 0 and SD 1.</td><td>Shape depends on degrees of freedom.</td></tr>
<tr><td>Has thinner tails than small-df t distributions.</td><td>Has heavier tails at small degrees of freedom.</td></tr>
<tr><td>Used in many probability models and large-sample procedures.</td><td>Commonly used for small-sample inference about a mean under suitable assumptions.</td></tr>
</table>

<h2>6.5. Choosing the Appropriate Probability Distribution</h2>
<table>
<tr><th>Situation</th><th>Suitable distribution</th></tr>
<tr><td>Number of successes in a fixed number of independent trials.</td><td>Binomial</td></tr>
<tr><td>Number of events in a fixed interval at a stable average rate.</td><td>Poisson</td></tr>
<tr><td>Measurements with a symmetric bell-shaped probability model.</td><td>Normal</td></tr>
<tr><td>Inference involving categorical frequency counts.</td><td>Chi-square</td></tr>
<tr><td>Inference about a population mean when σ is unknown.</td><td>Student's t</td></tr>
</table>

<h2>6.6. Common Examination Mistakes</h2>
<ul>
<li>Confusing a random variable with its observed value.</li>
<li>Forgetting that all PMF probabilities must sum to 1.</li>
<li>Confusing a PMF with a PDF.</li>
<li>Using a probability density value as if it were a probability at one exact point.</li>
<li>Confusing E(X²) with [E(X)]².</li>
<li>Forgetting to square the standard deviation when calculating variance.</li>
<li>Using the Binomial distribution without checking its four conditions.</li>
<li>Using Poisson without defining the interval and the average rate λ.</li>
<li>Using the wrong tail of a Normal distribution table.</li>
<li>Forgetting to standardize X before using a standard normal table.</li>
<li>Using the t distribution when the required assumptions are not reasonable.</li>
<li>Reporting a Chi-square test conclusion without degrees of freedom and a reference value or p-value.</li>
</ul>

<h2>6.7. Complete Formula Summary</h2>
<table>
<tr><th>Concept</th><th>Formula</th></tr>
<tr><td>PMF total</td><td>ΣP(X=x) = 1</td></tr>
<tr><td>CDF</td><td>F(x) = P(X ≤ x)</td></tr>
<tr><td>PDF interval probability</td><td>P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx</td></tr>
<tr><td>Discrete expectation</td><td>E(X) = ΣxP(X=x)</td></tr>
<tr><td>Continuous expectation</td><td>E(X) = ∫xf(x)dx</td></tr>
<tr><td>Variance</td><td>Var(X) = E(X²) − [E(X)]²</td></tr>
<tr><td>Standard deviation</td><td>SD(X) = √Var(X)</td></tr>
<tr><td>Binomial PMF</td><td>P(X=x) = C(n,x)pˣ(1−p)ⁿ⁻ˣ</td></tr>
<tr><td>Binomial mean</td><td>μ = np</td></tr>
<tr><td>Binomial variance</td><td>σ² = np(1−p)</td></tr>
<tr><td>Poisson PMF</td><td>P(X=x) = e⁻λ λˣ/x!</td></tr>
<tr><td>Poisson mean</td><td>μ = λ</td></tr>
<tr><td>Poisson variance</td><td>σ² = λ</td></tr>
<tr><td>Normal standardization</td><td>Z = (X−μ)/σ</td></tr>
<tr><td>Chi-square statistic</td><td>χ² = Σ(O−E)²/E</td></tr>
<tr><td>One-sample t statistic</td><td>t = (x̄−μ₀)/(s/√n)</td></tr>
<tr><td>t degrees of freedom</td><td>df = n−1</td></tr>
</table>

<h2>6.8. Chapter Summary</h2>
<p>A probability distribution describes the possible values of a random variable and their probabilities. Discrete random variables use PMFs, while continuous random variables use PDFs. Expected value describes the theoretical mean, while variance and standard deviation describe variability. The Binomial distribution models the number of successes in a fixed number of independent trials. The Poisson distribution models event counts over a specified interval. The Normal distribution is a symmetric continuous model. The Chi-square distribution is widely used in categorical-data analysis and variance procedures. Student's t distribution is essential for inference about a mean when the population standard deviation is unknown.</p>

<h2>6.9. Examination Practice Questions</h2>

<h3>Question 1: PMF</h3>
<p>Given P(X=0)=0.2, P(X=1)=0.3 and P(X=2)=0.5, verify whether the distribution is valid.</p>
<p><b>Answer:</b> 0.2 + 0.3 + 0.5 = 1. Therefore, it is valid.</p>

<h3>Question 2: Expected Value</h3>
<p>X takes values 1, 2 and 3 with probabilities 0.2, 0.5 and 0.3. Find E(X).</p>
<p><b>Answer:</b> E(X) = 1(0.2)+2(0.5)+3(0.3) = 2.1.</p>

<h3>Question 3: Variance</h3>
<p>For Question 2, find the variance.</p>
<p><b>Answer:</b> E(X²) = 1(0.2)+4(0.5)+9(0.3) = 4.9.</p>
<p>Var(X) = 4.9 − (2.1)² = <b>0.49.</b></p>

<h3>Question 4: Binomial</h3>
<p>A seed germinates with probability 0.6. Five seeds are planted independently. Find the probability that exactly two germinate.</p>
<p><b>Answer:</b> C(5,2)(0.6)²(0.4)³ = <b>0.2304.</b></p>

<h3>Question 5: Poisson</h3>
<p>The average number of pest incidents per week is 2. Find the probability of zero incidents in a week.</p>
<p><b>Answer:</b> P(X=0) = e⁻² = <b>0.1353.</b></p>

<h3>Question 6: Normal Distribution</h3>
<p>X is normally distributed with mean 50 and standard deviation 10. Find the Z-score for X=70.</p>
<p><b>Answer:</b> Z = (70−50)/10 = <b>2.</b></p>

<h3>Question 7: Chi-Square</h3>
<p>A Chi-square distribution has 6 degrees of freedom. Find its mean and variance.</p>
<p><b>Answer:</b> Mean = 6; variance = 2 × 6 = <b>12.</b></p>

<h3>Question 8: Student's t</h3>
<p>A sample contains 12 observations. Find the degrees of freedom for a one-sample t procedure.</p>
<p><b>Answer:</b> df = 12−1 = <b>11.</b></p>

<h2>6.10. Final Examination Advice</h2>
<ul>
<li>Identify the random variable and its type before choosing a distribution.</li>
<li>Write down the known values before substituting into a formula.</li>
<li>For Binomial questions, identify n, p, q and x.</li>
<li>For Poisson questions, identify the correct interval and λ.</li>
<li>For Normal questions, draw a simple curve and identify the required tail or interval.</li>
<li>For PMF questions, verify that the probabilities sum to 1.</li>
<li>For expectation and variance, show every multiplication and addition.</li>
<li>For t and Chi-square procedures, state the degrees of freedom.</li>
<li>Always interpret the final numerical result in the context of the question.</li>
</ul>
`
});
