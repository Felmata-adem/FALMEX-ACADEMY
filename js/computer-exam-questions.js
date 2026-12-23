"use strict";

const computerQuestions = [
  // CHAPTER 1: Computer Fundamentals (6)
  {chapter:1, question:"Which of the following describes a computer?", options:["A device that only stores information","An electronic device that accepts and processes data","A device that only prints documents","A machine that works without instructions"], answer:1, explanation:"A computer accepts data, processes it according to instructions, and produces information."},
  {chapter:1, question:"Raw facts and figures are called:", options:["Information","Programs","Data","Output"], answer:2, explanation:"Data are raw facts and figures before processing."},
  {chapter:1, question:"Which characteristic allows a computer to perform repetitive tasks without becoming tired?", options:["Diligence","Emotion","Judgment","Creativity"], answer:0, explanation:"Diligence allows computers to repeat tasks consistently without fatigue."},
  {chapter:1, question:"GIGO stands for:", options:["General Input General Output","Garbage In, Garbage Out","Good Information Good Operation","Global Internet Global Output"], answer:1, explanation:"GIGO means incorrect input can produce incorrect output."},
  {chapter:1, question:"Which operation transforms raw data into useful information?", options:["Input","Processing","Storage","Printing"], answer:1, explanation:"Processing transforms raw data into meaningful information."},
  {chapter:1, question:"Which of the following is an application of computers in Natural Resources Management?", options:["GIS mapping","Manual guessing","Ignoring field data","Removing all records"], answer:0, explanation:"GIS supports mapping and analysis of natural-resource information."},

  // CHAPTER 2: Hardware and Software (10)
  {chapter:2, question:"Which component performs arithmetic and logical operations?", options:["Control Unit","ALU","Monitor","Printer"], answer:1, explanation:"The Arithmetic Logic Unit performs arithmetic calculations and logical comparisons."},
  {chapter:2, question:"Which memory is volatile?", options:["ROM","SSD","RAM","DVD"], answer:2, explanation:"RAM is volatile memory because its contents are lost when power is switched off."},
  {chapter:2, question:"Which device is used to enter sound?", options:["Speaker","Microphone","Monitor","Plotter"], answer:1, explanation:"A microphone captures sound and sends it into a computer as input."},
  {chapter:2, question:"Which software manages computer hardware resources?", options:["Operating System","Presentation Software","Spreadsheet","Word Processor"], answer:0, explanation:"An operating system manages hardware resources and provides services for applications."},
  {chapter:2, question:"One byte contains:", options:["2 bits","4 bits","8 bits","16 bits"], answer:2, explanation:"One byte is made up of eight bits."},
  {chapter:2, question:"Which storage device uses magnetic disks?", options:["HDD","RAM","ROM","Cache"], answer:0, explanation:"A hard disk drive stores data magnetically on rotating disks."},
  {chapter:2, question:"Which device is useful for producing large maps and technical drawings?", options:["Microphone","Plotter","Keyboard","Speaker"], answer:1, explanation:"A plotter produces large, precise drawings such as maps and engineering plans."},
  {chapter:2, question:"Which translator converts assembly language into machine code?", options:["Compiler","Interpreter","Assembler","Operating System"], answer:2, explanation:"An assembler translates assembly-language instructions into machine code."},
  {chapter:2, question:"Using 1024 MB per GB, 5 GB is equal to:", options:["500 MB","1024 MB","5120 MB","512 MB"], answer:2, explanation:"5 × 1024 MB = 5120 MB."},
  {chapter:2, question:"Which of the following is application software?", options:["Device driver","Operating system","Spreadsheet application","BIOS firmware"], answer:2, explanation:"A spreadsheet application is designed to help users perform specific tasks."},

  // CHAPTER 3: Data Representation and Number Systems (10)
  {chapter:3, question:"Which number system uses only 0 and 1?", options:["Decimal","Binary","Octal","Hexadecimal"], answer:1, explanation:"The binary number system uses only the digits 0 and 1."},
  {chapter:3, question:"What is the base of the hexadecimal number system?", options:["2","8","10","16"], answer:3, explanation:"Hexadecimal is a base-16 number system."},
  {chapter:3, question:"What is the decimal equivalent of (1010)₂?", options:["8","9","10","12"], answer:2, explanation:"(1010)₂ = 8 + 0 + 2 + 0 = 10 in decimal."},
  {chapter:3, question:"Which digit represents decimal 15 in hexadecimal?", options:["A","C","E","F"], answer:3, explanation:"The hexadecimal digit F represents decimal 15."},
  {chapter:3, question:"How many binary digits represent one octal digit?", options:["2","3","4","8"], answer:1, explanation:"Each octal digit corresponds to a group of three binary bits."},
  {chapter:3, question:"How many binary digits represent one hexadecimal digit?", options:["2","3","4","16"], answer:2, explanation:"Each hexadecimal digit corresponds to four binary bits."},
  {chapter:3, question:"Which method converts a decimal integer to binary?", options:["Repeated addition","Repeated division","Repeated subtraction only","Positional expansion only"], answer:1, explanation:"Repeated division by two produces the binary digits from the remainders."},
  {chapter:3, question:"Which of the following is an invalid binary number?", options:["(1010)₂","(1111)₂","(1201)₂","(1001)₂"], answer:2, explanation:"Binary numbers can contain only 0 and 1; the digit 2 is invalid."},
  {chapter:3, question:"What is the decimal value of (17)₈?", options:["13","14","15","17"], answer:2, explanation:"(17)₈ = 1 × 8 + 7 = 15 in decimal."},
  {chapter:3, question:"What is the hexadecimal equivalent of decimal 10?", options:["A","B","C","F"], answer:0, explanation:"The hexadecimal digit A represents decimal 10."},

  // CHAPTER 4: Computer Networks (10)
  {chapter:4, question:"Which network type normally covers a small building or computer laboratory?", options:["PAN","LAN","MAN","WAN"], answer:1, explanation:"A Local Area Network connects devices within a limited area such as a building."},
  {chapter:4, question:"Which topology connects all devices to a central device?", options:["Bus","Ring","Star","Mesh"], answer:2, explanation:"Star topology connects each device to a central hub or switch."},
  {chapter:4, question:"Which transmission medium carries information using light?", options:["Twisted pair","Coaxial cable","Fiber-optic cable","Copper telephone wire"], answer:2, explanation:"Fiber-optic cables transmit data as light signals."},
  {chapter:4, question:"Which protocol is mainly responsible for translating domain names into IP addresses?", options:["FTP","DNS","SMTP","POP3"], answer:1, explanation:"DNS resolves domain names into their corresponding IP addresses."},
  {chapter:4, question:"Which device forwards packets between IP networks?", options:["Hub","Router","Keyboard","Printer"], answer:1, explanation:"A router forwards packets between different IP networks."},
  {chapter:4, question:"Which protocol is used to send email?", options:["SMTP","HTTP","DNS","DHCP"], answer:0, explanation:"SMTP is the standard protocol used to send email."},
  {chapter:4, question:"Which network type covers a very large geographical area?", options:["PAN","LAN","WAN","Bluetooth PAN only"], answer:2, explanation:"A Wide Area Network connects networks across large geographical areas."},
  {chapter:4, question:"Which device connects wireless devices to a local network?", options:["Access Point","Plotter","Scanner","Printer"], answer:0, explanation:"A wireless access point allows wireless devices to connect to a local network."},
  {chapter:4, question:"HTTPS is designed to provide:", options:["Unprotected communication","Encrypted web communication","Printing services","File compression"], answer:1, explanation:"HTTPS protects web communication using encryption through TLS."},
  {chapter:4, question:"Which device filters network traffic according to security rules?", options:["Firewall","Monitor","Keyboard","Microphone"], answer:0, explanation:"A firewall filters network traffic according to defined security rules."},

  // CHAPTER 5: Computer Applications (12)
  {chapter:5, question:"Which application is mainly used to prepare text documents?", options:["Word processor","Router","GPS receiver","Firewall"], answer:0, explanation:"Word-processing applications are designed to create and edit text documents."},
  {chapter:5, question:"Which spreadsheet function calculates an average?", options:["SUM","MAX","AVERAGE","COUNT"], answer:2, explanation:"The AVERAGE function calculates the arithmetic mean of selected values."},
  {chapter:5, question:"Which software manages organized collections of data?", options:["DBMS","Presentation software","Media player","Antivirus only"], answer:0, explanation:"A Database Management System (DBMS) manages organized data collections."},
  {chapter:5, question:"Which technology is used to analyze geographically referenced information?", options:["GIS","Word processing","Email","Audio editing"], answer:0, explanation:"GIS captures, manages and analyzes geographically referenced information."},
  {chapter:5, question:"GPS is mainly associated with:", options:["Positioning and navigation","Word formatting","Printing documents","Compressing files"], answer:0, explanation:"GPS provides location and positioning information used for navigation."},
  {chapter:5, question:"Which technology collects information without direct physical contact with the target?", options:["Remote sensing","Word processing","Database entry","Printing"], answer:0, explanation:"Remote sensing collects information about objects or areas without direct contact."},
  {chapter:5, question:"Which is an example of cloud storage?", options:["Google Drive","Keyboard","Monitor","Printer cable"], answer:0, explanation:"Google Drive is an online service for storing and accessing files."},
  {chapter:5, question:"Presenting another person's work as your own without proper acknowledgement is called:", options:["Formatting","Plagiarism","Backup","Encryption"], answer:1, explanation:"Plagiarism is using another person's work or ideas without proper acknowledgement."},
  {chapter:5, question:"Which chart is commonly used to display changes over time?", options:["Line chart","Pie chart only","Decorative image","Network diagram"], answer:0, explanation:"Line charts are commonly used to show trends and changes over time."},
  {chapter:5, question:"Which of the following helps protect online accounts?", options:["Sharing passwords","Using weak passwords","Multi-factor authentication","Opening suspicious links"], answer:2, explanation:"Multi-factor authentication adds another verification step to account access."},
  {chapter:5, question:"Which GIS data model represents geographic features using points, lines and polygons?", options:["Raster","Vector","Audio","Text"], answer:1, explanation:"The vector data model represents geographic features as points, lines and polygons."},
  {chapter:5, question:"Which is an example of active remote sensing?", options:["Radar","Ordinary printed map","Word processor","Keyboard"], answer:0, explanation:"Radar emits energy and measures the returned signal, making it an active remote-sensing system."}
];

if (typeof window !== "undefined") {
  window.computerQuestions = computerQuestions;
}
