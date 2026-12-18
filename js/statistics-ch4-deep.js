notesData.statistics.chapters.push({
title: "Chapter 4: Measures of Dispersion (Variation)",
content: `
<h2>CHAPTER 4: MEASURES OF DISPERSION (VARIATION)</h2>

<h3>Learning Objectives</h3>
<p>After completing this chapter, students should be able to:</p>
<ul>
<li>Define dispersion and explain its importance in statistical analysis.</li>
<li>Distinguish between absolute and relative measures of dispersion.</li>
<li>Calculate range, quartile deviation and mean deviation.</li>
<li>Calculate variance and standard deviation for ungrouped and grouped data.</li>
<li>Interpret the coefficient of variation and compare variability between data sets.</li>
<li>Calculate and interpret standard scores (Z-scores).</li>
<li>Explain moments, skewness and kurtosis.</li>
<li>Apply measures of dispersion to environmental and natural resource data.</li>
</ul>

<h2>4.1. Introduction to Dispersion</h2>
<p>Measures of dispersion are statistical measures that describe the degree to which observations are spread out or scattered around a central value. They show how much variation exists within a data set.</p>
<p>Measures of central tendency describe the centre of data, while measures of dispersion describe how closely or widely the observations are distributed around that centre.</p>

<h3>Example: Comparing Two Rainfall Stations</h3>
<p>Consider the following annual rainfall measurements in millimetres:</p>
<p><b>Station A:</b> 98, 100, 101, 99, 102.</p>
<p><b>Station B:</b> 60, 85, 100, 115, 140.</p>
<p>Both stations have the same mean:</p>
<p>Mean A = 500/5 = 100 mm.</p>
<p>Mean B = 500/5 = 100 mm.</p>
<p>However, Station B has much greater variation. Therefore, the mean alone does not fully describe the characteristics of the data. Measures of dispersion are needed.</p>

<h2>4.2. Importance of Measures of Dispersion</h2>
<ul>
<li>They show the consistency or variability of observations.</li>
<li>They help determine whether an average is representative.</li>
<li>They allow comparison of variability between different populations or samples.</li>
<li>They support scientific decisions under uncertainty.</li>
<li>They help assess variation in rainfall, soil properties, crop production and forest measurements.</li>
<li>They are important in quality control, risk analysis and statistical inference.</li>
</ul>

<h2>4.3. Types of Measures of Dispersion</h2>
<p>Measures of dispersion are commonly classified into two major categories.</p>

<h3>4.3.1. Absolute Measures of Dispersion</h3>
<p>Absolute measures express the amount of variation in the original units of measurement, or in squared units for variance.</p>
<ul>
<li>Range.</li>
<li>Quartile deviation.</li>
<li>Mean deviation.</li>
<li>Variance.</li>
<li>Standard deviation.</li>
</ul>

<h3>4.3.2. Relative Measures of Dispersion</h3>
<p>Relative measures are unit-free coefficients or ratios. They are useful when comparing variation between data sets measured in different units or having different averages.</p>
<ul>
<li>Coefficient of range.</li>
<li>Coefficient of quartile deviation.</li>
<li>Coefficient of mean deviation.</li>
<li>Coefficient of variation.</li>
</ul>

<h2>4.4. Range</h2>
<p>The range is the simplest measure of dispersion. It is the difference between the largest and smallest observations in a data set.</p>

<p><b>Formula:</b></p>
<p>Range = Maximum value − Minimum value</p>

<h3>Worked Example 1: Range of Soil pH</h3>
<p>Soil pH measurements from five sample plots are 5.2, 6.1, 5.8, 7.0 and 6.4. Find the range.</p>
<p><b>Step 1:</b> Maximum = 7.0.</p>
<p><b>Step 2:</b> Minimum = 5.2.</p>
<p><b>Step 3:</b> Range = 7.0 − 5.2 = <b>1.8 pH units.</b></p>
<p><b>Interpretation:</b> The difference between the highest and lowest observed soil pH is 1.8 units.</p>

<h3>Advantages of Range</h3>
<ul>
<li>Very easy to understand and calculate.</li>
<li>Requires only the highest and lowest values.</li>
<li>Useful for a quick indication of total spread.</li>
</ul>

<h3>Limitations of Range</h3>
<ul>
<li>Uses only two observations.</li>
<li>Ignores the distribution of the remaining observations.</li>
<li>Highly affected by extreme values and outliers.</li>
<li>May be unstable from sample to sample.</li>
</ul>

<h2>4.5. Coefficient of Range</h2>
<p>The coefficient of range is a relative measure that expresses the range in relation to the sum of the maximum and minimum values.</p>
<p><b>Formula:</b></p>
<p>Coefficient of Range = (H − L) / (H + L)</p>
<p>Where H is the highest value and L is the lowest value. The formula is generally used for positive measurements with a meaningful zero.</p>

<h3>Worked Example 2: Coefficient of Range</h3>
<p>The maximum annual rainfall recorded is 1,200 mm and the minimum is 800 mm. Calculate the coefficient of range.</p>
<p>H = 1,200 and L = 800.</p>
<p>Coefficient of Range = (1200 − 800) / (1200 + 800)</p>
<p>= 400 / 2000</p>
<p><b>= 0.20.</b></p>
<p>As a percentage, 0.20 × 100 = 20%.</p>

<h2>4.6. Quartile Deviation</h2>
<p>Quartile deviation is also called the semi-interquartile range. It measures the spread of the middle 50% of observations.</p>
<p>It is calculated as half the difference between the third quartile and the first quartile.</p>

<p><b>Interquartile Range (IQR):</b></p>
<p>IQR = Q3 − Q1</p>
<p><b>Quartile Deviation (QD):</b></p>
<p>QD = (Q3 − Q1) / 2</p>

<p>Where:</p>
<ul>
<li>Q1 = first quartile.</li>
<li>Q3 = third quartile.</li>
<li>IQR = spread of the middle 50% of observations.</li>
<li>QD = half of the interquartile range.</li>
</ul>

<h3>Worked Example 3: Quartile Deviation of Tree Heights</h3>
<p>The ordered tree heights in metres are:</p>
<p>4, 5, 6, 7, 8, 9, 10, 11, 12.</p>
<p>Using the median-of-halves convention for this odd-sized data set, exclude the overall median when dividing the data into two halves.</p>
<p>Lower half: 4, 5, 6, 7.</p>
<p>Upper half: 9, 10, 11, 12.</p>
<p>Q1 = (5 + 6)/2 = 5.5 m.</p>
<p>Q3 = (10 + 11)/2 = 10.5 m.</p>
<p>IQR = 10.5 − 5.5 = 5 m.</p>
<p>QD = 5/2 = <b>2.5 m.</b></p>
<p><b>Interpretation:</b> The middle half of the tree heights spans 5 metres, and the semi-interquartile range is 2.5 metres.</p>
<p><b>Note:</b> Quartile values can differ slightly between textbooks because different quartile-position conventions are used. Follow the convention specified in your course.</p>

<h3>4.6.1. Coefficient of Quartile Deviation</h3>
<p>This is a relative measure of dispersion based on the first and third quartiles.</p>
<p><b>Formula:</b></p>
<p>Coefficient of QD = (Q3 − Q1) / (Q3 + Q1)</p>

<h3>Worked Example 4</h3>
<p>If Q1 = 20 and Q3 = 60, calculate the coefficient of quartile deviation.</p>
<p>Coefficient = (60 − 20)/(60 + 20)</p>
<p>= 40/80</p>
<p><b>= 0.50.</b></p>

<h3>Advantages and Limitations of Quartile Deviation</h3>
<p><b>Advantages:</b></p>
<ul>
<li>Less affected by extreme observations than the range.</li>
<li>Useful for skewed distributions.</li>
<li>Appropriate when the median is used as the central measure.</li>
</ul>
<p><b>Limitations:</b></p>
<ul>
<li>Ignores the lowest 25% and highest 25% of observations.</li>
<li>Does not use all data values.</li>
<li>Less suitable for some advanced algebraic calculations.</li>
</ul>

<h2>4.7. Mean Deviation</h2>
<p>Mean deviation, also called mean absolute deviation about a specified central value, is the arithmetic mean of the absolute deviations of observations from that central value.</p>
<p>The deviations are made positive by taking their absolute values. This prevents positive and negative deviations from cancelling each other.</p>

<h3>4.7.1. Mean Deviation for Ungrouped Data</h3>
<p><b>About the arithmetic mean:</b></p>
<p>MD about mean = Σ|x − x̄| / n</p>
<p><b>About the median:</b></p>
<p>MD about median = Σ|x − Median| / n</p>

<p>Where | | means absolute value.</p>

<h3>Worked Example 5: Mean Deviation About the Mean</h3>
<p>Consider the observations 2, 4, 6, 8, 10. Calculate the mean deviation about the mean.</p>
<p><b>Step 1: Calculate the mean.</b></p>
<p>x̄ = (2 + 4 + 6 + 8 + 10)/5 = 30/5 = 6.</p>

<p><b>Step 2: Calculate deviations and absolute deviations.</b></p>
<table>
<tr><th>x</th><th>x − x̄</th><th>|x − x̄|</th></tr>
<tr><td>2</td><td>-4</td><td>4</td></tr>
<tr><td>4</td><td>-2</td><td>2</td></tr>
<tr><td>6</td><td>0</td><td>0</td></tr>
<tr><td>8</td><td>2</td><td>2</td></tr>
<tr><td>10</td><td>4</td><td>4</td></tr>
<tr><th>Total</th><th>0</th><th>12</th></tr>
</table>

<p><b>Step 3: Apply the formula.</b></p>
<p>MD = 12/5 = <b>2.4.</b></p>
<p><b>Interpretation:</b> The average absolute distance of the observations from their mean is 2.4 units.</p>

<h3>4.7.2. Mean Deviation for a Frequency Distribution</h3>
<p>For frequency data, multiply each absolute deviation by its frequency.</p>
<p><b>Formula:</b></p>
<p>MD = Σf|x − A| / Σf</p>
<p>A can be the mean or median, depending on the required calculation.</p>

<h3>Worked Example 6: Mean Deviation from a Frequency Table</h3>
<table>
<tr><th>x</th><th>f</th><th>fx</th><th>|x − 3|</th><th>f|x − 3|</th></tr>
<tr><td>1</td><td>2</td><td>2</td><td>2</td><td>4</td></tr>
<tr><td>2</td><td>3</td><td>6</td><td>1</td><td>3</td></tr>
<tr><td>3</td><td>4</td><td>12</td><td>0</td><td>0</td></tr>
<tr><td>4</td><td>1</td><td>4</td><td>1</td><td>1</td></tr>
<tr><th>Total</th><th>10</th><th>24</th><th></th><th>8</th></tr>
</table>
<p>The mean is 24/10 = 2.4. Here, the table calculates deviation about 3, not about the mean.</p>
<p>MD about 3 = 8/10 = <b>0.8.</b></p>
<p>To calculate mean deviation about the actual mean 2.4, use the absolute deviations from 2.4 instead.</p>

<h3>4.7.3. Mean Deviation for Grouped Data</h3>
<p>For grouped data, use the class midpoint as the representative value.</p>
<p><b>Formula:</b></p>
<p>MD = Σf|m − A| / Σf</p>
<p>Where m is the class midpoint and A is the selected mean or median.</p>

<h3>4.7.4. Coefficient of Mean Deviation</h3>
<p><b>About the mean:</b></p>
<p>Coefficient of MD = MD about mean / Mean</p>
<p><b>About the median:</b></p>
<p>Coefficient of MD = MD about median / Median</p>
<p>These ratios are most meaningful when the reference value is non-zero and the scale has a meaningful zero.</p>

<h2>4.8. Variance</h2>
<p>Variance is the average of the squared deviations of observations from their arithmetic mean. It measures the degree of spread around the mean.</p>
<p>Squaring deviations prevents negative and positive differences from cancelling and gives greater weight to larger deviations.</p>

<h3>4.8.1. Population Variance</h3>
<p><b>Formula:</b></p>
<p>σ² = Σ(x − μ)² / N</p>
<p>Where:</p>
<ul>
<li>σ² = population variance.</li>
<li>x = each population observation.</li>
<li>μ = population mean.</li>
<li>N = population size.</li>
</ul>

<h3>4.8.2. Sample Variance</h3>
<p><b>Formula:</b></p>
<p>s² = Σ(x − x̄)² / (n − 1)</p>
<p>For a sample used to estimate population variance, n − 1 is used in the denominator. This is called Bessel's correction.</p>

<h3>Worked Example 7: Population Variance</h3>
<p>Calculate the population variance of 2, 4, 6, 8 and 10.</p>
<p><b>Step 1: Calculate the population mean.</b></p>
<p>μ = 30/5 = 6.</p>

<p><b>Step 2: Calculate deviations and squared deviations.</b></p>
<table>
<tr><th>x</th><th>x − μ</th><th>(x − μ)²</th></tr>
<tr><td>2</td><td>-4</td><td>16</td></tr>
<tr><td>4</td><td>-2</td><td>4</td></tr>
<tr><td>6</td><td>0</td><td>0</td></tr>
<tr><td>8</td><td>2</td><td>4</td></tr>
<tr><td>10</td><td>4</td><td>16</td></tr>
<tr><th>Total</th><th>0</th><th>40</th></tr>
</table>

<p><b>Step 3: Divide by N.</b></p>
<p>σ² = 40/5 = <b>8 square units.</b></p>

<h3>Worked Example 8: Sample Variance</h3>
<p>Suppose the same five observations, 2, 4, 6, 8 and 10, are a sample. Calculate the sample variance.</p>
<p>Mean x̄ = 6.</p>
<p>Σ(x − x̄)² = 40.</p>
<p>Sample size n = 5.</p>
<p>s² = 40/(5 − 1) = 40/4.</p>
<p><b>s² = 10 square units.</b></p>
<p><b>Important distinction:</b> Population variance divides by N. The usual unbiased sample variance divides by n − 1.</p>

<h3>4.8.3. Shortcut Formula for Variance</h3>
<p>For population data:</p>
<p>σ² = [Σx² / N] − μ²</p>
<p>For sample data, the computational formula is:</p>
<p>s² = [Σx² − (Σx)²/n] / (n − 1)</p>

<h3>Worked Example 9: Shortcut Formula</h3>
<p>For the values 2, 4, 6, 8 and 10:</p>
<p>Σx = 30.</p>
<p>Σx² = 4 + 16 + 36 + 64 + 100 = 220.</p>
<p>N = 5 and μ = 6.</p>
<p>σ² = (220/5) − 6²</p>
<p>= 44 − 36</p>
<p><b>= 8.</b></p>
<p>This agrees with the direct method.</p>

<h2>4.9. Variance for Frequency and Grouped Data</h2>
<p>For a frequency distribution, each squared deviation is multiplied by its frequency.</p>
<p><b>Population variance:</b></p>
<p>σ² = Σf(x − μ)² / Σf</p>
<p><b>Sample variance:</b></p>
<p>s² = Σf(x − x̄)² / (Σf − 1)</p>
<p>For grouped continuous data, replace x with the class midpoint m.</p>

<h3>Worked Example 10: Variance from Grouped Data</h3>
<table>
<tr><th>Midpoint (m)</th><th>f</th><th>fm</th><th>m − 3</th><th>f(m − 3)²</th></tr>
<tr><td>1</td><td>2</td><td>2</td><td>-2</td><td>8</td></tr>
<tr><td>2</td><td>3</td><td>6</td><td>-1</td><td>3</td></tr>
<tr><td>3</td><td>4</td><td>12</td><td>0</td><td>0</td></tr>
<tr><td>4</td><td>1</td><td>4</td><td>1</td><td>1</td></tr>
<tr><th>Total</th><th>10</th><th>24</th><th></th><th>12</th></tr>
</table>
<p>This table calculates squared deviations about 3. First, the actual mean is:</p>
<p>x̄ = 24/10 = 2.4.</p>
<p>Using the shortcut formula:</p>
<p>Σfm² = (2×1) + (3×4) + (4×9) + (1×16)</p>
<p>= 2 + 12 + 36 + 16 = 66.</p>
<p>Population variance = (66/10) − (2.4)²</p>
<p>= 6.6 − 5.76</p>
<p><b>= 0.84 square units.</b></p>
<p>Sample variance = [66 − (24²/10)] / 9</p>
<p>= [66 − 57.6] / 9</p>
<p>= 8.4/9</p>
<p><b>≈ 0.9333 square units.</b></p>

<h2>4.10. Standard Deviation</h2>
<p>Standard deviation is the positive square root of variance. It measures the typical spread of observations around their mean and is expressed in the same units as the original data.</p>

<p><b>Population standard deviation:</b></p>
<p>σ = √[Σ(x − μ)² / N]</p>
<p><b>Sample standard deviation:</b></p>
<p>s = √[Σ(x − x̄)² / (n − 1)]</p>

<h3>Worked Example 11: Standard Deviation</h3>
<p>Using the population variance calculated for 2, 4, 6, 8 and 10:</p>
<p>σ² = 8.</p>
<p>σ = √8.</p>
<p><b>σ ≈ 2.83 units.</b></p>
<p>Using the sample variance of 10:</p>
<p>s = √10 ≈ <b>3.16 units.</b></p>

<h3>Interpretation of Standard Deviation</h3>
<ul>
<li>A small standard deviation indicates that observations are relatively close to the mean.</li>
<li>A large standard deviation indicates greater variability around the mean.</li>
<li>A standard deviation of zero means all observations are identical.</li>
<li>Standard deviation is always non-negative.</li>
</ul>

<h2>4.11. Properties of Variance and Standard Deviation</h2>
<ul>
<li>Variance cannot be negative.</li>
<li>Standard deviation cannot be negative.</li>
<li>Both are zero when all observations are identical.</li>
<li>Variance is expressed in squared units.</li>
<li>Standard deviation is expressed in the original measurement units.</li>
<li>Both are affected by extreme values.</li>
<li>They use all observations in the data set.</li>
</ul>

<h2>4.12. Coefficient of Variation (CV)</h2>
<p>The coefficient of variation is a relative measure of dispersion. It expresses standard deviation as a percentage of the mean.</p>
<p><b>Formula:</b></p>
<p>CV = (Standard Deviation / Mean) × 100%</p>
<p>For a population:</p>
<p>CV = (σ / μ) × 100%</p>
<p>For a sample:</p>
<p>CV = (s / x̄) × 100%</p>

<p>A lower CV generally indicates less relative variability and greater consistency. A higher CV indicates greater relative variability.</p>

<h3>Worked Example 12: Comparing Two Crop Varieties</h3>
<p>Two crop varieties have the following yields:</p>
<ul>
<li>Variety A: mean = 40 quintals/ha; standard deviation = 4 quintals/ha.</li>
<li>Variety B: mean = 50 quintals/ha; standard deviation = 10 quintals/ha.</li>
</ul>

<p><b>Step 1: Calculate CV for Variety A.</b></p>
<p>CV(A) = (4/40) × 100 = <b>10%.</b></p>

<p><b>Step 2: Calculate CV for Variety B.</b></p>
<p>CV(B) = (10/50) × 100 = <b>20%.</b></p>

<p><b>Step 3: Compare.</b></p>
<p>Variety A has a lower coefficient of variation. Its yield is more consistent relative to its mean.</p>
<p><b>Conclusion:</b> Variety A is relatively more consistent, although Variety B has the higher average yield.</p>

<h3>Limitations of Coefficient of Variation</h3>
<ul>
<li>It is generally inappropriate when the mean is zero or very close to zero.</li>
<li>It is most meaningful for ratio-scale data with a meaningful zero.</li>
<li>It can be misleading when values may be negative or when the scale has an arbitrary zero.</li>
</ul>

<h2>4.13. Standard Scores (Z-Scores)</h2>
<p>A standard score, or Z-score, expresses how many standard deviations an observation is above or below the mean.</p>
<p><b>Population Z-score:</b></p>
<p>Z = (x − μ) / σ</p>
<p><b>Sample-based standardization:</b></p>
<p>Z = (x − x̄) / s</p>

<p>Where:</p>
<ul>
<li>x = individual observation.</li>
<li>μ or x̄ = mean.</li>
<li>σ or s = standard deviation.</li>
</ul>

<h3>Interpretation of Z-Scores</h3>
<ul>
<li>Z = 0: the observation is equal to the mean.</li>
<li>Z = +1: the observation is one standard deviation above the mean.</li>
<li>Z = −1: the observation is one standard deviation below the mean.</li>
<li>Z = +2: the observation is two standard deviations above the mean.</li>
<li>Z = −2: the observation is two standard deviations below the mean.</li>
</ul>

<h3>Worked Example 13: Standardizing Rainfall</h3>
<p>The mean annual rainfall of a region is 1,000 mm, with a standard deviation of 100 mm. A particular year receives 1,200 mm. Calculate the Z-score.</p>
<p>Z = (x − μ)/σ</p>
<p>= (1200 − 1000)/100</p>
<p>= 200/100</p>
<p><b>Z = +2.</b></p>
<p><b>Interpretation:</b> The rainfall in that year is two standard deviations above the regional mean.</p>

<h3>Worked Example 14: Negative Z-Score</h3>
<p>The mean soil organic carbon content is 3%, with a standard deviation of 0.5%. A plot has 2% soil organic carbon.</p>
<p>Z = (2 − 3)/0.5 = −1/0.5.</p>
<p><b>Z = −2.</b></p>
<p>The plot's value is two standard deviations below the mean.</p>

<h2>4.14. The Empirical Rule for a Normal Distribution</h2>
<p>For an approximately normal, bell-shaped distribution:</p>
<ul>
<li>Approximately 68% of observations lie within one standard deviation of the mean.</li>
<li>Approximately 95% lie within two standard deviations.</li>
<li>Approximately 99.7% lie within three standard deviations.</li>
</ul>
<p>This is called the 68–95–99.7 rule. It applies to normal distributions, not automatically to every data set.</p>

<h3>Worked Example 15: Applying the Empirical Rule</h3>
<p>Suppose tree heights are approximately normally distributed with mean 20 m and standard deviation 2 m.</p>
<ul>
<li>Within one standard deviation: 18 m to 22 m, approximately 68%.</li>
<li>Within two standard deviations: 16 m to 24 m, approximately 95%.</li>
<li>Within three standard deviations: 14 m to 26 m, approximately 99.7%.</li>
</ul>

<h2>4.15. Moments</h2>
<p>Moments are numerical quantities used to describe important characteristics of a probability distribution, including its location, variability, asymmetry and tail shape.</p>

<h3>4.15.1. Raw Moments</h3>
<p>The rth raw moment about the origin is:</p>
<p>μ'r = E(X^r)</p>
<p>For a frequency distribution:</p>
<p>μ'r = Σfx^r / Σf</p>

<h3>4.15.2. Central Moments</h3>
<p>The rth central moment is the expected value of the rth power of deviations from the mean.</p>
<p>μr = E[(X − μ)^r]</p>
<p>For a frequency distribution:</p>
<p>μr = Σf(x − x̄)^r / Σf</p>

<h3>Important Central Moments</h3>
<ul>
<li>First central moment: μ1 = 0.</li>
<li>Second central moment: μ2 = variance for a population.</li>
<li>Third central moment: μ3 is related to skewness.</li>
<li>Fourth central moment: μ4 is related to kurtosis.</li>
</ul>

<h2>4.16. Skewness</h2>
<p>Skewness measures the degree and direction of asymmetry in a distribution.</p>

<h3>4.16.1. Symmetrical Distribution</h3>
<p>A symmetrical distribution has approximately equal tails on both sides of its centre.</p>
<p>For a typical symmetrical, unimodal distribution:</p>
<p>Mean = Median = Mode.</p>
<p>Its skewness is zero in the population moment definition.</p>

<h3>4.16.2. Positive Skewness</h3>
<p>A positively skewed distribution has a longer tail extending toward higher values, or to the right.</p>
<p>For a typical unimodal distribution:</p>
<p>Mean &gt; Median &gt; Mode.</p>
<p>Example: household income distributions are often positively skewed because a relatively small number of households may have very high incomes.</p>

<h3>4.16.3. Negative Skewness</h3>
<p>A negatively skewed distribution has a longer tail extending toward lower values, or to the left.</p>
<p>For a typical unimodal distribution:</p>
<p>Mean &lt; Median &lt; Mode.</p>

<h3>4.16.4. Karl Pearson's Coefficient of Skewness</h3>
<p>When the mode is clearly defined:</p>
<p>Sk = (Mean − Mode) / Standard Deviation</p>
<p>When the mode is not reliable or is not clearly defined, the second Pearson coefficient is often used:</p>
<p>Sk = 3(Mean − Median) / Standard Deviation</p>

<h3>Worked Example 16: Pearson's Skewness</h3>
<p>A distribution has mean 50, median 45 and standard deviation 10. Calculate Pearson's second coefficient of skewness.</p>
<p>Sk = 3(Mean − Median)/SD</p>
<p>= 3(50 − 45)/10</p>
<p>= 15/10.</p>
<p><b>Sk = +1.5.</b></p>
<p>The positive value indicates positive skewness.</p>

<h3>4.16.5. Moment Coefficient of Skewness</h3>
<p>For a population with a non-zero standard deviation:</p>
<p>γ1 = μ3 / σ³</p>
<p>Alternatively, the squared moment coefficient is:</p>
<p>β1 = μ3² / μ2³</p>
<p>The sign of μ3 indicates the direction of skewness, while γ1 gives the standardized signed measure.</p>

<h2>4.17. Kurtosis</h2>
<p>Kurtosis describes the tail weight and concentration of a distribution relative to the normal distribution. It is commonly discussed using the standardized fourth central moment.</p>
<p><b>Formula:</b></p>
<p>β2 = μ4 / μ2²</p>
<p><b>Excess kurtosis:</b></p>
<p>γ2 = β2 − 3</p>

<h3>4.17.1. Types of Kurtosis</h3>
<ul>
<li><b>Mesokurtic:</b> A distribution with the same kurtosis as the normal distribution; β2 = 3 and excess kurtosis = 0.</li>
<li><b>Leptokurtic:</b> A distribution with heavier tails than the normal distribution; β2 &gt; 3 and excess kurtosis is positive.</li>
<li><b>Platykurtic:</b> A distribution with lighter tails than the normal distribution; β2 &lt; 3 and excess kurtosis is negative.</li>
</ul>
<p>Kurtosis is not simply a measure of how tall a graph looks. It is particularly related to tail weight and the probability of extreme observations.</p>

<h2>4.18. Comparison of Measures of Dispersion</h2>
<table>
<tr><th>Measure</th><th>Uses all observations?</th><th>Affected by extremes?</th><th>Unit</th></tr>
<tr><td>Range</td><td>No</td><td>Very strongly</td><td>Original unit</td></tr>
<tr><td>Quartile deviation</td><td>No</td><td>Less strongly</td><td>Original unit</td></tr>
<tr><td>Mean deviation</td><td>Yes</td><td>Yes</td><td>Original unit</td></tr>
<tr><td>Variance</td><td>Yes</td><td>Strongly</td><td>Squared unit</td></tr>
<tr><td>Standard deviation</td><td>Yes</td><td>Strongly</td><td>Original unit</td></tr>
<tr><td>Coefficient of variation</td><td>Uses SD and mean</td><td>Can be affected</td><td>Percentage</td></tr>
</table>

<h2>4.19. Common Errors in Dispersion Calculations</h2>
<ul>
<li>Confusing population variance with sample variance.</li>
<li>Dividing sample variance by n instead of n − 1 when an unbiased sample variance is required.</li>
<li>Forgetting to square deviations when calculating variance.</li>
<li>Forgetting to take the square root of variance to obtain standard deviation.</li>
<li>Using signed deviations instead of absolute deviations in mean deviation.</li>
<li>Using class limits instead of class midpoints for grouped variance and mean deviation.</li>
<li>Comparing standard deviations alone when the group means are very different, instead of considering CV when appropriate.</li>
<li>Interpreting a Z-score without considering its sign.</li>
<li>Applying the empirical rule to a strongly non-normal distribution.</li>
</ul>

<h2>4.20. Formula Summary</h2>
<table>
<tr><th>Measure</th><th>Formula</th></tr>
<tr><td>Range</td><td>H − L</td></tr>
<tr><td>Coefficient of range</td><td>(H − L)/(H + L)</td></tr>
<tr><td>Interquartile range</td><td>Q3 − Q1</td></tr>
<tr><td>Quartile deviation</td><td>(Q3 − Q1)/2</td></tr>
<tr><td>Coefficient of QD</td><td>(Q3 − Q1)/(Q3 + Q1)</td></tr>
<tr><td>Mean deviation, raw data</td><td>Σ|x − A|/n</td></tr>
<tr><td>Mean deviation, frequency data</td><td>Σf|x − A|/Σf</td></tr>
<tr><td>Population variance</td><td>σ² = Σ(x − μ)²/N</td></tr>
<tr><td>Sample variance</td><td>s² = Σ(x − x̄)²/(n − 1)</td></tr>
<tr><td>Population SD</td><td>σ = √σ²</td></tr>
<tr><td>Sample SD</td><td>s = √s²</td></tr>
<tr><td>Coefficient of variation</td><td>(SD/Mean) × 100%</td></tr>
<tr><td>Z-score</td><td>(x − Mean)/SD</td></tr>
<tr><td>Moment skewness</td><td>γ1 = μ3/σ³</td></tr>
<tr><td>Moment kurtosis</td><td>β2 = μ4/μ2²</td></tr>
<tr><td>Excess kurtosis</td><td>γ2 = β2 − 3</td></tr>
</table>

<h2>4.21. Chapter Summary</h2>
<ul>
<li>Dispersion describes the spread or variability of observations.</li>
<li>Absolute measures include range, quartile deviation, mean deviation, variance and standard deviation.</li>
<li>Relative measures include coefficients of range, quartile deviation, mean deviation and variation.</li>
<li>Range uses the maximum and minimum observations.</li>
<li>Quartile deviation measures half the spread of the middle 50% of observations.</li>
<li>Mean deviation uses absolute deviations from a selected central value.</li>
<li>Variance uses squared deviations from the mean.</li>
<li>Standard deviation is the square root of variance.</li>
<li>Coefficient of variation compares relative variability.</li>
<li>Z-scores express observations in standard deviation units.</li>
<li>Moments describe distribution characteristics.</li>
<li>Skewness measures asymmetry, while kurtosis describes tail weight relative to a reference distribution.</li>
</ul>

<h2>4.22. Review Questions</h2>
<ol>
<li>Define dispersion and explain why it is important in statistics.</li>
<li>Distinguish between absolute and relative measures of dispersion.</li>
<li>What are the advantages and limitations of the range?</li>
<li>Define interquartile range and quartile deviation.</li>
<li>Calculate the range of 12, 15, 18, 20 and 25.</li>
<li>Explain why absolute values are used in mean deviation.</li>
<li>Distinguish between population variance and sample variance.</li>
<li>Why is the square root of variance called standard deviation?</li>
<li>What does a coefficient of variation of 10% indicate?</li>
<li>Explain the meaning of a Z-score of −2.</li>
<li>Define raw moments and central moments.</li>
<li>Distinguish between positive and negative skewness.</li>
<li>Explain the difference between mesokurtic, leptokurtic and platykurtic distributions.</li>
<li>Why is standard deviation more informative than range in many statistical analyses?</li>
</ol>

<h2>4.23. Examination Calculation Practice</h2>

<h3>Question 1: Range</h3>
<p>Find the range of 15, 22, 18, 30 and 25.</p>
<p><b>Answer:</b> 30 − 15 = 15.</p>

<h3>Question 2: Quartile Deviation</h3>
<p>If Q1 = 12 and Q3 = 28, calculate the interquartile range and quartile deviation.</p>
<p><b>Solution:</b></p>
<p>IQR = 28 − 12 = 16.</p>
<p>QD = 16/2 = <b>8.</b></p>

<h3>Question 3: Population Variance and Standard Deviation</h3>
<p>Calculate the population variance and standard deviation of 3, 5 and 7.</p>
<p><b>Solution:</b></p>
<p>Mean = (3 + 5 + 7)/3 = 5.</p>
<p>Squared deviations = 4, 0 and 4.</p>
<p>Variance = 8/3 ≈ 2.667.</p>
<p>Standard deviation = √2.667 ≈ <b>1.633.</b></p>

<h3>Question 4: Sample Variance</h3>
<p>For a sample of 4, 6 and 8, calculate the sample variance.</p>
<p><b>Solution:</b></p>
<p>Mean = 6.</p>
<p>Sum of squared deviations = 4 + 0 + 4 = 8.</p>
<p>s² = 8/(3 − 1) = <b>4.</b></p>

<h3>Question 5: Coefficient of Variation</h3>
<p>A data set has mean 80 and standard deviation 12. Calculate its CV.</p>
<p><b>Solution:</b></p>
<p>CV = (12/80) × 100 = <b>15%.</b></p>

<h3>Question 6: Z-Score</h3>
<p>A measurement is 75, the mean is 60 and the standard deviation is 5. Find its Z-score.</p>
<p><b>Solution:</b></p>
<p>Z = (75 − 60)/5 = <b>+3.</b></p>

<h3>Question 7: Skewness</h3>
<p>Mean = 45, median = 40 and standard deviation = 10. Calculate Pearson's second coefficient of skewness.</p>
<p><b>Solution:</b></p>
<p>Sk = 3(45 − 40)/10 = 15/10 = <b>+1.5.</b></p>

<h2>4.24. Examination Tips</h2>
<ul>
<li>Write whether the question concerns a population or a sample before selecting the variance formula.</li>
<li>Use n − 1 for the usual unbiased sample variance.</li>
<li>Keep sufficient decimal places during intermediate calculations.</li>
<li>Always show the mean before calculating deviations for variance and standard deviation.</li>
<li>Use absolute values for mean deviation and squared values for variance.</li>
<li>Remember that variance has squared units, while standard deviation has original units.</li>
<li>Use CV to compare relative variability only when its assumptions are appropriate.</li>
<li>Interpret the sign of a Z-score correctly.</li>
<li>Do not confuse positive skewness with a distribution having only positive observations.</li>
<li>In examination answers, show the formula, substitution, calculation and interpretation.</li>
</ul>
`
});
