/* =========================================================
   FALMEX ACADEMY
   Course: Computer Science and Its Applications
   Course Code: Comp 271
   Chapter 4: Computer Networks and Internet
   ========================================================= */

const computerChapter4 = {
  title: "Chapter 4: Computer Networks and Internet",
  sections: [

    {
      title: "4.1 Introduction to Computer Networks",
      content: `
A computer network is a group of two or more computers
and other digital devices connected together to exchange
data, communicate and share resources.

Networks allow users to communicate and access information
without necessarily being in the same physical location.

Examples:
- Computers connected in a university computer laboratory.
- Smartphones connected through Wi-Fi.
- Computers sharing files in an office.
- Research institutions exchanging environmental data.

A network may connect computers, printers, servers,
smartphones, storage devices and other digital equipment.

Main purposes of computer networks:

1. Communication:
   Users can exchange messages, emails, voice and video.

2. Resource sharing:
   Several computers can share printers, storage and
   internet connections.

3. File sharing:
   Users can exchange documents, images and datasets.

4. Information sharing:
   Organizations can access common databases.

5. Collaboration:
   People can work together on shared documents and projects.

6. Centralized management:
   Network administrators can manage users, security
   and shared resources.
`
    },

    {
      title: "4.2 Advantages and Disadvantages of Computer Networks",
      content: `
Advantages:

1. Resource Sharing:
   Hardware and software resources can be shared.

2. Fast Communication:
   Messages and information can be exchanged quickly.

3. Centralized Data Management:
   Important information can be stored and managed
   in centralized systems.

4. Collaboration:
   Students, researchers and workers can work together.

5. Remote Access:
   Authorized users can access information from
   different locations.

6. Cost Efficiency:
   Sharing equipment and services can reduce costs.

7. Data Backup:
   Networked storage can support centralized backup.

Disadvantages:

1. Security Risks:
   Unauthorized users may attempt to access network data.

2. Malware Spread:
   Viruses and other malicious software can spread
   between connected devices.

3. Installation Cost:
   Network equipment and infrastructure require money.

4. Maintenance:
   Networks require monitoring and technical support.

5. Dependence:
   A network failure may interrupt communication
   and access to shared resources.

6. Privacy Risks:
   Poorly protected networks may expose confidential data.
`
    },

    {
      title: "4.3 Types of Computer Networks",
      content: `
Computer networks are classified according to their
geographical coverage and purpose.

1. Personal Area Network (PAN)

A PAN connects devices around one individual over
a short distance.

Examples:
- A smartphone connected to wireless earbuds.
- A phone connected to a laptop through Bluetooth.
- A smartwatch connected to a smartphone.

Characteristics:
- Very limited geographical coverage.
- Usually used by one person.
- May use Bluetooth or USB connections.

2. Local Area Network (LAN)

A LAN connects computers and devices within a limited
geographical area.

Examples:
- University computer laboratory.
- School network.
- Office building network.
- Home network.

Characteristics:
- Covers a small geographical area.
- Usually controlled by one organization or owner.
- Commonly provides high-speed communication.

3. Metropolitan Area Network (MAN)

A MAN connects multiple LANs across a town or city.

Examples:
- A network connecting university campuses in a city.
- A city-wide institutional network.

Characteristics:
- Covers a larger area than a LAN.
- May connect several buildings or institutions.

4. Wide Area Network (WAN)

A WAN connects computers and networks over large
geographical areas, such as countries or continents.

Examples:
- Networks connecting international company offices.
- Large financial networks.
- The Internet.

Characteristics:
- Covers large geographical distances.
- May use fiber-optic cables, satellite links and
  other communication technologies.
- Often connects multiple LANs and MANs.

Comparison:

PAN: Personal and very short range.
LAN: Building, laboratory or campus.
MAN: City or metropolitan area.
WAN: Country, continent or global coverage.
`
    },

    {
      title: "4.4 Network Topologies",
      content: `
Network topology refers to the physical or logical
arrangement of devices and communication links in
a computer network.

Major network topologies include:

1. Bus Topology

In a bus topology, all devices connect to one main
communication cable called the backbone.

Advantages:
- Simple structure.
- Requires less cable than some other topologies.
- Relatively inexpensive for small networks.

Disadvantages:
- Backbone failure can interrupt the entire network.
- Performance may decrease as traffic increases.
- Troubleshooting can be difficult.

2. Star Topology

In a star topology, every device connects to a central
device, such as a switch or hub.

Advantages:
- Easy to install and manage.
- Failure of one device cable usually does not affect
  other devices.
- Easy to add or remove devices.

Disadvantages:
- Failure of the central device can interrupt
  communication for the whole network.
- Requires more cable than bus topology.

3. Ring Topology

In a ring topology, devices are connected in a circular
arrangement.

Data travels from one device to another around the ring.

Advantages:
- Organized data transmission.
- Some ring designs provide predictable access.

Disadvantages:
- A break in a basic ring can disrupt communication.
- Adding or removing devices may be difficult.

4. Mesh Topology

In a mesh topology, devices are connected through
multiple communication paths.

A full mesh connects every device directly to every
other device.

Advantages:
- High reliability.
- Multiple alternative paths.
- Good fault tolerance.

Disadvantages:
- Expensive to install.
- Requires many connections.
- More complex to manage.

5. Tree Topology

Tree topology organizes devices in a hierarchical
structure with branches.

Advantages:
- Supports network expansion.
- Suitable for large organized networks.
- Easier to divide into sections.

Disadvantages:
- Failure of an important central link can affect
  several branches.
- Requires careful planning.

6. Hybrid Topology

Hybrid topology combines two or more different
topology types.

Advantages:
- Flexible design.
- Can be adapted to organizational needs.

Disadvantages:
- Can be complex.
- May require additional equipment and cost.

The best topology depends on cost, size, performance,
reliability and management requirements.
`
    },

    {
      title: "4.5 Internet: Definition and Development",
      content: `
The Internet is a worldwide system of interconnected
computer networks that communicate using standard
Internet protocols.

It allows billions of devices to exchange information
and access online services.

The Internet is often called a network of networks.

Historical development:

1. Early Research:
   Researchers investigated ways to connect computers
   and share information over communication networks.

2. ARPANET:
   The Advanced Research Projects Agency Network
   became an important early packet-switching network.

3. Development of TCP/IP:
   The Transmission Control Protocol and Internet
   Protocol became central standards for communication
   between different networks.

4. Expansion:
   Academic, government and commercial networks
   expanded and interconnected.

5. World Wide Web:
   The World Wide Web introduced a convenient way
   to access linked documents and resources using
   web browsers.

6. Modern Internet:
   The Internet now supports cloud computing, online
   education, social media, digital research, remote
   communication and many other services.

Important distinction:

Internet:
The global infrastructure connecting computer networks.

World Wide Web (WWW):
A system of linked web pages and resources accessed
through the Internet.

The Web is one service that operates on the Internet.
The Internet and the Web are not the same thing.
`
    },

    {
      title: "4.6 Internet Access and Transmission Media",
      content: `
Transmission media are the channels through which
data travels from one device to another.

They are commonly divided into guided and unguided media.

A. Guided Transmission Media

Guided media use a physical path to carry signals.

1. Twisted Pair Cable

It consists of pairs of insulated copper wires twisted
together to reduce electromagnetic interference.

Types:
- Unshielded Twisted Pair (UTP).
- Shielded Twisted Pair (STP).

Applications:
- Ethernet LAN connections.
- Telephone systems.

Advantages:
- Relatively inexpensive.
- Easy to install.
- Widely available.

Limitations:
- Limited distance compared with fiber.
- Can be affected by electrical interference.

2. Coaxial Cable

A coaxial cable contains a central conductor,
insulation, metallic shielding and an outer protective
cover.

Applications:
- Cable television.
- Broadband connections.
- Communication systems.

Advantages:
- Better shielding than basic twisted pair cable.
- Suitable for certain communication systems.

Limitations:
- Less flexible than some cable types.
- Fiber is often preferred for very high-capacity
  long-distance communication.

3. Fiber-Optic Cable

Fiber-optic cable transmits information using pulses
of light through thin glass or plastic fibers.

Advantages:
- Very high data transmission capacity.
- Suitable for long distances.
- Resistant to electromagnetic interference.
- Supports high-speed communication.

Limitations:
- Installation and repair may require specialized skills.
- Equipment can be more expensive.

Applications:
- Internet backbone connections.
- Telecommunications.
- High-speed institutional networks.

B. Unguided Transmission Media

Unguided media transmit electromagnetic signals
through air or space without a physical cable.

1. Radio Waves

Used in radio communication, wireless networks and
some mobile communication systems.

2. Microwaves

Used for point-to-point communication, satellite links
and certain wireless networks.

3. Satellite Communication

Satellites relay communication signals between distant
locations.

Applications:
- Television broadcasting.
- Remote communication.
- Weather and environmental data transmission.

4. Wi-Fi

Wi-Fi allows devices to connect wirelessly to a local
network using radio signals.

5. Cellular Communication

Mobile networks provide wireless voice and data
communication over large geographical areas.

Examples include 4G and 5G networks.

Guided media use physical cables.
Unguided media use wireless electromagnetic signals.
`
    },

    {
      title: "4.7 Network Protocols",
      content: `
A network protocol is a set of rules that determines
how devices communicate and exchange data.

Protocols help different devices and systems communicate
in an organized and compatible way.

Important network protocols:

1. TCP (Transmission Control Protocol)

TCP provides reliable, ordered delivery of data between
applications.

It uses mechanisms such as acknowledgements and
retransmission to support reliable communication.

2. IP (Internet Protocol)

IP is responsible for addressing and routing packets
between networks.

An IP address identifies a network interface or device
within an IP network.

TCP/IP refers to the family of protocols used for
Internet communication.

3. HTTP (Hypertext Transfer Protocol)

HTTP is used to transfer web resources between web
clients and servers.

Example:
A browser requests a web page from a web server.

4. HTTPS (Hypertext Transfer Protocol Secure)

HTTPS uses HTTP with encryption through TLS to protect
communication between clients and servers.

It helps protect information from interception and
unauthorized modification during transmission.

5. FTP (File Transfer Protocol)

FTP is used to transfer files between computers.

Secure alternatives such as SFTP are often preferred
when protected file transfer is required.

6. SMTP (Simple Mail Transfer Protocol)

SMTP is used to send and relay email messages.

7. POP3 (Post Office Protocol Version 3)

POP3 is an email retrieval protocol that downloads
messages from a mail server.

8. IMAP (Internet Message Access Protocol)

IMAP allows users to access and manage email messages
stored on a mail server across multiple devices.

9. DNS (Domain Name System)

DNS translates human-readable domain names into
IP addresses and provides other naming information.

Example:
A DNS service helps a browser find the server associated
with a domain name.

10. DHCP (Dynamic Host Configuration Protocol)

DHCP automatically provides network configuration
information, such as IP addresses, to devices.

These protocols work together to support modern
Internet and network communication.
`
    },

    {
      title: "4.8 Internet Services",
      content: `
The Internet provides many services for individuals,
organizations, universities and researchers.

1. World Wide Web

The Web allows users to access linked information
through web browsers.

2. Electronic Mail (Email)

Email allows users to send and receive digital messages
and attachments.

3. Search Engines

Search engines help users locate information on the Web.

Examples:
- Google.
- Bing.
- DuckDuckGo.

4. File Transfer

Users can upload and download files through different
Internet services.

5. Cloud Computing

Cloud services provide computing resources, storage
and applications through network connections.

6. Video Conferencing

Users can communicate through live audio and video.

7. Social Networking

Social networking services support communication,
information sharing and online communities.

8. Online Education

Students can access digital courses, learning materials,
assignments and online classes.

9. Voice over Internet Protocol (VoIP)

VoIP enables voice communication through Internet
Protocol networks.

10. Online Databases

Researchers can access scientific publications,
institutional records and environmental information.

11. Remote Access

Authorized users can connect to distant computers
and network resources.
`
    },

    {
      title: "4.9 Networking Devices",
      content: `
Networking devices connect computers and help data
travel between devices and networks.

1. Network Interface Card (NIC)

A NIC provides a device with a network connection.

It may support wired Ethernet or wireless networking.

2. Hub

A hub connects multiple devices in a LAN and sends
incoming data to all connected ports.

It does not intelligently direct traffic to a specific
destination.

3. Switch

A switch connects devices within a LAN and forwards
frames using MAC address information.

It generally sends data to the appropriate destination
port rather than broadcasting every frame to all ports.

4. Router

A router connects different IP networks and forwards
packets based on routing information.

Example:
A home router connects a local network to an Internet
service provider.

5. Modem

A modem converts signals to support communication
over a particular transmission system.

It is commonly used to connect a home or organization
to an Internet service provider.

6. Repeater

A repeater regenerates or strengthens signals to extend
the distance over which communication can occur.

7. Bridge

A bridge connects network segments and forwards
frames using MAC address information.

8. Wireless Access Point (AP)

An access point allows wireless devices to connect
to a wired network using Wi-Fi.

9. Gateway

A gateway connects systems or networks that may use
different protocols or architectures.

10. Firewall

A firewall monitors and controls network traffic
according to defined security rules.

It helps protect networks from unauthorized access
and unwanted communication.

Important comparison:

Hub:
Broadcasts incoming data to connected ports.

Switch:
Forwards frames using MAC address information.

Router:
Forwards IP packets between networks.

Modem:
Supports communication over a particular access medium.

Firewall:
Applies network security rules.
`
    },

    {
      title: "4.10 IP Addresses and Domain Names",
      content: `
An IP address is a numerical address used to identify
a network interface in an Internet Protocol network.

Two widely used IP versions are IPv4 and IPv6.

IPv4:

IPv4 uses 32-bit addresses.

Example:
192.168.1.10

An IPv4 address is commonly written as four decimal
numbers separated by periods.

Each number ranges from 0 to 255.

IPv6:

IPv6 uses 128-bit addresses.

Example:
2001:db8::1

IPv6 provides a much larger address space than IPv4.

Public and Private IP Addresses:

A public IP address is globally routable on the Internet.

A private IP address is used within private networks
and is not directly globally routable.

Domain Name:

A domain name is a human-readable name associated with
Internet resources.

Example:
example.com

DNS helps translate domain names into IP addresses
when required by network applications.
`
    },

    {
      title: "4.11 Network Security and Safe Internet Use",
      content: `
Network security involves protecting computer networks,
devices and data from unauthorized access, misuse,
damage and disruption.

Common threats:

1. Malware:
   Malicious software designed to damage, disrupt or
   gain unauthorized access to computer systems.

2. Phishing:
   Fraudulent messages or websites designed to trick
   users into revealing sensitive information.

3. Unauthorized Access:
   Accessing systems or data without permission.

4. Data Interception:
   Capturing communication without authorization.

5. Denial-of-Service Attacks:
   Attempts to make a network service unavailable.

Security practices:

1. Use strong and unique passwords.
2. Enable multi-factor authentication where possible.
3. Keep operating systems and applications updated.
4. Use trusted security software.
5. Avoid suspicious links and attachments.
6. Use secure websites and encrypted connections.
7. Back up important information.
8. Restrict access to confidential data.
9. Use secure Wi-Fi configurations.
10. Follow institutional information-security policies.

For university research, protect unpublished data,
participant information and institutional records.
`
    },

    {
      title: "4.12 Applications of Networks and Internet in Natural Resources Management",
      content: `
Computer networks and Internet services are important
in Natural Resources Management.

1. Environmental Data Sharing

Researchers can exchange rainfall, temperature,
soil, water and biodiversity datasets.

2. GIS Data Access

Network connections allow users to access geographic
information, maps and spatial databases.

3. Remote Sensing

Researchers can obtain satellite imagery and other
Earth observation data through online services.

4. Weather Information

Internet services provide weather forecasts and
meteorological information for environmental planning.

5. Forest Resource Monitoring

Institutions can share forest inventory information,
land-cover maps and monitoring reports.

6. Water Resource Management

Water-quality measurements and hydrological data
can be shared through digital databases.

7. Biodiversity Conservation

Researchers can exchange species observations,
distribution records and conservation information.

8. Online Research

Students can access scientific publications, digital
libraries and research databases.

9. Collaboration

Researchers from different institutions can work
together through email, cloud platforms and video
conferencing.

10. Emergency Communication

Networks can support the exchange of environmental
warnings and disaster-related information.
`
    },

    {
      title: "4.13 Chapter Summary",
      content: `
A computer network connects two or more devices to
exchange information and share resources.

The main network types are PAN, LAN, MAN and WAN.

Network topologies describe how devices and communication
links are arranged. Common examples include bus, star,
ring, mesh, tree and hybrid.

The Internet is a worldwide network of interconnected
networks. The World Wide Web is one service that uses
the Internet.

Transmission media are divided into guided media,
such as twisted pair, coaxial and fiber-optic cables,
and unguided media, such as radio, microwave and satellite.

Network protocols establish rules for communication.
Important examples include TCP, IP, HTTP, HTTPS, FTP,
SMTP, POP3, IMAP, DNS and DHCP.

Internet services include the Web, email, search engines,
cloud computing, online education and video conferencing.

Networking devices include NICs, hubs, switches, routers,
modems, repeaters, bridges, access points, gateways
and firewalls.

Networks support environmental research and natural
resources management through data sharing, GIS,
remote sensing and online collaboration.
`
    },

    {
      title: "4.14 Review Questions",
      content: `
PART A: Short-answer questions

1. Define a computer network.
2. Explain five advantages of computer networks.
3. Differentiate between PAN, LAN, MAN and WAN.
4. Define network topology.
5. Explain bus and star topologies.
6. Compare ring and mesh topologies.
7. Differentiate between the Internet and World Wide Web.
8. What is transmission media?
9. Compare guided and unguided media.
10. Explain the functions of TCP and IP.
11. Differentiate between HTTP and HTTPS.
12. Explain the functions of DNS and DHCP.
13. Compare a hub, switch and router.
14. What is a firewall?
15. Explain five applications of computer networks
    in Natural Resources Management.

PART B: Multiple-choice questions

1. Which network type normally covers a small building
or computer laboratory?

A. PAN
B. LAN
C. MAN
D. WAN

Answer: B

2. Which topology connects all devices to a central device?

A. Bus
B. Ring
C. Star
D. Mesh

Answer: C

3. Which transmission medium carries information
using light?

A. Twisted pair
B. Coaxial cable
C. Fiber-optic cable
D. Copper telephone wire

Answer: C

4. Which protocol is mainly responsible for translating
domain names into IP addresses?

A. FTP
B. DNS
C. SMTP
D. POP3

Answer: B

5. Which device forwards packets between IP networks?

A. Hub
B. Router
C. Keyboard
D. Printer

Answer: B

6. Which protocol is used to send email?

A. SMTP
B. HTTP
C. DNS
D. DHCP

Answer: A

7. Which network type covers a very large geographical
area?

A. PAN
B. LAN
C. WAN
D. Bluetooth PAN only

Answer: C

8. Which device connects wireless devices to a local
network?

A. Access Point
B. Plotter
C. Scanner
D. Printer

Answer: A

9. HTTPS is designed to provide:

A. Unprotected communication
B. Encrypted web communication
C. Printing services
D. File compression

Answer: B

10. Which device filters network traffic according
to security rules?

A. Firewall
B. Monitor
C. Keyboard
D. Microphone

Answer: A

PART C: Answer key

1. B
2. C
3. C
4. B
5. B
6. A
7. C
8. A
9. B
10. A
`
    }

  ]
};

/* Register Chapter 4 if the course structure exists. */

if (typeof notesData !== "undefined" && notesData.computer) {
  notesData.computer.chapters = notesData.computer.chapters || {};
  notesData.computer.chapters.chapter4 = computerChapter4;
}
