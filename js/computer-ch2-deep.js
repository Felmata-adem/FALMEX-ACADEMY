/* =========================================================
   FALMEX ACADEMY
   Course: Computer Science and Its Applications
   Course Code: Comp 271
   Chapter 2: Computer System
   ========================================================= */

const computerChapter2 = {
  title: "Chapter 2: Computer System",
  sections: [

    {
      title: "2.1 Introduction to Computer Systems",
      content: `
A computer system is a collection of interconnected
components that work together to accept data, process it,
produce information and store the results.

A computer system consists mainly of hardware and software.
Both are essential for the operation of a computer.

Hardware refers to the physical components that can be
seen and touched.

Software refers to programs and instructions that tell
the hardware what tasks to perform.

A computer system performs its work through the coordinated
operation of its components.

Example:
When a student types examination marks into a computer,
the keyboard sends the data, the CPU processes it, the
monitor displays the result and storage saves the file.
`
    },

    {
      title: "2.2 Data and Information",
      content: `
Data are raw facts and figures that have not yet been
processed into meaningful information.

Examples of data:
- 25
- 30
- 35
- 40

Information is processed and organized data that has
meaning and can support decision-making.

Example:
Rainfall measurements for four months are:
25 mm, 30 mm, 35 mm and 40 mm.

Total rainfall = 25 + 30 + 35 + 40
               = 130 mm

Average rainfall = 130 / 4
                 = 32.5 mm

The average rainfall of 32.5 mm is information obtained
by processing the original measurements.

Characteristics of useful information:

1. Accuracy: It should be correct.
2. Relevance: It should relate to the purpose.
3. Completeness: It should contain necessary details.
4. Timeliness: It should be available when needed.
5. Clarity: It should be understandable.
6. Reliability: It should come from trustworthy sources.
`
    },

    {
      title: "2.3 Computer Hardware",
      content: `
Hardware refers to the physical parts of a computer
system. These components can be physically touched.

Major categories of computer hardware:

1. Input devices.
2. Processing devices.
3. Primary memory.
4. Secondary storage devices.
5. Output devices.

Hardware components work together to process data
and produce useful information.
`
    },

    {
      title: "2.4 Input Devices",
      content: `
Input devices are hardware components used to enter
data and instructions into a computer.

1. Keyboard

A keyboard is an input device used to enter letters,
numbers, symbols and commands.

Common keyboard groups:
- Alphabetic keys.
- Numeric keys.
- Function keys.
- Control keys.
- Navigation keys.

2. Mouse

A mouse is a pointing device used to move the pointer,
select objects, open files and interact with graphical
user interfaces.

Common mouse actions:
- Clicking.
- Double-clicking.
- Right-clicking.
- Dragging and dropping.
- Scrolling.

3. Scanner

A scanner converts printed documents, photographs and
other physical images into digital form.

4. Joystick

A joystick is a pointing and control device commonly
used in computer games, simulations and specialized
control systems.

5. Microphone

A microphone converts sound into electronic signals
that can be processed by a computer.

6. Touchpad

A touchpad is a sensitive surface used to control the
pointer, commonly found on laptop computers.

7. Touchscreen

A touchscreen allows users to interact with a computer
by touching displayed objects or controls.

8. Light Pen

A light pen is a light-sensitive pointing device used
to select or draw on compatible display screens.

9. Trackball

A trackball is a pointing device in which the user
rotates a ball to move the pointer.
`
    },

    {
      title: "2.5 Central Processing Unit (CPU)",
      content: `
The Central Processing Unit (CPU) is the main processing
component of a computer. It executes instructions,
performs calculations and coordinates computer operations.

The CPU is often called the brain of the computer because
it controls and processes many computer activities.

The CPU is not the same as the computer case or system
unit. The system unit is the enclosure that contains
important internal components.

Major CPU components:

1. Arithmetic Logic Unit (ALU)

The ALU performs arithmetic and logical operations.

Arithmetic operations:
- Addition.
- Subtraction.
- Multiplication.
- Division.

Logical operations:
- Greater than.
- Less than.
- Equal to.
- AND.
- OR.
- NOT.

Example:
If the CPU calculates 20 + 15, the ALU performs
the arithmetic operation.

2. Control Unit (CU)

The Control Unit directs and coordinates computer
operations. It controls the movement of data and
instructions between different components.

The instruction cycle includes:

Fetch:
The CPU obtains an instruction from memory.

Decode:
The CPU interprets the instruction.

Execute:
The CPU performs the required operation.

3. Registers

Registers are very small, very fast storage locations
inside the CPU.

They temporarily hold data, instructions and intermediate
results during processing.

Examples include:
- Program Counter (PC).
- Instruction Register (IR).
- Accumulator.
- Memory Address Register (MAR).
- Memory Data Register (MDR).

The CPU uses registers to access important information
quickly during instruction execution.
`
    },

    {
      title: "2.6 Computer Memory",
      content: `
Computer memory stores data, instructions and information
needed by the computer.

Computer memory is commonly divided into:

1. Primary memory.
2. Secondary storage.

Primary memory is directly accessible by the CPU or
used closely during processing.

Secondary storage keeps data for long-term use.

A. Primary Memory

1. Random Access Memory (RAM)

RAM is the main working memory used by a computer to
temporarily hold programs and data currently in use.

Characteristics:
- It is generally volatile.
- Data is lost when power is removed.
- It supports fast access to active data.
- Its capacity affects how many programs can operate
  comfortably at the same time.

Example:
When a user opens a document, the operating system
loads the required data into RAM.

2. Read Only Memory (ROM)

ROM is non-volatile memory used to store important
instructions or firmware.

Characteristics:
- It retains stored information without power.
- It is used for essential startup and control functions.
- Its contents are not normally changed during ordinary
  computer operation.

Types of ROM:

PROM:
Programmable Read Only Memory. It can be programmed
once after manufacture.

EPROM:
Erasable Programmable Read Only Memory. Its contents
can be erased using ultraviolet light and programmed
again.

EEPROM:
Electrically Erasable Programmable Read Only Memory.
Its contents can be erased and rewritten electrically.

3. Cache Memory

Cache is a small, high-speed memory that stores frequently
needed data and instructions close to the CPU.

It helps reduce the time required to access information
from slower main memory.

B. Secondary Storage

Secondary storage is used to keep data and programs
for long-term use.

Examples:

1. Hard Disk Drive (HDD)

An HDD stores data magnetically on rotating disks.

Advantages:
- Large storage capacity.
- Often lower cost per unit of storage.
- Suitable for storing large files.

Limitations:
- Contains moving mechanical parts.
- Can be slower than SSDs.
- May be damaged by physical shock.

2. Solid State Drive (SSD)

An SSD stores data using flash memory and has no
moving mechanical parts.

Advantages:
- Fast data access.
- Quiet operation.
- Better resistance to physical shock.
- Lower power consumption in many cases.

Limitations:
- Often costs more per unit of storage than HDDs.
- Flash memory has finite write endurance.

3. Optical Discs

Optical discs use laser technology to read or write data.

Examples:

CD-ROM:
Compact Disc Read Only Memory. It is designed mainly
for reading stored data.

CD-R:
Compact Disc Recordable. Data can be recorded once.

CD-RW:
Compact Disc Rewritable. Data can be erased and recorded
again.

DVD:
Digital Versatile Disc. It generally stores more data
than a standard CD.

4. Flash Memory

Flash memory is non-volatile electronic storage.

Examples:
- USB flash drives.
- Memory cards.
- Solid-state storage devices.

It is commonly used to transfer and store digital files.
`
    },

    {
      title: "2.7 Storage Measurement Units",
      content: `
Computers represent and store information using binary
digits called bits.

Bit:
A bit is the smallest basic unit of digital information.
It can have a value of 0 or 1.

Byte:
A byte consists of 8 bits.

Storage units commonly used in computing:

1 Byte = 8 bits
1 Kilobyte (KB) = 1024 bytes in the binary convention
1 Megabyte (MB) = 1024 KB
1 Gigabyte (GB) = 1024 MB
1 Terabyte (TB) = 1024 GB

Binary unit terminology:

1 KiB = 1024 bytes
1 MiB = 1024 KiB
1 GiB = 1024 MiB
1 TiB = 1024 GiB

Note:
The SI decimal system uses 1000 for kilo, mega and giga
multipliers. The binary convention uses 1024. The
symbols KiB, MiB, GiB and TiB clearly identify binary
units.

Worked Example 1: Convert 5 GB into MB.

Given:
1 GB = 1024 MB

Therefore:
5 GB = 5 x 1024 MB
     = 5120 MB

Answer: 5120 MB.

Worked Example 2: Convert 23 GB into MB.

23 GB = 23 x 1024 MB
      = 23552 MB

Answer: 23552 MB.

Worked Example 3: Convert 2 TB into GB.

2 TB = 2 x 1024 GB
     = 2048 GB

Answer: 2048 GB.

Worked Example 4: Convert 4096 bytes into KB.

1 KB = 1024 bytes

4096 / 1024 = 4 KB

Answer: 4 KB.

Worked Example 5: Convert 3 MB into bytes.

1 MB = 1024 x 1024 bytes

3 MB = 3 x 1024 x 1024
     = 3145728 bytes

Answer: 3145728 bytes.
`
    },

    {
      title: "2.8 Output Devices",
      content: `
Output devices present processed information to users.

Common output devices include monitors, printers,
speakers, plotters and other specialized equipment.

1. Monitor

A monitor displays text, images, videos and other
visual information.

Types of display technologies:

CRT:
Cathode Ray Tube monitors use electron beams to create
images on a phosphor-coated screen. They are bulky and
consume more power than modern flat-panel displays.

LCD:
Liquid Crystal Display technology uses liquid crystals
to control light and create images.

LED:
LED displays commonly refer to LCD screens that use
light-emitting diodes for backlighting.

OLED:
Organic Light Emitting Diode displays use self-emitting
pixels and can produce deep blacks.

2. Printers

A printer produces a physical copy of digital information
on paper or another printable material.

Impact printers:

Daisy Wheel Printer:
Uses a wheel containing characters to strike an inked
ribbon against paper.

Dot Matrix Printer:
Creates characters and images using small pins that
strike an inked ribbon.

Non-impact printers:

Inkjet Printer:
Sprays tiny drops of ink onto paper.

Laser Printer:
Uses laser technology and toner to produce printed
documents.

Thermal Printer:
Uses heat to produce images on special paper or
thermal transfer material.

LCD/LED Printer:
Uses light-based imaging technologies in certain
printer designs.

Line Printer:
Prints an entire line of text at a time and is commonly
associated with high-volume printing systems.

3. Plotter

A plotter produces detailed graphics, technical drawings
and maps.

Applications include:
- Geographic maps.
- Engineering plans.
- Land-use maps.
- Environmental maps.

4. Speakers

Speakers convert electronic audio signals into sound.

5. Robot and Specialized Output Systems

Robotic systems can produce physical actions based on
computer instructions. They are used in automation,
industry and specialized research.
`
    },

    {
      title: "2.9 Computer Software",
      content: `
Software is a collection of programs and instructions
that tells computer hardware what to do.

Without software, hardware cannot perform useful
general-purpose computing tasks.

Software is commonly classified into:

1. System software.
2. Application software.

A. System Software

System software manages computer hardware and provides
a platform for application programs.

Main types:

1. Operating System (OS)

An operating system is system software that manages
computer resources and provides services to application
programs and users.

Examples:
- Microsoft Windows.
- Linux.
- macOS.
- Android.
- iOS.

Major functions of an operating system:

Input/Output Management:
Controls communication between the computer and
input/output devices.

Memory Management:
Allocates and manages main memory for running programs.

File Management:
Organizes files and directories, and manages file
access and storage.

Process and Job Management:
Controls program execution and allocates CPU time.

Device Management:
Coordinates hardware devices through appropriate drivers.

Networking:
Supports communication and resource sharing over
computer networks.

User Interface:
Provides ways for users to interact with the computer,
such as graphical or command-line interfaces.

2. Device Drivers

A device driver is software that allows the operating
system to communicate with a hardware device.

Examples:
- Printer driver.
- Graphics driver.
- Audio driver.
- Network adapter driver.

3. Language Translators

Programming languages allow humans to write instructions
for computers. Translators convert source code into
forms that can be executed by computer systems.

Machine Language:
The lowest-level language, represented using binary
instructions.

Assembly Language:
A low-level language that uses symbolic instructions
such as ADD and MOV.

High-Level Language:
A language designed to be easier for humans to read
and write.

Examples:
- Python.
- Java.
- C.
- C++.
- JavaScript.

Important terms:

Opcode:
The part of an instruction that specifies the operation
to be performed.

Operand:
The value, data or location on which the operation
is performed.

Types of language translators:

Assembler:
Converts assembly language into machine code.

Compiler:
Translates source code into a target program or
intermediate representation, usually before execution.

Interpreter:
Executes source code through interpretation, often
one statement or instruction at a time.

4. Utility Software

Utility software helps maintain, protect and manage
computer systems.

Examples:
- Antivirus software.
- Backup tools.
- Data recovery tools.
- File compression tools.
- Disk management utilities.

B. Application Software

Application software helps users perform specific tasks.

Types and examples:

1. Productivity Software

Word processors:
Used to create and edit documents.

Spreadsheet applications:
Used for calculations, tables, data analysis and charts.

Presentation applications:
Used to prepare and deliver presentations.

2. Database Software

Database Management Systems (DBMS) are used to organize,
store, retrieve and manage structured data.

3. Educational and Reference Software

Used for learning, training, research and accessing
reference materials.

4. Home and Personal Software

Used for personal activities such as budgeting,
communication and organization.

5. Entertainment Software

Used for games, media playback and other entertainment
activities.
`
    },

    {
      title: "2.10 Relationship Between Hardware and Software",
      content: `
Hardware and software are interdependent components
of a computer system.

Hardware provides the physical resources needed for
computation.

Software provides the instructions that control and
use those resources.

Example:
When a user prints a document:

1. The word-processing application prepares the document.
2. The operating system manages the printing request.
3. The printer driver communicates with the printer.
4. The printer hardware produces the physical document.

This example demonstrates that hardware and software
must work together.

Comparison:

Hardware:
- Physical components.
- Can be touched.
- Examples: keyboard, CPU, monitor and printer.

Software:
- Programs and instructions.
- Cannot be physically touched.
- Examples: operating systems, browsers and spreadsheets.
`
    },

    {
      title: "2.11 Chapter Summary",
      content: `
A computer system consists of hardware and software
working together to process data.

Data are raw facts and figures, while information is
processed data with meaning.

Hardware includes input devices, CPU, memory, storage
and output devices.

The CPU contains the Arithmetic Logic Unit, Control
Unit and registers.

Primary memory includes RAM, ROM and cache. Secondary
storage includes HDDs, SSDs, optical discs and flash
memory.

Digital storage is measured using bits, bytes, KB, MB,
GB and TB. Binary units use powers of 1024.

Software is divided into system software and application
software. Operating systems, drivers, language translators
and utilities are examples of system software.

Hardware and software depend on one another to make
a computer system function.
`
    },

    {
      title: "2.12 Review Questions",
      content: `
Short-answer questions:

1. Define a computer system.
2. Differentiate between data and information.
3. Define computer hardware and give five examples.
4. Explain the functions of input devices.
5. Describe the three major components of the CPU.
6. Differentiate between RAM and ROM.
7. Explain PROM, EPROM and EEPROM.
8. Compare HDD and SSD.
9. What is cache memory?
10. Explain the functions of an operating system.
11. Differentiate between system software and application
    software.
12. Compare compiler, interpreter and assembler.
13. Explain the difference between impact and non-impact
    printers.
14. Convert 5 GB into MB using the binary convention.
15. Convert 2 TB into GB using the binary convention.

Multiple-choice questions:

1. Which component performs arithmetic and logical
operations?

A. Control Unit
B. ALU
C. Monitor
D. Printer

Correct answer: B

2. Which memory is volatile?

A. ROM
B. SSD
C. RAM
D. DVD

Correct answer: C

3. Which device is used to enter sound into a computer?

A. Speaker
B. Microphone
C. Monitor
D. Plotter

Correct answer: B

4. Which software manages computer hardware resources?

A. Operating System
B. Presentation Software
C. Spreadsheet
D. Word Processor

Correct answer: A

5. One byte contains:

A. 2 bits
B. 4 bits
C. 8 bits
D. 16 bits

Correct answer: C

6. Which storage device uses magnetic disks?

A. HDD
B. RAM
C. ROM
D. Cache

Correct answer: A

7. Which device is particularly useful for producing
large maps and technical drawings?

A. Microphone
B. Plotter
C. Keyboard
D. Speaker

Correct answer: B

8. Which translator converts assembly language into
machine code?

A. Compiler
B. Interpreter
C. Assembler
D. Operating System

Correct answer: C

9. What is the result of converting 5 GB into MB
using 1024 MB per GB?

A. 500 MB
B. 1024 MB
C. 5120 MB
D. 512 MB

Correct answer: C

10. Which of the following is application software?

A. Device driver
B. Operating system
C. Spreadsheet application
D. BIOS firmware

Correct answer: C
`
    }

  ]
};

/* Register Chapter 2 if the course structure exists. */

if (typeof notesData !== "undefined" && notesData.computer) {
  notesData.computer.chapters = notesData.computer.chapters || {};
  notesData.computer.chapters.chapter2 = computerChapter2;
}
