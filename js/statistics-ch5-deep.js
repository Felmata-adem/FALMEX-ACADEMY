notesData.statistics.chapters.push({
title: "Chapter 5: Elementary Probability",
content: `
<h2>CHAPTER 5: ELEMENTARY PROBABILITY</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define probability and explain its importance.</li>
<li>Understand random experiments, outcomes, sample spaces and events.</li>
<li>Apply classical, empirical and subjective approaches to probability.</li>
<li>Use the addition and multiplication rules of probability.</li>
<li>Apply permutations and combinations to counting problems.</li>
<li>Calculate conditional probabilities.</li>
<li>Distinguish between independent and mutually exclusive events.</li>
<li>Solve probability problems related to environmental and natural resource management.</li>
</ul>

<h2>5.1. Introduction to Probability</h2>
<p>Probability is the branch of statistics concerned with measuring uncertainty. It describes the likelihood that a particular event will occur.</p>
<p>Probability values range from 0 to 1:</p>
<ul>
<li>Probability 0 means an impossible event.</li>
<li>Probability 1 means a certain event.</li>
<li>Probability between 0 and 1 indicates varying degrees of likelihood.</li>
</ul>
<p>Probability can also be expressed as a percentage by multiplying its decimal value by 100.</p>

<h3>Importance of Probability in Natural Resource Management</h3>
<ul>
<li>Estimating the likelihood of drought and extreme rainfall.</li>
<li>Assessing the risk of forest fires.</li>
<li>Studying the occurrence of soil erosion events.</li>
<li>Evaluating crop failure risks.</li>
<li>Planning conservation and restoration projects under uncertainty.</li>
<li>Interpreting sampling results and scientific research.</li>
</ul>

<h2>5.2. Basic Terms in Probability</h2>

<h3>5.2.1. Random Experiment</h3>
<p>A random experiment is a process that produces one outcome from several possible outcomes, where the exact result cannot be predicted with certainty in advance.</p>
<p>Examples:</p>
<ul>
<li>Tossing a coin.</li>
<li>Rolling a die.</li>
<li>Selecting a soil sample randomly.</li>
<li>Selecting one household from a survey population.</li>
</ul>

<h3>5.2.2. Outcome</h3>
<p>An outcome is a possible result of a random experiment. For example, when a coin is tossed, Head and Tail are the possible outcomes.</p>

<h3>5.2.3. Sample Space</h3>
<p>The sample space is the set of all possible outcomes of a random experiment. It is commonly represented by S.</p>
<p>Example: When a fair die is rolled:</p>
<p>S = {1, 2, 3, 4, 5, 6}.</p>

<h3>5.2.4. Event</h3>
<p>An event is any subset of the sample space. It may contain one or more outcomes.</p>
<p>Example: Getting an even number when rolling a die:</p>
<p>A = {2, 4, 6}.</p>

<h3>5.2.5. Simple and Compound Events</h3>
<ul>
<li><b>Simple event:</b> An event containing exactly one outcome.</li>
<li><b>Compound event:</b> An event containing more than one outcome.</li>
</ul>

<h3>5.2.6. Complementary Event</h3>
<p>The complement of event A consists of all outcomes in the sample space that are not in A. It is written as Aᶜ or A'.</p>
<p>P(Aᶜ) = 1 − P(A).</p>

<h2>5.3. Approaches to Probability</h2>

<h3>5.3.1. Classical Probability</h3>
<p>Classical probability is used when all possible outcomes are equally likely.</p>
<p><b>Formula:</b></p>
<p>P(A) = Number of favourable outcomes / Total number of equally likely outcomes.</p>

<h3>Worked Example 1: Rolling a Die</h3>
<p>A fair six-sided die is rolled. Find the probability of obtaining an even number.</p>
<p>Sample space = {1, 2, 3, 4, 5, 6}.</p>
<p>Even outcomes = {2, 4, 6}.</p>
<p>Favourable outcomes = 3.</p>
<p>Total outcomes = 6.</p>
<p>P(even) = 3/6 = <b>1/2 = 0.5 = 50%.</b></p>

<h3>5.3.2. Empirical or Relative Frequency Probability</h3>
<p>Empirical probability is estimated using observed data from repeated experiments or historical records.</p>
<p><b>Formula:</b></p>
<p>P(A) ≈ Number of times A occurs / Total number of observations.</p>

<h3>Worked Example 2: Seed Germination</h3>
<p>Out of 200 seeds planted in an experiment, 160 germinated. Estimate the empirical probability of germination.</p>
<p>P(germination) = 160/200.</p>
<p><b>= 0.8 = 80%.</b></p>
<p>This is an estimate based on observed results, not a guarantee that every future group of seeds will have exactly the same germination rate.</p>

<h3>5.3.3. Subjective Probability</h3>
<p>Subjective probability is based on informed judgment, experience, available evidence and expert assessment rather than only equally likely outcomes or repeated frequencies.</p>
<p>Example: An environmental expert may estimate the probability of a severe drought using climate information and professional judgment.</p>

<h2>5.4. Basic Rules of Probability</h2>

<h3>5.4.1. Probability Bounds</h3>
<p>For any event A:</p>
<p>0 ≤ P(A) ≤ 1.</p>

<h3>5.4.2. Probability of the Sample Space</h3>
<p>P(S) = 1.</p>

<h3>5.4.3. Probability of an Impossible Event</h3>
<p>P(∅) = 0.</p>

<h3>5.4.4. Complement Rule</h3>
<p>P(Aᶜ) = 1 − P(A).</p>

<h3>Worked Example 3: Complement Rule</h3>
<p>The probability that a seed germinates is 0.75. Find the probability that it does not germinate.</p>
<p>P(not germinating) = 1 − 0.75.</p>
<p><b>= 0.25 = 25%.</b></p>

<h2>5.5. Counting Principles</h2>
<p>Counting principles help determine the number of possible outcomes without listing every possibility. They are especially useful in probability problems involving several stages of selection.</p>

<h3>5.5.1. Fundamental Counting Principle</h3>
<p>If one activity can be performed in m ways and another independent stage can be performed in n ways, the two stages can be performed in:</p>
<p><b>m × n ways.</b></p>

<h3>Worked Example 4: Selecting Field Equipment</h3>
<p>A field researcher can choose one of 3 soil sampling tools and one of 4 sample containers. How many different tool-container combinations are possible?</p>
<p>Number of combinations = 3 × 4.</p>
<p><b>= 12 combinations.</b></p>

<h3>5.5.2. Factorial Notation</h3>
<p>The factorial of a positive integer n is the product of all positive integers from n down to 1.</p>
<p>n! = n × (n − 1) × (n − 2) × ... × 2 × 1.</p>
<p>By definition:</p>
<p>0! = 1.</p>
<p>Examples:</p>
<ul>
<li>3! = 3 × 2 × 1 = 6.</li>
<li>4! = 4 × 3 × 2 × 1 = 24.</li>
<li>5! = 5 × 4 × 3 × 2 × 1 = 120.</li>
</ul>

<h2>5.6. Permutations</h2>
<p>A permutation is an arrangement of objects in which order matters.</p>
<p>For example, selecting a chairperson and secretary from a group involves different positions. Choosing A as chairperson and B as secretary is different from choosing B as chairperson and A as secretary.</p>

<h3>5.6.1. Permutations of n Different Objects</h3>
<p>The number of arrangements of n different objects is:</p>
<p>n!.</p>

<h3>Worked Example 5</h3>
<p>How many ways can 4 different research reports be arranged in a row?</p>
<p>Number of arrangements = 4!.</p>
<p>= 4 × 3 × 2 × 1.</p>
<p><b>= 24 ways.</b></p>

<h3>5.6.2. Permutations of r Objects Selected from n Objects</h3>
<p>When r objects are selected and arranged from n different objects, the formula is:</p>
<p><b>nPr = n! / (n − r)!</b></p>
<p>Where:</p>
<ul>
<li>n = total number of available objects.</li>
<li>r = number of objects selected and arranged.</li>
<li>Order matters.</li>
</ul>

<h3>Worked Example 6: Assigning Research Roles</h3>
<p>Five students are available. How many ways can a chairperson and secretary be selected?</p>
<p>n = 5 and r = 2.</p>
<p>5P2 = 5! / (5 − 2)!</p>
<p>= 5! / 3!</p>
<p>= (5 × 4 × 3 × 2 × 1)/(3 × 2 × 1).</p>
<p><b>= 5 × 4 = 20 ways.</b></p>

<h2>5.7. Combinations</h2>
<p>A combination is a selection of objects in which order does not matter.</p>
<p>For example, selecting three students for a research team does not create a different team when the same students are listed in a different order.</p>

<p><b>Formula:</b></p>
<p>nCr = n! / [r!(n − r)!].</p>

<h3>Worked Example 7: Selecting a Research Team</h3>
<p>How many different teams of 3 students can be selected from 5 students?</p>
<p>n = 5 and r = 3.</p>
<p>5C3 = 5! / [3!(5 − 3)!]</p>
<p>= 5! / (3! × 2!)</p>
<p>= 120 / (6 × 2).</p>
<p><b>= 10 teams.</b></p>

<h3>5.7.1. Difference Between Permutation and Combination</h3>
<table>
<tr><th>Permutation</th><th>Combination</th></tr>
<tr><td>Order matters.</td><td>Order does not matter.</td></tr>
<tr><td>Used for arrangements and positions.</td><td>Used for selections and groups.</td></tr>
<tr><td>nPr = n!/(n−r)!</td><td>nCr = n!/[r!(n−r)!]</td></tr>
<tr><td>Usually produces more arrangements.</td><td>Counts unique selections.</td></tr>
</table>

<h2>5.8. Addition Rule of Probability</h2>
<p>The addition rule is used to calculate the probability that event A occurs, event B occurs, or both occur.</p>

<h3>5.8.1. General Addition Rule</h3>
<p><b>P(A ∪ B) = P(A) + P(B) − P(A ∩ B).</b></p>
<p>Where:</p>
<ul>
<li>A ∪ B means A or B or both.</li>
<li>A ∩ B means both A and B occur.</li>
</ul>
<p>The intersection is subtracted because it would otherwise be counted twice.</p>

<h3>Worked Example 8: Forest and Soil Problems</h3>
<p>In a survey, the probability that a sampled site has severe soil erosion is 0.30. The probability that it has serious vegetation degradation is 0.40. The probability that it has both problems is 0.15. Find the probability that it has at least one of the two problems.</p>
<p>P(A ∪ B) = P(A) + P(B) − P(A ∩ B).</p>
<p>= 0.30 + 0.40 − 0.15.</p>
<p><b>= 0.55 = 55%.</b></p>

<h3>5.8.2. Addition Rule for Mutually Exclusive Events</h3>
<p>Two events are mutually exclusive if they cannot occur at the same time.</p>
<p>For mutually exclusive events:</p>
<p>P(A ∩ B) = 0.</p>
<p>Therefore:</p>
<p><b>P(A ∪ B) = P(A) + P(B).</b></p>

<h3>Worked Example 9: Rolling a Die</h3>
<p>A fair die is rolled. Find the probability of obtaining either 1 or 6.</p>
<p>A = {1}; B = {6}.</p>
<p>The events cannot occur together in a single roll.</p>
<p>P(A or B) = 1/6 + 1/6.</p>
<p><b>= 2/6 = 1/3.</b></p>

<h2>5.9. Multiplication Rule of Probability</h2>
<p>The multiplication rule calculates the probability that two or more events occur together.</p>

<h3>5.9.1. General Multiplication Rule</h3>
<p><b>P(A ∩ B) = P(A) × P(B|A).</b></p>
<p>Equivalently:</p>
<p>P(A ∩ B) = P(B) × P(A|B).</p>
<p>Where P(B|A) is the conditional probability of B occurring given that A has occurred.</p>

<h3>5.9.2. Multiplication Rule for Independent Events</h3>
<p>For independent events, the occurrence of one event does not change the probability of the other.</p>
<p>P(A ∩ B) = P(A) × P(B).</p>

<h3>Worked Example 10: Two Independent Seed Tests</h3>
<p>The probability that one randomly selected seed germinates is 0.8. Assuming two seed germination outcomes are independent, find the probability that both seeds germinate.</p>
<p>P(A and B) = P(A) × P(B).</p>
<p>= 0.8 × 0.8.</p>
<p><b>= 0.64 = 64%.</b></p>

<h2>5.10. Conditional Probability</h2>
<p>Conditional probability is the probability that an event occurs given that another event has already occurred.</p>

<p><b>Formula:</b></p>
<p>P(A|B) = P(A ∩ B) / P(B), provided P(B) &gt; 0.</p>

<p>Where:</p>
<ul>
<li>P(A|B) = probability of A given B.</li>
<li>P(A ∩ B) = probability that both A and B occur.</li>
<li>P(B) = probability of the given event B.</li>
</ul>

<h3>Worked Example 11: Conditional Environmental Survey</h3>
<p>In a survey of 100 sites, 40 sites have severe erosion. Of those 40 sites, 30 also have low vegetation cover. Find the probability of low vegetation cover given severe erosion.</p>
<p>Let A = low vegetation cover.</p>
<p>Let B = severe erosion.</p>
<p>P(A|B) = 30/40.</p>
<p><b>= 0.75 = 75%.</b></p>

<h3>Worked Example 12: Conditional Probability from a Table</h3>
<p>A survey examines 100 farms:</p>
<table>
<tr><th></th><th>Uses irrigation</th><th>Does not use irrigation</th><th>Total</th></tr>
<tr><td>Uses improved seed</td><td>30</td><td>20</td><td>50</td></tr>
<tr><td>Does not use improved seed</td><td>10</td><td>40</td><td>50</td></tr>
<tr><th>Total</th><th>40</th><th>60</th><th>100</th></tr>
</table>
<p>Find the probability that a farm uses improved seed given that it uses irrigation.</p>
<p>P(improved seed | irrigation) = 30/40.</p>
<p><b>= 0.75 = 75%.</b></p>
<p>Notice that the denominator is the total number of irrigating farms, not all 100 farms.</p>

<h2>5.11. Independent Events</h2>
<p>Two events A and B are independent if the occurrence of one does not affect the probability of the other.</p>

<p><b>Mathematical condition:</b></p>
<p>P(A ∩ B) = P(A)P(B).</p>
<p>Equivalently, if P(B) is positive:</p>
<p>P(A|B) = P(A).</p>

<h3>Worked Example 13: Testing Independence</h3>
<p>Suppose P(A) = 0.4, P(B) = 0.5 and P(A ∩ B) = 0.2. Determine whether A and B are independent.</p>
<p>P(A)P(B) = 0.4 × 0.5 = 0.2.</p>
<p>Since P(A ∩ B) = P(A)P(B), the events are independent.</p>

<h2>5.12. Mutually Exclusive and Independent Events</h2>
<p>These concepts are different and should not be confused.</p>
<table>
<tr><th>Mutually exclusive events</th><th>Independent events</th></tr>
<tr><td>Cannot occur together.</td><td>One event does not change the probability of the other.</td></tr>
<tr><td>P(A ∩ B) = 0.</td><td>P(A ∩ B) = P(A)P(B).</td></tr>
<tr><td>Usually dependent if both events have positive probability.</td><td>May occur together.</td></tr>
</table>
<p><b>Important:</b> Two mutually exclusive events with positive probabilities cannot also be independent. If one occurs, the other is impossible.</p>

<h2>5.13. Probability Without Replacement and With Replacement</h2>
<p>In sampling with replacement, a selected item is returned before the next selection. The probabilities may remain unchanged, and successive selections are often independent under random sampling.</p>
<p>In sampling without replacement, a selected item is not returned. The total number of remaining items changes, so probabilities generally change and selections are dependent.</p>

<h3>Worked Example 14: Sampling Without Replacement</h3>
<p>A bag contains 5 healthy seedlings and 3 unhealthy seedlings. Two seedlings are selected randomly without replacement. Find the probability that both are healthy.</p>
<p><b>Step 1:</b> Probability the first is healthy = 5/8.</p>
<p><b>Step 2:</b> After selecting one healthy seedling, 4 healthy seedlings remain among 7 seedlings.</p>
<p>Probability the second is healthy given the first is healthy = 4/7.</p>
<p><b>Step 3:</b> Multiply:</p>
<p>P(both healthy) = (5/8) × (4/7).</p>
<p>= 20/56.</p>
<p><b>= 5/14 ≈ 0.3571 = 35.71%.</b></p>

<h2>5.14. Bayes' Theorem</h2>
<p>Bayes' theorem is used to update the probability of an event when new information becomes available.</p>
<p><b>Formula:</b></p>
<p>P(A|B) = [P(B|A)P(A)] / P(B), provided P(B) &gt; 0.</p>
<p>For two possible causes A and Aᶜ:</p>
<p>P(A|B) = [P(B|A)P(A)] / [P(B|A)P(A) + P(B|Aᶜ)P(Aᶜ)].</p>

<h3>Worked Example 15: Disease Screening in Plants</h3>
<p>Suppose 10% of plants in a nursery have a particular disease. A screening test correctly gives a positive result for 90% of diseased plants. It also gives a positive result for 20% of healthy plants. If a plant tests positive, find the probability that it is actually diseased.</p>
<p>Let D = plant is diseased.</p>
<p>Let + = positive test.</p>
<p>P(D) = 0.10.</p>
<p>P(Dᶜ) = 0.90.</p>
<p>P(+|D) = 0.90.</p>
<p>P(+|Dᶜ) = 0.20.</p>

<p><b>Step 1: Calculate total probability of a positive result.</b></p>
<p>P(+) = P(+|D)P(D) + P(+|Dᶜ)P(Dᶜ)</p>
<p>= (0.90 × 0.10) + (0.20 × 0.90)</p>
<p>= 0.09 + 0.18 = 0.27.</p>

<p><b>Step 2: Apply Bayes' theorem.</b></p>
<p>P(D|+) = (0.90 × 0.10)/0.27</p>
<p>= 0.09/0.27.</p>
<p><b>≈ 0.3333 = 33.33%.</b></p>
<p><b>Interpretation:</b> Despite the positive result, the probability that the plant is actually diseased is approximately 33.33% under the stated assumptions.</p>

<h2>5.15. Tree Diagrams</h2>
<p>A probability tree diagram is a graphical method for representing sequences of events. Each branch shows a possible outcome and its probability.</p>
<p>To solve a tree-diagram problem:</p>
<ol>
<li>Draw a branch for each possible first outcome.</li>
<li>Write the probability on each branch.</li>
<li>Draw the possible second outcomes from each first branch.</li>
<li>Multiply probabilities along a path to find the joint probability.</li>
<li>Add probabilities of different paths when they represent the required event.</li>
</ol>

<h3>Worked Example 16: Two Seedlings</h3>
<p>A seedling has a 0.8 probability of survival. Assume two seedlings have independent survival outcomes.</p>
<p>Probability both survive = 0.8 × 0.8 = 0.64.</p>
<p>Probability both fail = 0.2 × 0.2 = 0.04.</p>
<p>Probability exactly one survives:</p>
<p>= (0.8 × 0.2) + (0.2 × 0.8)</p>
<p>= 0.16 + 0.16 = <b>0.32.</b></p>
<p>Check: 0.64 + 0.04 + 0.32 = 1.</p>

<h2>5.16. Common Probability Mistakes</h2>
<ul>
<li>Confusing an outcome with an event.</li>
<li>Using the classical formula when outcomes are not equally likely.</li>
<li>Forgetting to subtract the intersection in the general addition rule.</li>
<li>Using the multiplication rule for independent events when events are actually dependent.</li>
<li>Confusing permutations with combinations.</li>
<li>Using all observations as the denominator in conditional probability instead of the given condition.</li>
<li>Assuming that mutually exclusive events are independent.</li>
<li>Ignoring the change in probabilities when sampling without replacement.</li>
<li>Reporting a probability outside the interval from 0 to 1.</li>
</ul>

<h2>5.17. Formula Summary</h2>
<table>
<tr><th>Concept</th><th>Formula</th></tr>
<tr><td>Classical probability</td><td>P(A) = favourable outcomes / total equally likely outcomes</td></tr>
<tr><td>Complement</td><td>P(Aᶜ) = 1 − P(A)</td></tr>
<tr><td>General addition rule</td><td>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</td></tr>
<tr><td>Mutually exclusive addition</td><td>P(A ∪ B) = P(A) + P(B)</td></tr>
<tr><td>General multiplication rule</td><td>P(A ∩ B) = P(A)P(B|A)</td></tr>
<tr><td>Independent multiplication</td><td>P(A ∩ B) = P(A)P(B)</td></tr>
<tr><td>Conditional probability</td><td>P(A|B) = P(A ∩ B)/P(B)</td></tr>
<tr><td>Permutation</td><td>nPr = n!/(n − r)!</td></tr>
<tr><td>Combination</td><td>nCr = n!/[r!(n − r)!]</td></tr>
<tr><td>Bayes' theorem</td><td>P(A|B) = P(B|A)P(A)/P(B)</td></tr>
</table>

<h2>5.18. Chapter Summary</h2>
<ul>
<li>Probability measures uncertainty and ranges from 0 to 1.</li>
<li>A sample space contains all possible outcomes.</li>
<li>An event is a subset of the sample space.</li>
<li>Classical, empirical and subjective approaches provide different ways of estimating probability.</li>
<li>The fundamental counting principle multiplies the number of choices at successive stages.</li>
<li>Permutations count arrangements where order matters.</li>
<li>Combinations count selections where order does not matter.</li>
<li>The addition rule calculates the probability of A or B.</li>
<li>The multiplication rule calculates the probability of A and B.</li>
<li>Conditional probability considers information about an event that has already occurred.</li>
<li>Independent events do not change each other's probabilities.</li>
<li>Bayes' theorem updates probabilities using new information.</li>
</ul>

<h2>5.19. Review Questions</h2>
<ol>
<li>Define probability and explain its importance in environmental research.</li>
<li>Distinguish between random experiment, outcome, sample space and event.</li>
<li>Explain classical, empirical and subjective probability.</li>
<li>State the complement rule.</li>
<li>Explain the fundamental counting principle.</li>
<li>Distinguish between permutations and combinations.</li>
<li>State the general addition rule of probability.</li>
<li>When can the simplified addition rule be used?</li>
<li>Explain independent and mutually exclusive events.</li>
<li>Define conditional probability and give its formula.</li>
<li>Why do probabilities change when sampling without replacement?</li>
<li>State Bayes' theorem and explain its purpose.</li>
</ol>

<h2>5.20. Examination Calculation Practice</h2>

<h3>Question 1: Classical Probability</h3>
<p>A fair die is rolled. Find the probability of obtaining a number greater than 4.</p>
<p><b>Solution:</b> Favourable outcomes = {5, 6}.</p>
<p>P(A) = 2/6 = <b>1/3.</b></p>

<h3>Question 2: Complement Rule</h3>
<p>If P(A) = 0.65, find P(Aᶜ).</p>
<p><b>Solution:</b> 1 − 0.65 = <b>0.35.</b></p>

<h3>Question 3: Permutation</h3>
<p>How many ways can 3 positions be filled from 6 candidates if each position is different?</p>
<p><b>Solution:</b></p>
<p>6P3 = 6!/(6 − 3)! = 6 × 5 × 4 = <b>120.</b></p>

<h3>Question 4: Combination</h3>
<p>How many groups of 2 can be selected from 6 researchers?</p>
<p><b>Solution:</b></p>
<p>6C2 = 6!/[2!4!] = (6 × 5)/2 = <b>15.</b></p>

<h3>Question 5: Addition Rule</h3>
<p>P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Find P(A ∪ B).</p>
<p><b>Solution:</b></p>
<p>0.5 + 0.4 − 0.2 = <b>0.7.</b></p>

<h3>Question 6: Conditional Probability</h3>
<p>P(A ∩ B) = 0.24 and P(B) = 0.60. Find P(A|B).</p>
<p><b>Solution:</b></p>
<p>P(A|B) = 0.24/0.60 = <b>0.4.</b></p>

<h3>Question 7: Independence</h3>
<p>P(A) = 0.3 and P(B) = 0.6. If A and B are independent, find P(A ∩ B).</p>
<p><b>Solution:</b></p>
<p>0.3 × 0.6 = <b>0.18.</b></p>

<h3>Question 8: Sampling Without Replacement</h3>
<p>A box contains 4 good and 2 damaged samples. Two samples are selected without replacement. Find the probability that both are good.</p>
<p><b>Solution:</b></p>
<p>(4/6) × (3/5) = 12/30 = <b>0.4.</b></p>

<h2>5.21. Examination Tips</h2>
<ul>
<li>Write the sample space before calculating simple probabilities.</li>
<li>Check whether outcomes are equally likely before using classical probability.</li>
<li>Use "or" to recognize addition-rule problems and "and" to recognize joint-probability problems, then check event dependence.</li>
<li>Use permutations when positions or order matter.</li>
<li>Use combinations when selecting a group without assigning positions.</li>
<li>For conditional probability, use the condition as the denominator.</li>
<li>For sampling without replacement, update the number of remaining items after each selection.</li>
<li>Check that probabilities are between 0 and 1.</li>
<li>Show all calculation steps and express the final answer as a fraction, decimal or percentage.</li>
</ul>
`
});
