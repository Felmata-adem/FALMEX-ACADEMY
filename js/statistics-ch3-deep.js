notesData.statistics.chapters.push({
title: "Chapter 3: Measures of Central Tendency",
content: `
<h2>CHAPTER 3: MEASURES OF CENTRAL TENDENCY</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ol>
<li>Explain the meaning and importance of measures of central tendency.</li>
<li>Understand summation notation and apply it in statistical calculations.</li>
<li>Calculate arithmetic mean for ungrouped and grouped data.</li>
<li>Calculate weighted mean and combined mean.</li>
<li>Determine the median for ungrouped and grouped data.</li>
<li>Determine the mode for ungrouped and grouped data.</li>
<li>Compare the strengths and limitations of mean, median and mode.</li>
<li>Explain the relationship among mean, median and mode.</li>
<li>Calculate and interpret quartiles, deciles and percentiles.</li>
<li>Select an appropriate measure of central tendency for different data sets.</li>
</ol>

<hr>

<h2>3.1. Introduction to Measures of Central Tendency</h2>
<p>A measure of central tendency is a single numerical value used to represent the centre or typical value of a data set. It describes where observations tend to concentrate and provides a summary of a large collection of values.</p>

<p>In research, it is often difficult to understand a large number of observations by examining each value separately. Measures of central tendency reduce the data to representative values that can be interpreted and compared.</p>

<p><b>Examples in Natural Resource Management:</b></p>
<ul>
<li>The average annual rainfall of a district.</li>
<li>The typical height of trees in a forest sample plot.</li>
<li>The middle value of soil pH measurements.</li>
<li>The most common landholding size among sampled households.</li>
<li>The average crop yield per hectare.</li>
</ul>

<p>The three most widely used measures are:</p>
<ol>
<li><b>Arithmetic Mean:</b> The sum of observations divided by the number of observations.</li>
<li><b>Median:</b> The middle observation after arranging data in order.</li>
<li><b>Mode:</b> The value that occurs most frequently.</li>
</ol>

<h2>3.2. Characteristics of a Good Measure of Central Tendency</h2>
<p>A useful measure of central tendency should ideally have the following characteristics:</p>
<ul>
<li>It should be clearly and rigidly defined.</li>
<li>It should be easy to understand and calculate.</li>
<li>It should be based on the available observations as far as possible.</li>
<li>It should be representative of the data set.</li>
<li>It should not be excessively affected by extreme observations.</li>
<li>It should be suitable for algebraic and statistical analysis where appropriate.</li>
<li>It should be relatively stable from sample to sample.</li>
</ul>
<p>No single measure satisfies all these characteristics perfectly. The appropriate measure depends on the nature and distribution of the data.</p>

<h2>3.3. Summation Notation (Σ)</h2>
<p>The Greek capital letter sigma (Σ) is used to represent summation. It means that a set of values should be added together.</p>

<p><b>Example:</b> If the observations are 4, 6, 8 and 10:</p>
<p>Σx = 4 + 6 + 8 + 10 = 28.</p>

<p><b>Important symbols:</b></p>
<table>
<tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>Σ</td><td>Summation or addition</td></tr>
<tr><td>x</td><td>An individual observation</td></tr>
<tr><td>n</td><td>Number of observations in a sample</td></tr>
<tr><td>N</td><td>Number of observations in a population or grouped distribution</td></tr>
<tr><td>f</td><td>Frequency</td></tr>
<tr><td>Σx</td><td>Sum of all observations</td></tr>
<tr><td>Σfx</td><td>Sum of frequency multiplied by value or class midpoint</td></tr>
<tr><td>x̄</td><td>Sample arithmetic mean</td></tr>
<tr><td>μ</td><td>Population arithmetic mean</td></tr>
</table>

<h3>3.3.1. Basic Rules of Summation</h3>
<p><b>Rule 1:</b> The sum of a constant repeated n times is:</p>
<p>Σc = nc</p>

<p><b>Rule 2:</b> A constant can be taken outside a summation:</p>
<p>Σ(cx) = cΣx</p>

<p><b>Rule 3:</b> The summation of a sum is equal to the sum of the separate summations:</p>
<p>Σ(x + y) = Σx + Σy</p>

<p><b>Rule 4:</b> The summation of a difference is:</p>
<p>Σ(x − y) = Σx − Σy</p>

<h2>3.4. Arithmetic Mean</h2>
<p>The arithmetic mean is the sum of all observations divided by the total number of observations. It is commonly called the average.</p>

<h3>3.4.1. Arithmetic Mean for Ungrouped Data</h3>
<p>For a set of n observations, the arithmetic mean is calculated using:</p>
<p><b>Sample mean:</b></p>
<p>x̄ = Σx / n</p>

<p><b>Population mean:</b></p>
<p>μ = Σx / N</p>

<p>Where:</p>
<ul>
<li>x̄ = sample arithmetic mean.</li>
<li>μ = population arithmetic mean.</li>
<li>Σx = sum of all observations.</li>
<li>n = sample size.</li>
<li>N = population size.</li>
</ul>

<h3>Worked Example 1: Mean of Rainfall Measurements</h3>
<p>The rainfall amounts recorded over five days were 10, 12, 15, 8 and 20 mm. Calculate the arithmetic mean rainfall.</p>

<p><b>Step 1: Write the formula.</b></p>
<p>x̄ = Σx / n</p>

<p><b>Step 2: Calculate the total.</b></p>
<p>Σx = 10 + 12 + 15 + 8 + 20 = 65 mm.</p>

<p><b>Step 3: Identify the number of observations.</b></p>
<p>n = 5.</p>

<p><b>Step 4: Substitute into the formula.</b></p>
<p>x̄ = 65 / 5 = 13 mm.</p>

<p><b>Final answer:</b> The mean daily rainfall is 13 mm.</p>

<p><b>Interpretation:</b> The arithmetic average of the five recorded daily rainfall amounts is 13 mm. It does not mean that every day received exactly 13 mm.</p>

<h3>Worked Example 2: Mean Tree Height</h3>
<p>The heights of six sampled trees, in metres, are 8, 10, 12, 9, 11 and 14. Find the mean height.</p>

<p><b>Step 1:</b></p>
<p>Σx = 8 + 10 + 12 + 9 + 11 + 14 = 64 m.</p>

<p><b>Step 2:</b></p>
<p>n = 6.</p>

<p><b>Step 3:</b></p>
<p>x̄ = 64 / 6 = 10.6667 m.</p>

<p><b>Answer:</b> Mean tree height ≈ 10.67 m.</p>

<h3>3.4.2. Arithmetic Mean Using a Frequency Distribution</h3>
<p>When observations are repeated and presented in a frequency table, the arithmetic mean is calculated by multiplying each value by its frequency, adding the products and dividing by the total frequency.</p>

<p><b>Formula:</b></p>
<p>x̄ = Σfx / Σf</p>

<p>Where:</p>
<ul>
<li>x = observed value.</li>
<li>f = frequency of the value.</li>
<li>fx = product of frequency and value.</li>
<li>Σf = total frequency.</li>
<li>Σfx = sum of all frequency-value products.</li>
</ul>

<h3>Worked Example 3: Mean from an Ungrouped Frequency Table</h3>
<p>The number of seedlings surviving in different nursery beds was recorded as follows:</p>

<table>
<tr><th>Seedlings (x)</th><th>Frequency (f)</th><th>fx</th></tr>
<tr><td>2</td><td>3</td><td>6</td></tr>
<tr><td>3</td><td>4</td><td>12</td></tr>
<tr><td>4</td><td>2</td><td>8</td></tr>
<tr><td>5</td><td>1</td><td>5</td></tr>
<tr><th>Total</th><th>10</th><th>31</th></tr>
</table>

<p><b>Step 1:</b> Calculate fx for every value.</p>
<p>For example, when x = 2 and f = 3:</p>
<p>fx = 2 × 3 = 6.</p>

<p><b>Step 2:</b> Add all frequencies.</p>
<p>Σf = 3 + 4 + 2 + 1 = 10.</p>

<p><b>Step 3:</b> Add all fx values.</p>
<p>Σfx = 6 + 12 + 8 + 5 = 31.</p>

<p><b>Step 4:</b> Apply the formula.</p>
<p>x̄ = Σfx / Σf = 31 / 10 = 3.1.</p>

<p><b>Answer:</b> The mean number of surviving seedlings per bed is 3.1.</p>

<h3>3.4.3. Arithmetic Mean for Grouped Data</h3>
<p>For grouped continuous data, the exact individual observations are not usually available. Therefore, the class midpoint is used as a representative value for every observation in that class.</p>

<p><b>Formula:</b></p>
<p>x̄ = Σfm / Σf</p>

<p>Where:</p>
<ul>
<li>m = class midpoint.</li>
<li>f = class frequency.</li>
<li>fm = frequency multiplied by midpoint.</li>
<li>Σf = total frequency.</li>
</ul>

<p><b>Class midpoint formula:</b></p>
<p>m = (Lower class limit + Upper class limit) / 2</p>

<h3>Worked Example 4: Mean from Grouped Rainfall Data</h3>
<p>The following table shows the distribution of rainfall measurements recorded from 30 observations.</p>

<table>
<tr><th>Rainfall class (mm)</th><th>Frequency (f)</th><th>Midpoint (m)</th><th>fm</th></tr>
<tr><td>10–19</td><td>4</td><td>14.5</td><td>58</td></tr>
<tr><td>20–29</td><td>8</td><td>24.5</td><td>196</td></tr>
<tr><td>30–39</td><td>10</td><td>34.5</td><td>345</td></tr>
<tr><td>40–49</td><td>6</td><td>44.5</td><td>267</td></tr>
<tr><td>50–59</td><td>2</td><td>54.5</td><td>109</td></tr>
<tr><th>Total</th><th>30</th><th></th><th>975</th></tr>
</table>

<p><b>Step 1: Calculate each class midpoint.</b></p>
<p>For the first class:</p>
<p>m = (10 + 19) / 2 = 14.5.</p>

<p><b>Step 2: Multiply each midpoint by its frequency.</b></p>
<p>For the first class:</p>
<p>fm = 4 × 14.5 = 58.</p>

<p><b>Step 3: Calculate totals.</b></p>
<p>Σf = 30 and Σfm = 975.</p>

<p><b>Step 4: Calculate the mean.</b></p>
<p>x̄ = Σfm / Σf</p>
<p>x̄ = 975 / 30 = 32.5 mm.</p>

<p><b>Answer:</b> The estimated mean rainfall is 32.5 mm.</p>

<p><b>Important:</b> The grouped mean is an estimate because class midpoints represent all observations within their respective intervals.</p>

<h3>3.4.4. Assumed Mean Method</h3>
<p>The assumed mean method simplifies calculations when the values are large or the class midpoints are inconvenient.</p>

<p><b>Formula:</b></p>
<p>x̄ = A + (Σfd / Σf)</p>

<p>Where:</p>
<ul>
<li>A = assumed mean.</li>
<li>d = x − A for ungrouped data, or m − A for grouped data.</li>
<li>f = frequency.</li>
</ul>

<h3>Worked Example 5: Assumed Mean Method</h3>
<p>Consider the following grouped distribution:</p>

<table>
<tr><th>Midpoint (m)</th><th>Frequency (f)</th><th>d = m − 25</th><th>fd</th></tr>
<tr><td>15</td><td>2</td><td>-10</td><td>-20</td></tr>
<tr><td>25</td><td>5</td><td>0</td><td>0</td></tr>
<tr><td>35</td><td>3</td><td>10</td><td>30</td></tr>
<tr><th>Total</th><th>10</th><th></th><th>10</th></tr>
</table>

<p>Assumed mean A = 25.</p>
<p>Σfd = 10 and Σf = 10.</p>
<p>x̄ = A + (Σfd / Σf)</p>
<p>x̄ = 25 + (10 / 10)</p>
<p><b>x̄ = 26.</b></p>

<h3>3.4.5. Step-Deviation Method</h3>
<p>The step-deviation method is a simplified form of the assumed mean method. It is especially useful when class intervals have equal widths.</p>

<p><b>Formula:</b></p>
<p>x̄ = A + h(Σfu / Σf)</p>

<p>Where:</p>
<ul>
<li>A = assumed mean.</li>
<li>h = common class width.</li>
<li>u = (m − A) / h.</li>
<li>f = frequency.</li>
</ul>

<h3>Worked Example 6: Step-Deviation Method</h3>
<table>
<tr><th>Midpoint (m)</th><th>f</th><th>u = (m − 30)/10</th><th>fu</th></tr>
<tr><td>10</td><td>2</td><td>-2</td><td>-4</td></tr>
<tr><td>20</td><td>3</td><td>-1</td><td>-3</td></tr>
<tr><td>30</td><td>4</td><td>0</td><td>0</td></tr>
<tr><td>40</td><td>1</td><td>1</td><td>1</td></tr>
<tr><th>Total</th><th>10</th><th></th><th>-6</th></tr>
</table>

<p>A = 30 and h = 10.</p>
<p>Σfu = -6 and Σf = 10.</p>
<p>x̄ = A + h(Σfu / Σf)</p>
<p>x̄ = 30 + 10(-6 / 10)</p>
<p>x̄ = 30 − 6.</p>
<p><b>Answer: x̄ = 24.</b></p>

<h2>3.5. Weighted Arithmetic Mean</h2>
<p>A weighted mean is an average in which different observations are assigned different weights according to their relative importance or contribution.</p>

<p>It is appropriate when all observations should not contribute equally to the final average.</p>

<p><b>Formula:</b></p>
<p>Weighted mean = Σwx / Σw</p>

<p>Where:</p>
<ul>
<li>x = observed value.</li>
<li>w = assigned weight.</li>
<li>Σwx = sum of weighted values.</li>
<li>Σw = sum of weights.</li>
</ul>

<h3>Worked Example 7: Weighted Mean of Course Scores</h3>
<p>A student receives the following scores in three assessment components:</p>

<table>
<tr><th>Assessment</th><th>Score (x)</th><th>Weight (w)</th><th>wx</th></tr>
<tr><td>Assignment</td><td>80</td><td>20</td><td>1600</td></tr>
<tr><td>Midterm</td><td>70</td><td>30</td><td>2100</td></tr>
<tr><td>Final examination</td><td>90</td><td>50</td><td>4500</td></tr>
<tr><th>Total</th><th></th><th>100</th><th>8200</th></tr>
</table>

<p><b>Step 1:</b> Multiply each score by its weight.</p>
<p><b>Step 2:</b> Add the weighted scores.</p>
<p>Σwx = 8200.</p>

<p><b>Step 3:</b> Add the weights.</p>
<p>Σw = 100.</p>

<p><b>Step 4:</b> Calculate the weighted mean.</p>
<p>Weighted mean = 8200 / 100 = 82.</p>

<p><b>Answer:</b> The weighted average score is 82.</p>

<h2>3.6. Combined Mean</h2>
<p>The combined mean is the overall mean of two or more groups when their individual means and group sizes are known.</p>

<p><b>Formula for two groups:</b></p>
<p>x̄c = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)</p>

<p>For several groups:</p>
<p>x̄c = Σ(nᵢx̄ᵢ) / Σnᵢ</p>

<p>Where:</p>
<ul>
<li>x̄c = combined mean.</li>
<li>n₁, n₂ = sizes of the groups.</li>
<li>x̄₁, x̄₂ = means of the groups.</li>
</ul>

<h3>Worked Example 8: Combined Mean Crop Yield</h3>
<p>Group A contains 20 farms with an average crop yield of 3 tonnes per hectare. Group B contains 30 farms with an average yield of 4 tonnes per hectare. Calculate the combined mean yield.</p>

<p><b>Step 1: Identify the values.</b></p>
<p>n₁ = 20, x̄₁ = 3.</p>
<p>n₂ = 30, x̄₂ = 4.</p>

<p><b>Step 2: Apply the formula.</b></p>
<p>x̄c = (20 × 3 + 30 × 4) / (20 + 30)</p>
<p>= (60 + 120) / 50</p>
<p>= 180 / 50.</p>

<p><b>Answer:</b> Combined mean yield = 3.6 tonnes per hectare.</p>

<div class="note-box">
<b>Exam warning:</b> Do not simply calculate (3 + 4) / 2 when the group sizes are different. The larger group must contribute more to the combined mean.
</div>

<h2>3.7. Median</h2>
<p>The median is the middle value of a data set after the observations have been arranged in ascending or descending order. It divides the ordered observations into two equal parts.</p>

<p>The median is especially useful when data contain extreme values because it is less affected by outliers than the arithmetic mean.</p>

<h3>3.7.1. Median for Ungrouped Data: Odd Number of Observations</h3>
<p>When the number of observations is odd, the median is the value at position:</p>
<p>Median position = (n + 1) / 2</p>

<h3>Worked Example 9: Odd Number of Observations</h3>
<p>Find the median of the following tree heights in metres:</p>
<p>12, 8, 15, 10, 9.</p>

<p><b>Step 1:</b> Arrange the observations in ascending order.</p>
<p>8, 9, 10, 12, 15.</p>

<p><b>Step 2:</b> Identify n.</p>
<p>n = 5.</p>

<p><b>Step 3:</b> Calculate the median position.</p>
<p>(n + 1) / 2 = (5 + 1) / 2 = 3.</p>

<p><b>Step 4:</b> Identify the third observation.</p>
<p><b>Median = 10 m.</b></p>

<h3>3.7.2. Median for Ungrouped Data: Even Number of Observations</h3>
<p>When the number of observations is even, the median is the arithmetic mean of the two middle values.</p>

<p><b>Formula:</b></p>
<p>Median = (Value at n/2 position + Value at (n/2 + 1) position) / 2</p>

<h3>Worked Example 10: Even Number of Observations</h3>
<p>Find the median of the rainfall values:</p>
<p>12, 8, 15, 10, 20, 18.</p>

<p><b>Step 1:</b> Arrange the data.</p>
<p>8, 10, 12, 15, 18, 20.</p>

<p><b>Step 2:</b> Identify the two middle observations.</p>
<p>There are six observations. The middle values are the third and fourth values: 12 and 15.</p>

<p><b>Step 3:</b> Calculate their average.</p>
<p>Median = (12 + 15) / 2 = 27 / 2.</p>

<p><b>Answer:</b> Median = 13.5 mm.</p>

<h3>3.7.3. Median from an Ungrouped Frequency Distribution</h3>
<p>When data are presented in a frequency table, cumulative frequency is used to locate the middle observation or observations.</p>

<h3>Worked Example 11: Median from a Frequency Table</h3>
<table>
<tr><th>Number of trees (x)</th><th>Frequency (f)</th><th>Cumulative frequency</th></tr>
<tr><td>2</td><td>2</td><td>2</td></tr>
<tr><td>3</td><td>3</td><td>5</td></tr>
<tr><td>4</td><td>4</td><td>9</td></tr>
<tr><td>5</td><td>1</td><td>10</td></tr>
</table>

<p>Total frequency N = 10.</p>
<p>The two middle positions are N/2 = 5 and N/2 + 1 = 6.</p>
<p>The fifth observation has value 3, while the sixth observation has value 4.</p>
<p>Median = (3 + 4) / 2 = <b>3.5 trees.</b></p>

<h3>3.7.4. Median for Grouped Data</h3>
<p>For grouped continuous data, the median is estimated using the median class and the cumulative frequency before that class.</p>

<p><b>Formula:</b></p>
<p>Median = L + [(N/2 − CF) / f] × h</p>

<p>Where:</p>
<ul>
<li>L = lower class boundary of the median class.</li>
<li>N = total frequency.</li>
<li>CF = cumulative frequency before the median class.</li>
<li>f = frequency of the median class.</li>
<li>h = class width.</li>
</ul>

<p><b>How to identify the median class:</b></p>
<ol>
<li>Calculate total frequency N.</li>
<li>Calculate N/2.</li>
<li>Find the first cumulative frequency equal to or greater than N/2.</li>
<li>The corresponding class is the median class.</li>
</ol>

<h3>Worked Example 12: Median from Grouped Data</h3>
<p>Use the following grouped distribution:</p>

<table>
<tr><th>Class interval</th><th>Frequency (f)</th><th>Cumulative frequency</th></tr>
<tr><td>10–19</td><td>4</td><td>4</td></tr>
<tr><td>20–29</td><td>8</td><td>12</td></tr>
<tr><td>30–39</td><td>10</td><td>22</td></tr>
<tr><td>40–49</td><td>6</td><td>28</td></tr>
<tr><td>50–59</td><td>2</td><td>30</td></tr>
<tr><th>Total</th><th>30</th><th></th></tr>
</table>

<p><b>Step 1: Calculate N/2.</b></p>
<p>N = 30.</p>
<p>N/2 = 30/2 = 15.</p>

<p><b>Step 2: Identify the median class.</b></p>
<p>The first cumulative frequency greater than or equal to 15 is 22. Therefore, the median class is 30–39.</p>

<p><b>Step 3: Identify the formula values.</b></p>
<ul>
<li>L = 29.5, the lower class boundary.</li>
<li>CF = 12, the cumulative frequency before the median class.</li>
<li>f = 10, the median class frequency.</li>
<li>h = 10, the class width.</li>
<li>N = 30.</li>
</ul>

<p><b>Step 4: Substitute into the formula.</b></p>
<p>Median = 29.5 + [(15 − 12) / 10] × 10</p>
<p>= 29.5 + (3 / 10) × 10</p>
<p>= 29.5 + 3.</p>

<p><b>Answer:</b> Estimated median = 32.5.</p>

<h2>3.8. Mode</h2>
<p>The mode is the value that occurs most frequently in a data set. It identifies the most common or most frequently observed value.</p>

<p>A data set may have:</p>
<ul>
<li><b>No mode:</b> No value occurs more frequently than the others.</li>
<li><b>One mode (unimodal):</b> One value has the highest frequency.</li>
<li><b>Two modes (bimodal):</b> Two values share the highest frequency.</li>
<li><b>More than two modes (multimodal):</b> Several values share the highest frequency.</li>
</ul>

<h3>3.8.1. Mode for Ungrouped Data</h3>
<h3>Worked Example 13</h3>
<p>Find the mode of the following observations:</p>
<p>3, 5, 4, 5, 6, 5, 7, 4.</p>

<p><b>Step 1:</b> Count the frequencies.</p>
<table>
<tr><th>Value</th><th>Frequency</th></tr>
<tr><td>3</td><td>1</td></tr>
<tr><td>4</td><td>2</td></tr>
<tr><td>5</td><td>3</td></tr>
<tr><td>6</td><td>1</td></tr>
<tr><td>7</td><td>1</td></tr>
</table>

<p><b>Step 2:</b> Identify the highest frequency.</p>
<p>The highest frequency is 3.</p>

<p><b>Answer:</b> Mode = 5.</p>

<h3>3.8.2. Mode for Grouped Data</h3>
<p>For grouped data, the class with the highest frequency is called the modal class. The mode is estimated using the grouped-data mode formula.</p>

<p><b>Formula:</b></p>
<p>Mode = L + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h</p>

<p>Where:</p>
<ul>
<li>L = lower class boundary of the modal class.</li>
<li>f₁ = frequency of the modal class.</li>
<li>f₀ = frequency of the class immediately before the modal class.</li>
<li>f₂ = frequency of the class immediately after the modal class.</li>
<li>h = class width.</li>
</ul>

<h3>Worked Example 14: Mode from Grouped Data</h3>
<p>Consider the following distribution:</p>

<table>
<tr><th>Class interval</th><th>Frequency</th></tr>
<tr><td>10–19</td><td>4</td></tr>
<tr><td>20–29</td><td>8</td></tr>
<tr><td>30–39</td><td>12</td></tr>
<tr><td>40–49</td><td>7</td></tr>
<tr><td>50–59</td><td>3</td></tr>
</table>

<p><b>Step 1: Identify the modal class.</b></p>
<p>The highest frequency is 12. Therefore, the modal class is 30–39.</p>

<p><b>Step 2: Identify the values.</b></p>
<ul>
<li>L = 29.5.</li>
<li>f₁ = 12.</li>
<li>f₀ = 8.</li>
<li>f₂ = 7.</li>
<li>h = 10.</li>
</ul>

<p><b>Step 3: Substitute into the formula.</b></p>
<p>Mode = 29.5 + [(12 − 8) / (2 × 12 − 8 − 7)] × 10</p>
<p>= 29.5 + [4 / (24 − 15)] × 10</p>
<p>= 29.5 + (4/9) × 10</p>
<p>= 29.5 + 4.4444.</p>

<p><b>Answer:</b> Estimated mode ≈ 33.94.</p>

<h2>3.9. Comparison of Mean, Median and Mode</h2>
<table>
<tr><th>Basis</th><th>Mean</th><th>Median</th><th>Mode</th></tr>
<tr><td>Meaning</td><td>Arithmetic average</td><td>Middle value</td><td>Most frequent value</td></tr>
<tr><td>Uses all values</td><td>Yes</td><td>No, mainly position</td><td>No, mainly frequency</td></tr>
<tr><td>Effect of extreme values</td><td>Highly affected</td><td>Less affected</td><td>Usually less affected</td></tr>
<tr><td>Suitable for</td><td>Numerical data</td><td>Ordered numerical or ordinal data</td><td>Numerical or categorical data</td></tr>
<tr><td>Uniqueness</td><td>One value</td><td>One central value under the chosen convention</td><td>May have none or several</td></tr>
<tr><td>Algebraic use</td><td>Strong</td><td>Limited</td><td>Limited</td></tr>
</table>

<h2>3.10. Relationship Between Mean, Median and Mode</h2>
<p>For a moderately skewed, unimodal distribution, an empirical relationship is often used:</p>

<p><b>Mode ≈ 3 Median − 2 Mean</b></p>

<p>Equivalently:</p>
<p>Mean − Mode ≈ 3(Mean − Median)</p>

<p>This is an approximate empirical relationship, not an exact mathematical law. It should not be applied automatically to every data distribution.</p>

<h3>Worked Example 15: Estimating Mode</h3>
<p>If the mean of a distribution is 40 and its median is 42, estimate the mode using the empirical relationship.</p>

<p><b>Formula:</b></p>
<p>Mode ≈ 3 Median − 2 Mean.</p>

<p><b>Substitution:</b></p>
<p>Mode ≈ 3(42) − 2(40)</p>
<p>= 126 − 80.</p>

<p><b>Answer:</b> Estimated mode ≈ 46.</p>

<h3>3.10.1. Symmetrical Distribution</h3>
<p>In a perfectly symmetrical, unimodal distribution:</p>
<p>Mean = Median = Mode.</p>

<h3>3.10.2. Positively Skewed Distribution</h3>
<p>In a typical positively skewed unimodal distribution, the long tail extends to the right.</p>
<p>Mean &gt; Median &gt; Mode.</p>

<h3>3.10.3. Negatively Skewed Distribution</h3>
<p>In a typical negatively skewed unimodal distribution, the long tail extends to the left.</p>
<p>Mean &lt; Median &lt; Mode.</p>

<h2>3.11. Quantiles</h2>
<p>Quantiles are values that divide an ordered data set into groups containing specified proportions of observations. They help describe the position of observations within a distribution.</p>

<p>The three important types of quantiles are:</p>
<ul>
<li>Quartiles divide data into four equal parts.</li>
<li>Deciles divide data into ten equal parts.</li>
<li>Percentiles divide data into one hundred equal parts.</li>
</ul>

<h2>3.12. Quartiles</h2>
<p>Quartiles divide an ordered data set into four parts, each containing approximately 25% of the observations.</p>

<ul>
<li><b>First quartile (Q₁):</b> Approximately 25% of observations lie at or below this value.</li>
<li><b>Second quartile (Q₂):</b> The median; approximately 50% of observations lie at or below this value.</li>
<li><b>Third quartile (Q₃):</b> Approximately 75% of observations lie at or below this value.</li>
</ul>

<p><b>Common position formula for ungrouped data:</b></p>
<p>Q₁ position = (n + 1) / 4</p>
<p>Q₂ position = (n + 1) / 2</p>
<p>Q₃ position = 3(n + 1) / 4</p>

<p>These position formulas are one commonly used convention. Some textbooks and software use other quartile interpolation conventions. Always follow the method specified in the course or examination.</p>

<h3>Worked Example 16: Quartiles for Ungrouped Data</h3>
<p>Find Q₁, Q₂ and Q₃ for the following data:</p>
<p>4, 6, 8, 10, 12, 14, 16, 18, 20.</p>

<p><b>Step 1: Arrange the observations.</b></p>
<p>The data are already in ascending order.</p>

<p><b>Step 2: Identify n.</b></p>
<p>n = 9.</p>

<p><b>Step 3: Calculate Q₁ position.</b></p>
<p>Q₁ position = (9 + 1) / 4 = 2.5.</p>
<p>Q₁ is halfway between the second and third observations.</p>
<p>Q₁ = (6 + 8) / 2 = <b>7.</b></p>

<p><b>Step 4: Calculate Q₂ position.</b></p>
<p>Q₂ position = (9 + 1) / 2 = 5.</p>
<p>Q₂ = fifth observation = <b>12.</b></p>

<p><b>Step 5: Calculate Q₃ position.</b></p>
<p>Q₃ position = 3(10) / 4 = 7.5.</p>
<p>Q₃ is halfway between the seventh and eighth observations.</p>
<p>Q₃ = (16 + 18) / 2 = <b>17.</b></p>

<p><b>Final answers:</b> Q₁ = 7, Q₂ = 12 and Q₃ = 17.</p>

<h2>3.13. Deciles</h2>
<p>Deciles divide an ordered data set into ten approximately equal parts. Each decile represents a 10% division of the distribution.</p>

<ul>
<li>D₁: approximately 10% of observations lie at or below it.</li>
<li>D₅: approximately 50% of observations lie at or below it; it corresponds to the median.</li>
<li>D₉: approximately 90% of observations lie at or below it.</li>
</ul>

<p><b>Common position formula:</b></p>
<p>Dₖ position = k(n + 1) / 10</p>
<p>Where k is the decile number from 1 to 9.</p>

<h3>Worked Example 17: Fifth Decile</h3>
<p>For the ordered data 5, 10, 15, 20, 25, 30, 35, 40, 45, find D₅ using the common position formula.</p>

<p>n = 9 and k = 5.</p>
<p>D₅ position = 5(9 + 1) / 10 = 50 / 10 = 5.</p>
<p>The fifth observation is 25.</p>
<p><b>Answer: D₅ = 25.</b></p>

<h2>3.14. Percentiles</h2>
<p>Percentiles divide an ordered data set into 100 approximately equal parts. The kth percentile is the value below which approximately k percent of the observations lie.</p>

<p><b>Common position formula:</b></p>
<p>Pₖ position = k(n + 1) / 100</p>

<p>Where:</p>
<ul>
<li>Pₖ = kth percentile.</li>
<li>k = percentile number.</li>
<li>n = number of observations.</li>
</ul>

<h3>Worked Example 18: Fiftieth Percentile</h3>
<p>Consider the ordered data:</p>
<p>10, 20, 30, 40, 50, 60, 70, 80, 90.</p>

<p>Find P₅₀.</p>
<p>n = 9 and k = 50.</p>
<p>P₅₀ position = 50(9 + 1) / 100 = 5.</p>
<p>The fifth observation is 50.</p>
<p><b>Answer: P₅₀ = 50.</b></p>

<p>The 50th percentile is the median under this convention.</p>

<h2>3.15. Quantiles for Grouped Data</h2>
<p>Quartiles, deciles and percentiles can also be estimated from grouped frequency distributions using the cumulative frequency table.</p>

<p><b>General quantile formula:</b></p>
<p>Quantile = L + [(Position − CF) / f] × h</p>

<p>For grouped quartiles:</p>
<p>Qₖ = L + [(kN/4 − CF) / f] × h</p>

<p>For grouped deciles:</p>
<p>Dₖ = L + [(kN/10 − CF) / f] × h</p>

<p>For grouped percentiles:</p>
<p>Pₖ = L + [(kN/100 − CF) / f] × h</p>

<p>Where:</p>
<ul>
<li>L = lower class boundary of the class containing the required quantile.</li>
<li>N = total frequency.</li>
<li>CF = cumulative frequency before that class.</li>
<li>f = frequency of that class.</li>
<li>h = class width.</li>
<li>k = quartile, decile or percentile number.</li>
</ul>

<h3>Worked Example 19: First Quartile for Grouped Data</h3>
<p>Use the following frequency distribution to estimate Q₁:</p>

<table>
<tr><th>Class interval</th><th>Frequency</th><th>Cumulative frequency</th></tr>
<tr><td>10–19</td><td>4</td><td>4</td></tr>
<tr><td>20–29</td><td>8</td><td>12</td></tr>
<tr><td>30–39</td><td>10</td><td>22</td></tr>
<tr><td>40–49</td><td>6</td><td>28</td></tr>
<tr><td>50–59</td><td>2</td><td>30</td></tr>
<tr><th>Total</th><th>30</th><th></th></tr>
</table>

<p><b>Step 1: Calculate the Q₁ position.</b></p>
<p>Q₁ position = N/4 = 30/4 = 7.5.</p>

<p><b>Step 2: Identify the quartile class.</b></p>
<p>The first cumulative frequency equal to or greater than 7.5 is 12. Therefore, the quartile class is 20–29.</p>

<p><b>Step 3: Identify the values.</b></p>
<ul>
<li>L = 19.5.</li>
<li>CF = 4.</li>
<li>f = 8.</li>
<li>h = 10.</li>
<li>N/4 = 7.5.</li>
</ul>

<p><b>Step 4: Substitute.</b></p>
<p>Q₁ = 19.5 + [(7.5 − 4) / 8] × 10</p>
<p>= 19.5 + (3.5 / 8) × 10</p>
<p>= 19.5 + 4.375.</p>

<p><b>Answer: Q₁ = 23.875.</b></p>

<h2>3.16. Selecting the Appropriate Measure</h2>
<table>
<tr><th>Situation</th><th>Recommended measure</th><th>Reason</th></tr>
<tr><td>Approximately symmetrical numerical data without serious outliers</td><td>Mean</td><td>Uses all observations</td></tr>
<tr><td>Data with extreme values or strong skewness</td><td>Median</td><td>Less affected by extreme observations</td></tr>
<tr><td>Most common category or value is required</td><td>Mode</td><td>Identifies the most frequent value</td></tr>
<tr><td>Different observations have different importance</td><td>Weighted mean</td><td>Accounts for different weights</td></tr>
<tr><td>Position within a distribution is required</td><td>Quartiles, deciles or percentiles</td><td>Shows relative position</td></tr>
</table>

<h2>3.17. Important Formula Summary</h2>
<table>
<tr><th>Measure</th><th>Formula</th></tr>
<tr><td>Mean, ungrouped</td><td>x̄ = Σx / n</td></tr>
<tr><td>Mean, frequency table</td><td>x̄ = Σfx / Σf</td></tr>
<tr><td>Mean, grouped data</td><td>x̄ = Σfm / Σf</td></tr>
<tr><td>Assumed mean</td><td>x̄ = A + Σfd / Σf</td></tr>
<tr><td>Step deviation</td><td>x̄ = A + h(Σfu / Σf)</td></tr>
<tr><td>Weighted mean</td><td>Σwx / Σw</td></tr>
<tr><td>Combined mean</td><td>Σ(nᵢx̄ᵢ) / Σnᵢ</td></tr>
<tr><td>Median, odd n</td><td>Position = (n + 1) / 2</td></tr>
<tr><td>Median, grouped</td><td>L + [(N/2 − CF) / f]h</td></tr>
<tr><td>Mode, grouped</td><td>L + [(f₁ − f₀)/(2f₁ − f₀ − f₂)]h</td></tr>
<tr><td>Empirical mode</td><td>Mode ≈ 3 Median − 2 Mean</td></tr>
<tr><td>First quartile position</td><td>(n + 1) / 4</td></tr>
<tr><td>Second quartile position</td><td>(n + 1) / 2</td></tr>
<tr><td>Third quartile position</td><td>3(n + 1) / 4</td></tr>
<tr><td>Decile position</td><td>k(n + 1) / 10</td></tr>
<tr><td>Percentile position</td><td>k(n + 1) / 100</td></tr>
</table>

<h2>3.18. Chapter Summary</h2>
<ul>
<li>Measures of central tendency summarize the centre of a data distribution.</li>
<li>The arithmetic mean is calculated by dividing the sum of observations by their number.</li>
<li>For frequency data, multiply each value by its frequency before summing.</li>
<li>For grouped data, use class midpoints to estimate the mean.</li>
<li>Weighted mean accounts for different levels of importance.</li>
<li>Combined mean uses both group means and group sizes.</li>
<li>The median is the central value after arranging observations in order.</li>
<li>The mode is the most frequently occurring value.</li>
<li>Mean, median and mode behave differently when a distribution is skewed.</li>
<li>Quartiles divide data into four parts, deciles into ten parts and percentiles into one hundred parts.</li>
<li>For grouped data, cumulative frequency helps identify the relevant class for the median and other quantiles.</li>
</ul>

<h2>3.19. Review Questions</h2>
<ol>
<li>Define measures of central tendency and explain their importance.</li>
<li>Explain the characteristics of a good average.</li>
<li>What does the summation symbol Σ represent?</li>
<li>Calculate the arithmetic mean of 12, 15, 18, 20 and 25.</li>
<li>Explain the difference between a simple mean and a weighted mean.</li>
<li>When is the combined mean formula used?</li>
<li>Distinguish between median for odd and even numbers of observations.</li>
<li>Explain how the median class is identified in grouped data.</li>
<li>Define mode and describe unimodal, bimodal and multimodal distributions.</li>
<li>Explain the relationship among mean, median and mode.</li>
<li>What are quartiles, deciles and percentiles?</li>
<li>Explain why the median may be more appropriate than the mean for highly skewed data.</li>
</ol>

<h2>3.20. Examination Calculation Practice</h2>

<h3>Question 1: Arithmetic Mean</h3>
<p>Calculate the mean of 6, 8, 10, 12 and 14.</p>
<p><b>Solution:</b></p>
<p>Σx = 6 + 8 + 10 + 12 + 14 = 50.</p>
<p>n = 5.</p>
<p>x̄ = 50/5 = <b>10.</b></p>

<h3>Question 2: Weighted Mean</h3>
<p>A student obtains 60, 75 and 90 in three assessments weighted 20%, 30% and 50%, respectively. Find the weighted mean.</p>
<p><b>Solution:</b></p>
<p>Weighted mean = (60×20 + 75×30 + 90×50) / 100</p>
<p>= (1200 + 2250 + 4500) / 100</p>
<p>= 7950 / 100 = <b>79.5.</b></p>

<h3>Question 3: Median</h3>
<p>Find the median of 7, 12, 9, 15, 10, 8 and 20.</p>
<p><b>Solution:</b></p>
<p>Ordered data: 7, 8, 9, 10, 12, 15, 20.</p>
<p>n = 7. Median position = (7 + 1)/2 = 4.</p>
<p><b>Median = 10.</b></p>

<h3>Question 4: Mode</h3>
<p>Find the mode of 4, 5, 6, 5, 7, 5, 8, 6.</p>
<p><b>Solution:</b></p>
<p>Value 5 occurs three times, more than any other value.</p>
<p><b>Mode = 5.</b></p>

<h3>Question 5: Combined Mean</h3>
<p>Twenty students have a mean score of 65, while thirty students have a mean score of 75. Find the combined mean.</p>
<p><b>Solution:</b></p>
<p>x̄c = (20×65 + 30×75) / (20 + 30)</p>
<p>= (1300 + 2250) / 50</p>
<p>= 3550 / 50.</p>
<p><b>Combined mean = 71.</b></p>

<h3>Question 6: Quartile Position</h3>
<p>A data set has 19 observations. Using the common (n + 1) position convention, find the position of Q₃.</p>
<p><b>Solution:</b></p>
<p>Q₃ position = 3(n + 1)/4</p>
<p>= 3(20)/4 = 15.</p>
<p><b>Q₃ is the 15th observation.</b></p>

<h2>3.21. Examination Tips</h2>
<ul>
<li>Always arrange raw data before finding the median or quantiles.</li>
<li>For frequency tables, use cumulative frequency to locate the median position.</li>
<li>For grouped data, use class boundaries rather than class limits in interpolation formulae.</li>
<li>Do not confuse frequency f with cumulative frequency CF.</li>
<li>For grouped means, calculate class midpoints before multiplying by frequency.</li>
<li>For weighted means, divide by the total weight, not automatically by the number of observations.</li>
<li>For combined means, account for the size of every group.</li>
<li>Remember that the empirical mean-median-mode relationship is approximate.</li>
<li>When calculating quartiles, deciles or percentiles, follow the position convention required by your course.</li>
<li>Show the formula, substitution, arithmetic steps and final interpretation in examination answers.</li>
</ul>
`
});
