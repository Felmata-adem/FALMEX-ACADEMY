notesData.statistics.chapters.push({
title: "Chapter 7: One-Sample Statistical Inference",
content: `
<h2>CHAPTER 7: ONE-SAMPLE STATISTICAL INFERENCE</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Explain statistical inference and its importance in research.</li>
<li>Distinguish population parameters from sample statistics.</li>
<li>Explain point estimation and properties of good estimators.</li>
<li>Construct and interpret confidence intervals.</li>
<li>Choose between Z and t procedures for estimating a population mean.</li>
<li>Formulate null and alternative hypotheses.</li>
<li>Distinguish one-tailed and two-tailed tests.</li>
<li>Explain Type I and Type II errors.</li>
<li>Calculate one-sample Z and t test statistics.</li>
<li>Make evidence-based conclusions from sample data.</li>
</ul>

<h2>7.1. Introduction to Statistical Inference</h2>
<p>Statistical inference is the process of using information obtained from a sample to draw conclusions about a larger population. In many research situations, studying every member of a population is too expensive, time-consuming or impossible. Researchers therefore select a sample and use statistical methods to estimate population characteristics or test claims about them.</p>

<h3>Examples in Natural Resource Management</h3>
<ul>
<li>Measuring soil organic matter in selected plots to estimate the average for an entire watershed.</li>
<li>Sampling households to estimate the proportion using improved water sources.</li>
<li>Measuring tree heights in sample plots to estimate average tree height in a forest.</li>
<li>Testing whether a restoration project has increased average seedling survival.</li>
<li>Sampling river water to investigate whether the average concentration of a pollutant exceeds a standard.</li>
</ul>

<h3>Population and Sample</h3>
<p><b>Population:</b> The complete set of individuals, objects, measurements or observations under investigation.</p>
<p><b>Sample:</b> A subset selected from the population for data collection and analysis.</p>
<p><b>Parameter:</b> A numerical characteristic of a population. Common symbols include μ for population mean, σ for population standard deviation and p for population proportion.</p>
<p><b>Statistic:</b> A numerical quantity calculated from sample observations. Common symbols include x̄ for sample mean, s for sample standard deviation and p̂ for sample proportion.</p>

<table>
<tr><th>Population parameter</th><th>Sample statistic</th></tr>
<tr><td>Population mean μ</td><td>Sample mean x̄</td></tr>
<tr><td>Population standard deviation σ</td><td>Sample standard deviation s</td></tr>
<tr><td>Population variance σ²</td><td>Sample variance s²</td></tr>
<tr><td>Population proportion p</td><td>Sample proportion p̂</td></tr>
</table>

<h3>Two Main Areas of Statistical Inference</h3>
<ol>
<li><b>Estimation:</b> Using sample data to estimate an unknown population parameter.</li>
<li><b>Hypothesis testing:</b> Using sample evidence to evaluate a claim about a population parameter.</li>
</ol>

<h2>7.2. Point Estimation</h2>
<p>Point estimation is the process of using a single numerical value calculated from sample data to estimate an unknown population parameter.</p>
<p>For example, if a sample of 40 soil plots has an average organic matter content of 3.2%, the value 3.2% is a point estimate of the population mean organic matter content.</p>

<h3>7.2.1. Estimator and Estimate</h3>
<p><b>Estimator:</b> A rule or statistic used to estimate an unknown population parameter.</p>
<p><b>Estimate:</b> The actual numerical value obtained after applying the estimator to a particular sample.</p>
<p>For population mean μ, the sample mean x̄ is commonly used as an estimator:</p>
<p><b>x̄ = Σxᵢ/n.</b></p>
<p>Here, xᵢ represents each sample observation and n is the sample size.</p>

<h3>Worked Example 1: Point Estimate of Mean Soil pH</h3>
<p>A researcher records the following soil pH values from five sample plots: 5.8, 6.2, 6.0, 6.4 and 5.6. Estimate the population mean pH using the sample mean.</p>
<p><b>Step 1: Write the formula.</b></p>
<p>x̄ = Σxᵢ/n.</p>
<p><b>Step 2: Add the observations.</b></p>
<p>Σxᵢ = 5.8 + 6.2 + 6.0 + 6.4 + 5.6 = 30.0.</p>
<p><b>Step 3: Divide by sample size.</b></p>
<p>x̄ = 30.0/5.</p>
<p><b>Answer: x̄ = 6.0.</b></p>
<p>Interpretation: The estimated population mean soil pH is 6.0.</p>

<h3>7.2.2. Properties of a Good Estimator</h3>

<h4>1. Unbiasedness</h4>
<p>An estimator is unbiased if its expected value equals the true population parameter.</p>
<p><b>E(θ̂) = θ.</b></p>
<p>Where θ is the population parameter and θ̂ is its estimator.</p>
<p>An unbiased estimator does not systematically overestimate or underestimate the parameter over repeated sampling.</p>

<h4>2. Efficiency or Minimum Variance</h4>
<p>Among unbiased estimators of the same parameter, an estimator with smaller variance is generally preferred because its estimates tend to be more concentrated around the true parameter.</p>

<h4>3. Consistency</h4>
<p>An estimator is consistent if it approaches the true population parameter as the sample size increases.</p>
<p>In general, increasing a properly selected sample size improves the stability and precision of an estimate.</p>

<h4>4. Sufficiency</h4>
<p>A sufficient estimator or statistic contains all the sample information relevant to estimating a specified parameter under the statistical model being used.</p>

<h3>Worked Example 2: Understanding Unbiasedness</h3>
<p>Suppose a population has a true mean of 50. An estimator produces an average estimate of 50 over many repeated samples.</p>
<p>E(θ̂) = 50 = θ.</p>
<p>Therefore, the estimator is unbiased under this condition.</p>
<p>Note: One individual sample estimate does not have to equal 50. Unbiasedness concerns the average behavior over repeated sampling.</p>

<h2>7.3. Interval Estimation</h2>
<p>A point estimate provides one value, but it does not show how uncertain that estimate may be. Interval estimation provides a range of plausible values for an unknown population parameter.</p>
<p>A confidence interval has the general form:</p>
<p><b>Point estimate ± Margin of Error.</b></p>
<p>Lower limit = Point estimate − Margin of Error.</p>
<p>Upper limit = Point estimate + Margin of Error.</p>

<h3>7.3.1. Confidence Level</h3>
<p>The confidence level describes the long-run proportion of confidence intervals that would contain the true population parameter if the same sampling procedure were repeated many times.</p>
<p>Common confidence levels are:</p>
<ul>
<li>90% confidence: α = 0.10.</li>
<li>95% confidence: α = 0.05.</li>
<li>99% confidence: α = 0.01.</li>
</ul>
<p>Here α is the significance level, and 1 − α is the confidence coefficient.</p>

<h3>7.3.2. Critical Values for Common Confidence Levels</h3>
<table>
<tr><th>Confidence level</th><th>α</th><th>Two-tailed Z critical value</th></tr>
<tr><td>90%</td><td>0.10</td><td>1.645</td></tr>
<tr><td>95%</td><td>0.05</td><td>1.960</td></tr>
<tr><td>99%</td><td>0.01</td><td>2.576</td></tr>
</table>
<p>These are standard Normal critical values for two-sided intervals. A t critical value depends on degrees of freedom.</p>

<h2>7.4. Confidence Interval for a Population Mean When σ Is Known</h2>
<p>When the population standard deviation σ is known and the sampling conditions are appropriate, the confidence interval for a population mean is:</p>
<p><b>x̄ ± Z(α/2) × σ/√n.</b></p>
<p>Lower limit = x̄ − Z(α/2)σ/√n.</p>
<p>Upper limit = x̄ + Z(α/2)σ/√n.</p>

<h3>Meaning of the Symbols</h3>
<ul>
<li>x̄ = sample mean.</li>
<li>σ = population standard deviation.</li>
<li>n = sample size.</li>
<li>Z(α/2) = standard Normal critical value for a two-sided confidence interval.</li>
<li>σ/√n = standard error of the sample mean when σ is known.</li>
</ul>

<h3>Worked Example 3: 95% Confidence Interval for Mean Rainfall</h3>
<p>A random sample of 100 days gives an average rainfall of 820 mm when measured over the relevant annualized observation units. Assume the population standard deviation is known to be 100 mm. Construct a 95% confidence interval for the population mean.</p>
<p><b>Given:</b> x̄ = 820, σ = 100, n = 100.</p>
<p>For 95% confidence, Z(α/2) = 1.96.</p>
<p><b>Step 1: Calculate standard error.</b></p>
<p>SE = σ/√n = 100/√100 = 100/10 = 10.</p>
<p><b>Step 2: Calculate margin of error.</b></p>
<p>ME = 1.96 × 10 = 19.6.</p>
<p><b>Step 3: Calculate lower limit.</b></p>
<p>820 − 19.6 = 800.4.</p>
<p><b>Step 4: Calculate upper limit.</b></p>
<p>820 + 19.6 = 839.6.</p>
<p><b>Answer: 95% CI = [800.4, 839.6].</b></p>
<p>Interpretation: The interval estimation procedure gives a 95% confidence interval from 800.4 to 839.6 mm for the population mean.</p>

<h3>Worked Example 4: 90% Confidence Interval</h3>
<p>A sample of 64 farms has a mean annual production of 42 tonnes. The population standard deviation is known to be 8 tonnes. Construct a 90% confidence interval.</p>
<p>Given: x̄ = 42, σ = 8, n = 64.</p>
<p>For 90% confidence, Z(α/2) = 1.645.</p>
<p>SE = 8/√64 = 8/8 = 1.</p>
<p>ME = 1.645 × 1 = 1.645.</p>
<p>Lower limit = 42 − 1.645 = 40.355.</p>
<p>Upper limit = 42 + 1.645 = 43.645.</p>
<p><b>Answer: [40.355, 43.645] tonnes.</b></p>

<h2>7.5. Confidence Interval for a Population Mean When σ Is Unknown</h2>
<p>In many real research situations, the population standard deviation is unknown. We estimate it using the sample standard deviation s. The Student's t distribution is then used under appropriate assumptions.</p>
<p><b>Confidence interval:</b></p>
<p>x̄ ± t(α/2, n−1) × s/√n.</p>
<p>Where:</p>
<ul>
<li>s = sample standard deviation.</li>
<li>n − 1 = degrees of freedom.</li>
<li>t(α/2, n−1) = t critical value.</li>
<li>s/√n = estimated standard error.</li>
</ul>

<h3>Sample Standard Deviation</h3>
<p><b>s = √[Σ(xᵢ − x̄)²/(n−1)].</b></p>
<p>The denominator is n − 1 because one degree of freedom is used when the sample mean is estimated from the data.</p>

<h3>Worked Example 5: Confidence Interval for Soil Moisture</h3>
<p>A researcher randomly selects 10 soil plots. The sample mean moisture content is 24%, and the sample standard deviation is 4%. Assume the observations are reasonably consistent with a Normal population. Construct a 95% confidence interval for the population mean.</p>
<p><b>Given:</b> x̄ = 24, s = 4, n = 10.</p>
<p>Degrees of freedom = 10 − 1 = 9.</p>
<p>For a 95% two-sided interval with df = 9, t critical ≈ 2.262.</p>
<p><b>Step 1: Standard error.</b></p>
<p>SE = s/√n = 4/√10 ≈ 1.2649.</p>
<p><b>Step 2: Margin of error.</b></p>
<p>ME = 2.262 × 1.2649 ≈ 2.86.</p>
<p><b>Step 3: Lower limit.</b></p>
<p>24 − 2.86 = 21.14.</p>
<p><b>Step 4: Upper limit.</b></p>
<p>24 + 2.86 = 26.86.</p>
<p><b>Answer: 95% CI ≈ [21.14%, 26.86%].</b></p>

<h3>Worked Example 6: Confidence Interval from Raw Data</h3>
<p>Five sample plots have soil pH values of 5, 6, 7, 6 and 6. Construct a 95% confidence interval for the population mean, assuming an approximately Normal population.</p>
<p><b>Step 1: Calculate the sample mean.</b></p>
<p>x̄ = (5 + 6 + 7 + 6 + 6)/5 = 30/5 = 6.</p>
<p><b>Step 2: Calculate deviations and squared deviations.</b></p>
<table>
<tr><th>xᵢ</th><th>xᵢ − x̄</th><th>(xᵢ − x̄)²</th></tr>
<tr><td>5</td><td>−1</td><td>1</td></tr>
<tr><td>6</td><td>0</td><td>0</td></tr>
<tr><td>7</td><td>1</td><td>1</td></tr>
<tr><td>6</td><td>0</td><td>0</td></tr>
<tr><td>6</td><td>0</td><td>0</td></tr>
<tr><td>Total</td><td>0</td><td>2</td></tr>
</table>
<p><b>Step 3: Calculate sample standard deviation.</b></p>
<p>s = √[2/(5−1)] = √0.5 ≈ 0.7071.</p>
<p><b>Step 4: Degrees of freedom.</b></p>
<p>df = 5 − 1 = 4.</p>
<p>For a 95% two-sided interval, t critical ≈ 2.776.</p>
<p><b>Step 5: Standard error.</b></p>
<p>SE = 0.7071/√5 ≈ 0.3162.</p>
<p><b>Step 6: Margin of error.</b></p>
<p>ME = 2.776 × 0.3162 ≈ 0.878.</p>
<p><b>Step 7: Confidence limits.</b></p>
<p>Lower = 6 − 0.878 = 5.122.</p>
<p>Upper = 6 + 0.878 = 6.878.</p>
<p><b>Answer: 95% CI ≈ [5.122, 6.878].</b></p>

<h2>7.6. Interpretation of Confidence Intervals</h2>
<p>A 95% confidence level means that if the same sampling method were repeated many times and an interval were calculated each time, approximately 95% of those intervals would contain the true population parameter.</p>
<p>After a particular interval has been calculated, the population parameter is fixed. It is not correct in the strict frequentist interpretation to say that there is a 95% probability that this fixed parameter lies in the already calculated interval.</p>
<p>A practical interpretation is: We are 95% confident that the interval produced by this method contains the population mean.</p>

<h3>Factors Affecting Confidence Interval Width</h3>
<ul>
<li><b>Confidence level:</b> A higher confidence level produces a wider interval.</li>
<li><b>Sample size:</b> A larger sample generally produces a narrower interval.</li>
<li><b>Variability:</b> Greater population or sample variability produces a wider interval.</li>
<li><b>Critical value:</b> A larger critical value increases the margin of error.</li>
</ul>

<h3>Worked Example 7: Effect of Sample Size</h3>
<p>Suppose σ = 12 and a 95% confidence level is used.</p>
<p>Case A: n = 36.</p>
<p>ME = 1.96 × 12/√36 = 1.96 × 2 = 3.92.</p>
<p>Case B: n = 144.</p>
<p>ME = 1.96 × 12/√144 = 1.96 × 1 = 1.96.</p>
<p><b>Conclusion:</b> Increasing sample size from 36 to 144 reduces the margin of error from 3.92 to 1.96.</p>

<h2>7.7. Introduction to Hypothesis Testing</h2>
<p>A statistical hypothesis is a statement or claim about a population parameter. Hypothesis testing uses sample data to evaluate whether the evidence is strong enough to reject a specified null hypothesis.</p>

<h3>7.7.1. Null Hypothesis (H₀)</h3>
<p>The null hypothesis is the statement initially treated as the reference claim. It commonly specifies equality to a particular value.</p>
<p>Example: H₀: μ = 20.</p>

<h3>7.7.2. Alternative Hypothesis (H₁ or Hₐ)</h3>
<p>The alternative hypothesis describes the claim that conflicts with the null hypothesis.</p>
<p>Examples:</p>
<ul>
<li>H₁: μ ≠ 20, meaning the mean is different from 20.</li>
<li>H₁: μ &gt; 20, meaning the mean is greater than 20.</li>
<li>H₁: μ &lt; 20, meaning the mean is less than 20.</li>
</ul>

<h2>7.8. Types of Hypothesis Tests</h2>

<h3>1. Two-Tailed Test</h3>
<p>A two-tailed test is used when the alternative hypothesis looks for a difference in either direction.</p>
<p>H₀: μ = μ₀.</p>
<p>H₁: μ ≠ μ₀.</p>
<p>The rejection region is divided between the two tails. For a Z test, the critical boundaries are −Z(α/2) and +Z(α/2).</p>

<h3>2. Right-Tailed Test</h3>
<p>A right-tailed test is used when the research claim is that the population mean is greater than a specified value.</p>
<p>H₀: μ = μ₀.</p>
<p>H₁: μ &gt; μ₀.</p>
<p>The rejection region is in the right tail.</p>

<h3>3. Left-Tailed Test</h3>
<p>A left-tailed test is used when the research claim is that the population mean is less than a specified value.</p>
<p>H₀: μ = μ₀.</p>
<p>H₁: μ &lt; μ₀.</p>
<p>The rejection region is in the left tail.</p>

<h2>7.9. Level of Significance</h2>
<p>The significance level, α, is the probability of a Type I error that the testing procedure is designed to control when the null hypothesis is true.</p>
<p>Common values include:</p>
<ul>
<li>α = 0.10.</li>
<li>α = 0.05.</li>
<li>α = 0.01.</li>
</ul>
<p>A smaller significance level requires stronger evidence before rejecting H₀.</p>

<h2>7.10. Errors in Hypothesis Testing</h2>

<h3>Type I Error</h3>
<p>A Type I error occurs when the null hypothesis is rejected even though it is actually true.</p>
<p>Its probability is controlled by the significance level α.</p>

<h3>Type II Error</h3>
<p>A Type II error occurs when the null hypothesis is not rejected even though it is actually false.</p>
<p>Its probability is represented by β.</p>

<table>
<tr><th>Decision</th><th>H₀ is true</th><th>H₀ is false</th></tr>
<tr><td>Do not reject H₀</td><td>Correct decision</td><td>Type II error (β)</td></tr>
<tr><td>Reject H₀</td><td>Type I error (α)</td><td>Correct decision (power = 1−β)</td></tr>
</table>

<h3>Statistical Power</h3>
<p>Power is the probability of correctly rejecting a false null hypothesis.</p>
<p><b>Power = 1 − β.</b></p>
<p>Power is affected by sample size, variability, effect size and significance level.</p>

<h2>7.11. General Steps in Hypothesis Testing</h2>
<ol>
<li>Define the population parameter and the research question.</li>
<li>State the null hypothesis H₀.</li>
<li>State the alternative hypothesis H₁.</li>
<li>Choose the significance level α.</li>
<li>Check the assumptions and select the appropriate test.</li>
<li>Calculate the test statistic.</li>
<li>Find the critical value or p-value.</li>
<li>Compare the evidence with the decision rule.</li>
<li>State the conclusion in the context of the research problem.</li>
</ol>

<h2>7.12. One-Sample Z Test for a Population Mean</h2>
<p>When the population standard deviation σ is known and the sampling distribution conditions are appropriate, the Z statistic is:</p>
<p><b>Z = (x̄ − μ₀)/(σ/√n).</b></p>
<p>Where x̄ is the sample mean, μ₀ is the hypothesized mean, σ is the population standard deviation and n is sample size.</p>

<h3>Worked Example 8: Right-Tailed Z Test</h3>
<p>A researcher claims that the average annual household water use in a community is greater than 50 cubic metres. A random sample of 64 households has a mean of 53 cubic metres. The population standard deviation is known to be 12 cubic metres. Test the claim at the 5% significance level.</p>
<p><b>Step 1: State hypotheses.</b></p>
<p>H₀: μ = 50.</p>
<p>H₁: μ &gt; 50.</p>
<p>This is a right-tailed test.</p>
<p><b>Step 2: Significance level.</b></p>
<p>α = 0.05.</p>
<p>Critical Z = 1.645.</p>
<p><b>Step 3: Calculate standard error.</b></p>
<p>SE = 12/√64 = 12/8 = 1.5.</p>
<p><b>Step 4: Calculate Z.</b></p>
<p>Z = (53 − 50)/1.5 = 3/1.5 = 2.00.</p>
<p><b>Step 5: Make decision.</b></p>
<p>Calculated Z = 2.00, critical Z = 1.645.</p>
<p>Since 2.00 &gt; 1.645, reject H₀.</p>
<p><b>Conclusion:</b> At the 5% significance level, the sample provides sufficient evidence that the population mean household water use is greater than 50 cubic metres.</p>

<h3>Worked Example 9: Two-Tailed Z Test</h3>
<p>A laboratory standard states that the mean soil pH should be 7. A random sample of 100 measurements has a mean of 7.3. Assume the population standard deviation is 1.5. Test whether the population mean differs from 7 at α = 0.05.</p>
<p><b>Step 1: Hypotheses.</b></p>
<p>H₀: μ = 7.</p>
<p>H₁: μ ≠ 7.</p>
<p><b>Step 2: Critical value.</b></p>
<p>For a two-tailed test at α = 0.05, critical values are ±1.96.</p>
<p><b>Step 3: Standard error.</b></p>
<p>SE = 1.5/√100 = 1.5/10 = 0.15.</p>
<p><b>Step 4: Test statistic.</b></p>
<p>Z = (7.3 − 7)/0.15 = 0.3/0.15 = 2.00.</p>
<p><b>Step 5: Decision.</b></p>
<p>|2.00| &gt; 1.96, so reject H₀.</p>
<p><b>Conclusion:</b> There is statistically significant evidence at the 5% level that the population mean soil pH differs from 7.</p>

<h2>7.13. One-Sample t Test for a Population Mean</h2>
<p>When the population standard deviation is unknown, the sample standard deviation s is used. Under the appropriate assumptions, the test statistic follows a Student's t distribution with n − 1 degrees of freedom.</p>
<p><b>t = (x̄ − μ₀)/(s/√n).</b></p>
<p>Degrees of freedom = n − 1.</p>

<h3>Worked Example 10: One-Sample t Test for Soil Organic Matter</h3>
<p>A researcher wants to test whether the average soil organic matter content is greater than 3%. A random sample of 10 plots gives a mean of 3.4% and sample standard deviation of 0.5%. Assume the population is approximately Normal. Test at α = 0.05.</p>
<p><b>Step 1: Hypotheses.</b></p>
<p>H₀: μ = 3%.</p>
<p>H₁: μ &gt; 3%.</p>
<p><b>Step 2: Degrees of freedom.</b></p>
<p>df = 10 − 1 = 9.</p>
<p>For a right-tailed test at α = 0.05 and df = 9, t critical ≈ 1.833.</p>
<p><b>Step 3: Standard error.</b></p>
<p>SE = 0.5/√10 ≈ 0.1581.</p>
<p><b>Step 4: Calculate t.</b></p>
<p>t = (3.4 − 3)/0.1581.</p>
<p>t ≈ 2.53.</p>
<p><b>Step 5: Decision.</b></p>
<p>2.53 &gt; 1.833, therefore reject H₀.</p>
<p><b>Conclusion:</b> At the 5% significance level, there is sufficient evidence that the population mean soil organic matter content is greater than 3%.</p>

<h3>Worked Example 11: Left-Tailed t Test</h3>
<p>A researcher investigates whether the average seedling height after treatment is below 20 cm. A random sample of 16 seedlings has a mean height of 18 cm and standard deviation of 4 cm. Assume the population is approximately Normal. Test at α = 0.05.</p>
<p><b>Step 1: Hypotheses.</b></p>
<p>H₀: μ = 20 cm.</p>
<p>H₁: μ &lt; 20 cm.</p>
<p><b>Step 2: Degrees of freedom.</b></p>
<p>df = 16 − 1 = 15.</p>
<p>Left-tail critical t ≈ −1.753.</p>
<p><b>Step 3: Standard error.</b></p>
<p>SE = 4/√16 = 4/4 = 1.</p>
<p><b>Step 4: Test statistic.</b></p>
<p>t = (18 − 20)/1 = −2.</p>
<p><b>Step 5: Decision.</b></p>
<p>−2 &lt; −1.753, so reject H₀.</p>
<p><b>Conclusion:</b> There is sufficient evidence at the 5% significance level that the population mean seedling height is below 20 cm.</p>

<h2>7.14. Critical Value Method and p-Value Method</h2>

<h3>Critical Value Method</h3>
<p>Compare the calculated test statistic with the critical value from the appropriate probability distribution.</p>
<ul>
<li>Two-tailed Z test: reject H₀ if |Z| &gt; Z(α/2).</li>
<li>Right-tailed Z test: reject H₀ if Z &gt; Z(α).</li>
<li>Left-tailed Z test: reject H₀ if Z &lt; −Z(α).</li>
<li>For t tests, use the corresponding t critical value and degrees of freedom.</li>
</ul>

<h3>p-Value Method</h3>
<p>The p-value is the probability, assuming the null hypothesis is true, of obtaining a test statistic at least as extreme as the observed statistic in the direction or directions specified by the alternative hypothesis.</p>
<p>Decision rule:</p>
<ul>
<li>If p-value ≤ α, reject H₀.</li>
<li>If p-value &gt; α, do not reject H₀.</li>
</ul>
<p>A p-value is not the probability that H₀ is true.</p>

<h3>Worked Example 12: Decision Using a p-Value</h3>
<p>A statistical test gives p = 0.018. The significance level is 0.05.</p>
<p>Since 0.018 &lt; 0.05, reject H₀.</p>
<p>There is statistically significant evidence against the null hypothesis at the 5% level.</p>
<p>If the significance level were 0.01, then 0.018 &gt; 0.01 and H₀ would not be rejected at that stricter level.</p>

<h2>7.15. Choosing Between Z and t Procedures</h2>
<table>
<tr><th>Situation</th><th>Common procedure</th></tr>
<tr><td>Population standard deviation σ is known and conditions are suitable.</td><td>Z procedure</td></tr>
<tr><td>Population standard deviation is unknown and sample standard deviation s is used.</td><td>t procedure</td></tr>
<tr><td>Small sample and population approximately Normal.</td><td>Usually t procedure if σ is unknown.</td></tr>
<tr><td>Large sample with σ unknown.</td><td>Often t procedure; for large df, t and Z critical values become close.</td></tr>
</table>
<p>Do not choose a test based only on the sample size. Consider whether σ is known, the sampling design, independence and the distributional assumptions.</p>

<h2>7.16. Common Examination Mistakes</h2>
<ul>
<li>Confusing a population parameter with a sample statistic.</li>
<li>Calling a point estimate a confidence interval.</li>
<li>Using σ when only sample standard deviation s is available.</li>
<li>Forgetting that t procedures use n − 1 degrees of freedom for a one-sample mean.</li>
<li>Using a two-tailed critical value for a one-tailed test.</li>
<li>Failing to divide α by 2 for a two-tailed critical-value test.</li>
<li>Writing an alternative hypothesis in the wrong direction.</li>
<li>Confusing Type I error with Type II error.</li>
<li>Claiming that failure to reject H₀ proves H₀ is true.</li>
<li>Interpreting a p-value as the probability that the null hypothesis is true.</li>
<li>Giving a numerical decision without explaining it in the research context.</li>
<li>Using a t procedure without checking whether the assumptions are reasonable.</li>
</ul>

<h2>7.17. Complete Formula Summary</h2>
<table>
<tr><th>Concept</th><th>Formula</th></tr>
<tr><td>Sample mean</td><td>x̄ = Σxᵢ/n</td></tr>
<tr><td>Sample variance</td><td>s² = Σ(xᵢ−x̄)²/(n−1)</td></tr>
<tr><td>Sample standard deviation</td><td>s = √[Σ(xᵢ−x̄)²/(n−1)]</td></tr>
<tr><td>Standard error when σ known</td><td>SE = σ/√n</td></tr>
<tr><td>Standard error when σ unknown</td><td>SE = s/√n</td></tr>
<tr><td>General interval estimate</td><td>Point estimate ± Margin of Error</td></tr>
<tr><td>Z confidence interval for μ</td><td>x̄ ± Z(α/2)σ/√n</td></tr>
<tr><td>t confidence interval for μ</td><td>x̄ ± t(α/2,n−1)s/√n</td></tr>
<tr><td>One-sample Z statistic</td><td>Z = (x̄−μ₀)/(σ/√n)</td></tr>
<tr><td>One-sample t statistic</td><td>t = (x̄−μ₀)/(s/√n)</td></tr>
<tr><td>Degrees of freedom</td><td>df = n−1</td></tr>
<tr><td>Power</td><td>1−β</td></tr>
</table>

<h2>7.18. Examination Practice Questions</h2>

<h3>Question 1: Point Estimation</h3>
<p>A sample of five farms produces 12, 15, 14, 16 and 13 tonnes of crop. Calculate the sample mean.</p>
<p><b>Answer:</b> x̄ = (12+15+14+16+13)/5 = 70/5 = 14 tonnes.</p>

<h3>Question 2: Confidence Interval with Known σ</h3>
<p>A sample of 100 plots has a mean soil moisture of 25%. The known population standard deviation is 5%. Construct a 95% confidence interval.</p>
<p><b>Answer:</b> SE = 5/10 = 0.5. ME = 1.96×0.5 = 0.98. CI = [24.02%, 25.98%].</p>

<h3>Question 3: Degrees of Freedom</h3>
<p>A sample contains 18 observations. Find the degrees of freedom for a one-sample t procedure.</p>
<p><b>Answer:</b> df = 18−1 = 17.</p>

<h3>Question 4: Type I Error</h3>
<p>Explain Type I error in a study testing whether a water treatment system reduces contamination.</p>
<p><b>Answer:</b> Concluding that the treatment reduces contamination when in reality the null hypothesis of no reduction is true.</p>

<h3>Question 5: Hypothesis Direction</h3>
<p>A researcher wants to determine whether the average river turbidity exceeds 10 units. Write the hypotheses.</p>
<p><b>Answer:</b> H₀: μ = 10; H₁: μ &gt; 10. This is a right-tailed test.</p>

<h3>Question 6: One-Sample Z Test</h3>
<p>A sample of 36 households has mean water consumption of 55 litres. The hypothesized mean is 50 litres and known population standard deviation is 12 litres. Calculate Z.</p>
<p><b>Answer:</b> SE = 12/6 = 2. Z = (55−50)/2 = 2.5.</p>

<h3>Question 7: One-Sample t Test</h3>
<p>A sample of 25 plots has mean soil pH of 6.4 and standard deviation 0.5. Test statistic against μ₀ = 6.0.</p>
<p><b>Answer:</b> SE = 0.5/5 = 0.1. t = (6.4−6.0)/0.1 = 4.0. df = 24.</p>

<h3>Question 8: p-Value</h3>
<p>A test produces p = 0.07. Decide at α = 0.05.</p>
<p><b>Answer:</b> Since 0.07 &gt; 0.05, do not reject H₀.</p>

<h2>7.19. Final Examination Advice</h2>
<ul>
<li>Begin every inference problem by identifying the population parameter.</li>
<li>Write the given values and units clearly.</li>
<li>For confidence intervals, calculate standard error before margin of error.</li>
<li>For hypothesis testing, write H₀ and H₁ before calculating the test statistic.</li>
<li>Identify whether the test is left-tailed, right-tailed or two-tailed.</li>
<li>Use the correct critical value and degrees of freedom.</li>
<li>Show all calculation steps, not only the final answer.</li>
<li>Use the words reject or do not reject H₀, rather than claiming that a hypothesis has been proved.</li>
<li>Always finish with a conclusion related to the research question.</li>
</ul>

<h2>Chapter 7 Summary</h2>
<p>Statistical inference allows researchers to use sample information to estimate population parameters and evaluate hypotheses. Point estimation provides a single estimated value, while interval estimation provides a range of plausible values. Confidence intervals use Z or t distributions depending on the available information and assumptions. Hypothesis testing evaluates claims through null and alternative hypotheses, significance levels, test statistics and p-values. Correct interpretation requires understanding sampling uncertainty, test assumptions and the distinction between statistical evidence and proof.</p>
`
});
