/* =========================================================
   FALMEX ACADEMY
   Course: Computer Science and Its Applications
   Course Code: Comp 271
   Chapter 3: Data Representation and Number Systems
   ========================================================= */

const computerChapter3 = {
  title: "Chapter 3: Data Representation and Number Systems",
  sections: [

    {
      title: "3.1 Introduction to Data Representation",
      content: `
Data representation refers to the methods used by
computers to represent, process, store and communicate
different types of information.

Computers use electronic circuits that operate using
two basic states, commonly represented as 0 and 1.

These two states form the binary system.

A computer represents text, numbers, images, audio and
video using binary patterns.

Examples:
- Numbers are represented using binary digits.
- Text is represented using character encoding systems.
- Images are represented using pixels and color values.
- Audio is represented using digital samples.
- Video is represented using sequences of digital frames.

Understanding data representation is important because
all digital information must eventually be encoded
into forms that computer systems can process.
`
    },

    {
      title: "3.2 Number Systems",
      content: `
A number system is a method of representing numbers
using a collection of symbols and rules.

The base or radix of a number system indicates the
number of unique digits used in that system.

Four common number systems in computing are:

1. Decimal Number System (Base 10)

The decimal system uses ten digits:

0, 1, 2, 3, 4, 5, 6, 7, 8, 9

It is the number system commonly used in everyday life.

Example:
(582)10

2. Binary Number System (Base 2)

The binary system uses only two digits:

0 and 1

It is the fundamental number system used by digital
computer systems.

Example:
(101101)2

3. Octal Number System (Base 8)

The octal system uses eight digits:

0, 1, 2, 3, 4, 5, 6, 7

Example:
(725)8

4. Hexadecimal Number System (Base 16)

The hexadecimal system uses sixteen symbols:

0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F

The letters represent these decimal values:

A = 10
B = 11
C = 12
D = 13
E = 14
F = 15

Example:
(2AF)16

Important:
A number system cannot contain a digit equal to or
greater than its base.

Examples:
(102)2 is invalid because binary does not contain digit 2.
(89)8 is invalid because octal does not contain digit 8 or 9.
(1G)16 is invalid because G is not a hexadecimal digit.
`
    },

    {
      title: "3.3 Positional Number System",
      content: `
A positional number system assigns a value to each digit
according to its position.

The value of a digit depends on:
1. The digit itself.
2. Its position.
3. The base of the number system.

General positional expansion:

(N)b = dn x b^n + ... + d2 x b^2
       + d1 x b^1 + d0 x b^0

For digits after the decimal point, negative powers
of the base are used.

Worked Example 1: Expand (852.37)10.

= 8 x 10^2 + 5 x 10^1 + 2 x 10^0
  + 3 x 10^-1 + 7 x 10^-2

= 800 + 50 + 2 + 0.3 + 0.07

= 852.37

Worked Example 2: Expand (3462)8 into decimal.

= 3 x 8^3 + 4 x 8^2 + 6 x 8^1 + 2 x 8^0

= 3 x 512 + 4 x 64 + 6 x 8 + 2 x 1

= 1536 + 256 + 48 + 2

= 1842

Therefore:
(3462)8 = (1842)10

Important rule:
The rightmost digit has position zero.
Each position to the left increases the exponent by one.
`
    },

    {
      title: "3.4 Equivalent Values of Binary, Octal and Hexadecimal",
      content: `
The following table shows equivalent values in four
common number systems.

Decimal | Binary | Octal | Hexadecimal
0       | 0000   | 0     | 0
1       | 0001   | 1     | 1
2       | 0010   | 2     | 2
3       | 0011   | 3     | 3
4       | 0100   | 4     | 4
5       | 0101   | 5     | 5
6       | 0110   | 6     | 6
7       | 0111   | 7     | 7
8       | 1000   | 10    | 8
9       | 1001   | 11    | 9
10      | 1010   | 12    | A
11      | 1011   | 13    | B
12      | 1100   | 14    | C
13      | 1101   | 15    | D
14      | 1110   | 16    | E
15      | 1111   | 17    | F

The table is useful when converting between binary,
octal and hexadecimal numbers.
`
    },

    {
      title: "3.5 Conversion from Any Base to Decimal",
      content: `
To convert a number from another base into decimal,
multiply every digit by its corresponding positional
power and add the results.

Method:
1. Identify the base.
2. Start counting positions from zero on the right.
3. Multiply each digit by the base raised to its position.
4. Add all the values.

Worked Example 1: Convert (101011)2 to decimal.

= 1 x 2^5 + 0 x 2^4 + 1 x 2^3
  + 0 x 2^2 + 1 x 2^1 + 1 x 2^0

= 32 + 0 + 8 + 0 + 2 + 1

= 43

Answer:
(101011)2 = (43)10

Worked Example 2: Convert (101.1)2 to decimal.

= 1 x 2^2 + 0 x 2^1 + 1 x 2^0
  + 1 x 2^-1

= 4 + 0 + 1 + 0.5

= 5.5

Answer:
(101.1)2 = (5.5)10

Worked Example 3: Convert (724)8 to decimal.

= 7 x 8^2 + 2 x 8^1 + 4 x 8^0

= 7 x 64 + 2 x 8 + 4

= 448 + 16 + 4

= 468

Answer:
(724)8 = (468)10

Worked Example 4: Convert (ABC)16 to decimal.

A = 10, B = 11, C = 12

= 10 x 16^2 + 11 x 16^1 + 12 x 16^0

= 10 x 256 + 11 x 16 + 12

= 2560 + 176 + 12

= 2748

Answer:
(ABC)16 = (2748)10
`
    },

    {
      title: "3.6 Conversion from Decimal Integer to Another Base",
      content: `
To convert a decimal whole number into another base,
use repeated division by the target base.

Steps:
1. Divide the decimal number by the target base.
2. Record the remainder.
3. Divide the quotient again by the target base.
4. Continue until the quotient becomes zero.
5. Read the remainders from bottom to top.

A. Decimal to Binary

Worked Example 1: Convert (125)10 to binary.

125 / 2 = 62 remainder 1
62 / 2  = 31 remainder 0
31 / 2  = 15 remainder 1
15 / 2  = 7  remainder 1
7 / 2   = 3  remainder 1
3 / 2   = 1  remainder 1
1 / 2   = 0  remainder 1

Read remainders from bottom to top:

1111101

Answer:
(125)10 = (1111101)2

B. Decimal to Octal

Worked Example 2: Convert (1234)10 to octal.

1234 / 8 = 154 remainder 2
154 / 8  = 19  remainder 2
19 / 8   = 2   remainder 3
2 / 8    = 0   remainder 2

Read from bottom to top:

2322

Answer:
(1234)10 = (2322)8

C. Decimal to Hexadecimal

Worked Example 3: Convert (1234)10 to hexadecimal.

1234 / 16 = 77 remainder 2
77 / 16   = 4  remainder 13
4 / 16    = 0  remainder 4

In hexadecimal:
13 = D

Read from bottom to top:

4D2

Answer:
(1234)10 = (4D2)16
`
    },

    {
      title: "3.7 Conversion of Decimal Fractions to Another Base",
      content: `
A decimal fraction can be converted into another base
using repeated multiplication.

Steps:
1. Multiply the fraction by the target base.
2. Record the integer part of the result.
3. Continue multiplying the new fractional part.
4. Stop when the fraction becomes zero or the required
   number of digits has been obtained.
5. Read the recorded integer parts from top to bottom.

Worked Example 1: Convert (0.625)10 to binary.

0.625 x 2 = 1.25
Integer part = 1
New fraction = 0.25

0.25 x 2 = 0.5
Integer part = 0
New fraction = 0.5

0.5 x 2 = 1.0
Integer part = 1
New fraction = 0

Read integer parts from top to bottom:

0.101

Answer:
(0.625)10 = (0.101)2

Worked Example 2: Convert (0.65)10 to binary.

0.65 x 2 = 1.30  -> 1
0.30 x 2 = 0.60  -> 0
0.60 x 2 = 1.20  -> 1
0.20 x 2 = 0.40  -> 0
0.40 x 2 = 0.80  -> 0
0.80 x 2 = 1.60  -> 1
0.60 x 2 = 1.20  -> 1
0.20 x 2 = 0.40  -> 0

The process continues and produces a repeating pattern.

Approximation:
(0.65)10 is approximately (0.10100110)2
when limited to eight binary fractional digits.

Important:
Some decimal fractions cannot be represented exactly
using a finite number of binary digits. In such cases,
the result is an approximation.
`
    },

    {
      title: "3.8 Binary to Octal Conversion",
      content: `
Binary-to-octal conversion is based on the fact that
8 = 2^3.

Therefore, every octal digit corresponds to exactly
three binary digits.

Steps:
1. Start grouping binary digits from the binary point.
2. Group three digits at a time.
3. Add leading or trailing zeros where necessary.
4. Convert each group into its octal equivalent.

Worked Example 1: Convert (1101011)2 to octal.

Group from right to left:

001 101 011

Convert each group:

001 = 1
101 = 5
011 = 3

Answer:
(1101011)2 = (153)8

Worked Example 2: Convert (101110.101)2 to octal.

Group the integer part:

101 110

Group the fractional part:

101

Convert:

101 = 5
110 = 6
101 = 5

Answer:
(101110.101)2 = (56.5)8
`
    },

    {
      title: "3.9 Binary to Hexadecimal Conversion",
      content: `
Binary-to-hexadecimal conversion is based on the fact
that 16 = 2^4.

Therefore, every hexadecimal digit corresponds to
four binary digits.

Steps:
1. Group binary digits in sets of four.
2. Group integer digits from right to left.
3. Group fractional digits from left to right.
4. Add zeros where necessary.
5. Convert each group to hexadecimal.

Worked Example 1: Convert (11010110)2 to hexadecimal.

Group into four digits:

1101 0110

Convert:

1101 = D
0110 = 6

Answer:
(11010110)2 = (D6)16

Worked Example 2: Convert (101101.101)2 to hexadecimal.

Group integer part:

0010 1101

Group fractional part:

1010

Convert:

0010 = 2
1101 = D
1010 = A

Answer:
(101101.101)2 = (2D.A)16
`
    },

    {
      title: "3.10 Octal to Hexadecimal and Hexadecimal to Octal",
      content: `
Octal and hexadecimal numbers can be converted through
binary because both systems have simple relationships
with binary.

A. Octal to Hexadecimal

Method:
1. Convert each octal digit into three binary digits.
2. Group the binary digits into sets of four.
3. Convert each group into hexadecimal.

Worked Example: Convert (725)8 to hexadecimal.

Convert each octal digit:

7 = 111
2 = 010
5 = 101

Binary number:

111010101

Group into four bits from right to left:

0001 1101 0101

Convert:

0001 = 1
1101 = D
0101 = 5

Answer:
(725)8 = (1D5)16

B. Hexadecimal to Octal

Method:
1. Convert each hexadecimal digit into four binary digits.
2. Group the binary digits into sets of three.
3. Convert each group into octal.

Worked Example: Convert (2D)16 to octal.

Convert:

2 = 0010
D = 1101

Binary:

00101101

Group into three bits from right to left:

000 101 101

Convert:

000 = 0
101 = 5
101 = 5

Remove unnecessary leading zero:

Answer:
(2D)16 = (55)8
`
    },

    {
      title: "3.11 Signed Number Representation",
      content: `
Signed numbers represent both positive and negative
values.

A positive number has a positive sign, while a negative
number has a negative sign.

For simple signed-magnitude representation:
1. Convert the magnitude into binary.
2. Reserve a sign bit.
3. Use 0 for positive and 1 for negative.

Example using 8-bit signed magnitude:

+13:
Magnitude = 0001101
Sign bit = 0

Representation:
00001101

-13:
Magnitude = 0001101
Sign bit = 1

Representation:
10001101

Important:
This is signed-magnitude representation. Modern computers
commonly use two's complement for signed integers.

Two's complement method for an 8-bit negative number:

Example: Represent -13.

Step 1: Convert +13 into 8-bit binary.

00001101

Step 2: Invert every bit.

11110010

Step 3: Add 1.

11110010
       +1
--------
11110011

Therefore:
-13 in 8-bit two's complement is 11110011.

Two's complement is widely used because arithmetic
operations can be performed efficiently.
`
    },

    {
      title: "3.12 Invalid Numbers and Base Checking",
      content: `
A number is valid only when all its digits are permitted
by the base.

Rule:
For a base b, valid digits range from 0 to b - 1.

Examples:

(230)2 is invalid.
Reason: Binary allows only 0 and 1.

(98)8 is invalid.
Reason: Octal allows only 0 through 7.

(456)10 is valid.
Reason: Decimal allows 0 through 9.

(1AF)16 is valid.
Reason: Hexadecimal allows 0 through 9 and A through F.

(19)2 is invalid.
Reason: Digits 9 and 1 are not both valid in binary.
`
    },

    {
      title: "3.13 Finding an Unknown Base or Digit",
      content: `
Some number-system problems require finding an unknown
digit or number-system base.

Worked Example 1:

Given:
(123y)16 = (11074)8

Find y.

Step 1: Convert the octal number to decimal.

(11074)8

= 1 x 8^4 + 1 x 8^3 + 0 x 8^2
  + 7 x 8^1 + 4 x 8^0

= 4096 + 512 + 0 + 56 + 4

= 4668

Step 2: Expand the hexadecimal number.

(123y)16

= 1 x 16^3 + 2 x 16^2
  + 3 x 16^1 + y x 16^0

= 4096 + 512 + 48 + y

= 4656 + y

Step 3: Equate both decimal values.

4656 + y = 4668

y = 4668 - 4656

y = 12

Hexadecimal digit 12 is C.

Answer:
y = C

Worked Example 2:

Given:
(1110)3 = (124)y

Find y.

Step 1: Convert (1110)3 to decimal.

= 1 x 3^3 + 1 x 3^2
  + 1 x 3^1 + 0 x 3^0

= 27 + 9 + 3 + 0

= 39

Step 2: Expand (124)y.

= 1 x y^2 + 2 x y^1 + 4 x y^0

= y^2 + 2y + 4

Step 3: Equate the expressions.

y^2 + 2y + 4 = 39

y^2 + 2y - 35 = 0

Factor:

(y + 7)(y - 5) = 0

Therefore:

y = -7 or y = 5

A number-system base must be a positive integer
greater than its largest digit.

The digit 4 appears in (124)y, so y must be at least 5.

Therefore, y = 5.

Answer:
(1110)3 = (124)5
`
    },

    {
      title: "3.14 Applications of Number Systems",
      content: `
Number systems are essential in computer technology.

1. Binary System

Used in digital circuits, computer memory and
machine-level data representation.

2. Octal System

Provides a shorter way to represent groups of binary
digits. It is also used in some computing contexts,
including Unix file permissions.

3. Decimal System

Used by humans for everyday counting, measurements,
calculations and communication.

4. Hexadecimal System

Used in:
- Memory addresses.
- Machine code representation.
- Color codes in web development.
- Debugging and computer programming.
- Network and hardware identification.

Example:
The web color code #FF0000 represents red in the
RGB color model.

Each pair of hexadecimal digits represents an
8-bit color component.
`
    },

    {
      title: "3.15 Chapter Summary",
      content: `
Data representation describes how computers encode
different forms of information.

The four common number systems are decimal (base 10),
binary (base 2), octal (base 8) and hexadecimal (base 16).

Positional notation determines the value of each digit
using powers of the number-system base.

To convert a number from another base to decimal,
use positional expansion.

To convert a decimal integer to another base, use
repeated division and read remainders in reverse order.

To convert a decimal fraction to another base, use
repeated multiplication and record integer parts.

Binary-to-octal conversion uses groups of three bits.
Binary-to-hexadecimal conversion uses groups of four bits.

Octal and hexadecimal can be converted through binary.

Signed numbers can be represented using signed magnitude
or two's complement.

A valid number must contain only digits allowed by
its base.
`
    },

    {
      title: "3.16 Review and Practice Questions",
      content: `
PART A: Short-answer questions

1. Define data representation.
2. What is a number system?
3. Explain the meaning of base or radix.
4. List the four common number systems.
5. Explain positional notation.
6. Differentiate between binary and hexadecimal.
7. Explain repeated division conversion.
8. Explain repeated multiplication conversion.
9. Why are binary digits grouped in threes for octal?
10. Why are binary digits grouped in fours for hexadecimal?
11. Differentiate between signed magnitude and two's
    complement.
12. Give three applications of hexadecimal numbers.

PART B: Conversion exercises

Convert the following numbers:

1. (101101)2 to decimal.
2. (1100110)2 to decimal.
3. (735)8 to decimal.
4. (2F4)16 to decimal.
5. (156)10 to binary.
6. (245)10 to octal.
7. (4095)10 to hexadecimal.
8. (1110101)2 to octal.
9. (10111100)2 to hexadecimal.
10. (0.75)10 to binary.

PART C: Validity questions

Determine whether each number is valid:

1. (1021)2
2. (764)8
3. (19A)16
4. (987)10
5. (128)8

PART D: Multiple-choice questions

1. Which number system uses only 0 and 1?

A. Decimal
B. Binary
C. Octal
D. Hexadecimal

Answer: B

2. What is the base of the hexadecimal system?

A. 2
B. 8
C. 10
D. 16

Answer: D

3. What is the decimal equivalent of (1010)2?

A. 8
B. 9
C. 10
D. 12

Answer: C

4. Which digit represents decimal 15 in hexadecimal?

A. A
B. C
C. E
D. F

Answer: D

5. How many binary digits represent one octal digit?

A. 2
B. 3
C. 4
D. 8

Answer: B

6. How many binary digits represent one hexadecimal digit?

A. 2
B. 3
C. 4
D. 16

Answer: C

7. Which method converts a decimal integer into binary?

A. Repeated addition
B. Repeated division
C. Repeated subtraction only
D. Positional expansion only

Answer: B

8. Which of the following is an invalid binary number?

A. (1010)2
B. (1111)2
C. (1201)2
D. (1001)2

Answer: C

9. What is the decimal value of (17)8?

A. 13
B. 14
C. 15
D. 17

Answer: C

10. What is the hexadecimal equivalent of decimal 10?

A. A
B. B
C. C
D. F

Answer: A

PART E: Answer key for conversion exercises

1. (101101)2 = (45)10
2. (1100110)2 = (102)10
3. (735)8 = (477)10
4. (2F4)16 = (756)10
5. (156)10 = (10011100)2
6. (245)10 = (365)8
7. (4095)10 = (FFF)16
8. (1110101)2 = (165)8
9. (10111100)2 = (BC)16
10. (0.75)10 = (0.11)2

Validity answers:

1. Invalid
2. Valid
3. Valid
4. Valid
5. Invalid
`
    }

  ]
};

/* Register Chapter 3 if the course structure exists. */

if (typeof notesData !== "undefined" && notesData.computer) {
  notesData.computer.chapters = notesData.computer.chapters || {};
  notesData.computer.chapters.chapter3 = computerChapter3;
}
