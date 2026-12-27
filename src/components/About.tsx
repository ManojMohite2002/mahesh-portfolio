import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  BookOpen,
  Mountain,
  PenLine,
  Compass,
  Medal,
  MapPin,
} from "lucide-react";

const chapters = [
  [
    "2024",
    "Computer science in Kolhapur",
    "I earned my B.Tech in Computer Science at Dr. D. Y. Patil College of Engineering, Kolhapur, with a CGPA of 8.24. My final-year project brought two of my interests together, travel and technology.",
  ],
  [
    "2025",
    "From Java to NetSuite",
    "At EduCloud, I worked on a Java web application for education. In July, I joined Saturo Technology as a NetSuite intern. By October, I’d moved into a Junior Software Engineer role.",
  ],
  [
    "Today",
    "The question I’m exploring",
    "When a SuiteScript job fails, can an AI assistant explain why? I’m learning how to check its suggestions against the error log and test each fix with sample records.",
  ],
];
const weekends = [
  [
    Mountain,
    "Hiking & travel",
    "I like exploring new places on foot. A trail gives me time away from screens and a reason to look around.",
  ],
  [
    BookOpen,
    "Reading & journaling",
    "I read to discover new ideas and keep a journal to work out which ones I want to try. Writing helps me see small changes over time.",
  ],
  [
    Compass,
    "Chess & cricket",
    "I enjoy the quiet of a chess game and the energy of playing cricket with a team.",
  ],
] as const;
export default function About() {
  const reduce = useReducedMotion();
  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.48 },
      };
  return (
    <div className="bio">
      <section className="bioHero">
        <div>
          <small>
            <MapPin size={15} /> Maharashtra, India
          </small>
          <h1>
            Beyond <br />
            the <em>desk.</em>
          </h1>
          <p>
            I’m Mahesh Mohite, a NetSuite developer who likes a good puzzle,
            whether it’s a failed sync or a tricky position on a chessboard.
          </p>
          <p>
            I didn’t grow up planning to be a software engineer. I got curious
            once I started building things people rely on every day.
          </p>
          <Link className="pill solid" to="/experience">
            My experience <ArrowRight size={18} />
          </Link>
        </div>
        <figure>
          <img
            src="trail-1024.webp"
            srcSet="trail-640.webp 640w, trail-1024.webp 1024w"
            sizes="(max-width: 700px) 94vw, 700px"
            decoding="async"
            width="1402"
            height="1122"
            alt="Illustration of Mahesh writing in a journal on a mountain trail at sunrise"
          />
          <figcaption>
            <PenLine size={15} /> Away from the keyboard
          </figcaption>
        </figure>
      </section>
      <section className="pathway">
        <div>
          <small>My journey</small>
          <h2>
            How I got <em>here.</em>
          </h2>
          <Link className="read" to="/lab">
            NetSuite &amp; AI Lab <ArrowUpRight size={18} />
          </Link>
        </div>
        <div>
          {chapters.map(([date, title, text]) => (
            <motion.div {...reveal} key={date} className="chapter">
              <small>{date}</small>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <div className="publication">
        <section>
          <div className="cover" aria-hidden="true">
            <small>Research paper</small>
            <strong>
              Travel Advisor
              <br />
              Using Web
              <br />
              Technology
            </strong>
            <svg viewBox="0 0 250 91" fill="none" stroke="currentColor">
              {Array.from({ length: 14 }, (_, i) => (
                <path
                  key={i}
                  d={
                    "M-5 " +
                    (46 + i * 4) +
                    " Q47 " +
                    (-30 + i * 6) +
                    " 122 " +
                    (37 + i * 4) +
                    " T255 " +
                    (19 + i * 5)
                  }
                />
              ))}
            </svg>
            <span>JAN 2024　 /　 VOL. 47</span>
          </div>
          <div>
            <small>
              <GraduationCap /> Publication · Co-author
            </small>
            <h2>
              Travel Advisor Using <em>Web Technology</em>
            </h2>
            <p>
              How can a traveller compare destinations and find useful
              information in one place? My co-authors and I explored search,
              personal dashboards and chatbot assistance in a web-based travel
              advisor.
            </p>
            <cite>The Indian Journal of Technical Education</cite>
            <p className="citation">
              January 2024 · Vol. 47 · Special Issue 2 · pp. 315–320
            </p>
            <Link to="/projects/2">
              Explore the project <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </div>
      <section className="courses">
        <small>
          <Medal /> Certifications
        </small>
        <div>
          Java Full Stack Development <span>QSpiders</span>
        </div>
        <div>
          Data Structures and OOP <span>APTTECH</span>
        </div>
      </section>
      <section className="pastimes">
        <small>Outside work</small>
        <h2>
          When I’m <em>offline.</em>
        </h2>
        <div>
          {weekends.map(([Icon, title, text]) => (
            <motion.div {...reveal} key={title}>
              <Icon size={29} strokeWidth={1.5} />
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.div>
          ))}
        </div>
        <Link className="read" to="/journal/2">
          Read “A notebook after work” <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
