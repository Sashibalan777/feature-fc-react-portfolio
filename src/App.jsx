import {
  Box,
  Container,
  Typography,
  Stack,
  IconButton,
  Chip,
  Paper,
  Divider,
  Link,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import SchoolIcon from "@mui/icons-material/School";

const SKILLS_ROW_1 = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript (ES6+)",
  "Redux Toolkit",
  "Zustand",
];

const SKILLS_ROW_2 = [
  "REST APIs",
  "Material UI",
  "Context API",
  "Code Splitting",
  "Git",
  "Agile/Scrum",
];

const EXPERIENCE = {
  role: "Junior Software Developer",
  company: "Gove Enterprises, Chennai",
  period: "July 2024 — Present",
  points: [
    "Developed responsive, cross-browser UIs using React.js and Material UI.",
    "Built reusable components integrated with REST APIs via Axios.",
    "Implemented state management with Context API and custom hooks.",
    "Improved page load performance by 25% through code splitting in Next.js.",
  ],
};

const PROJECTS = [
  {
    name: "Performance Dashboard",
    description:
      "Real-time monitoring dashboard with memoized rendering, improving application speed by 30%.",
  },
  {
    name: "File Management Module",
    description:
      "Interactive module for uploading, organizing, and previewing files with a clean interface.",
  },
  {
    name: "React Meal Finder",
    description:
      "Recipe discovery app with live API data and localStorage-based favourites.",
    link: "https://feature-fc-react-mini-project.vercel.app/",
  },
];

// ---------- Ticker animation ----------
const scrollLeft = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const scrollRight = keyframes`
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
`;

const TickerRow = styled(Box)({
  overflow: "hidden",
  "&:hover .ticker-track": {
    animationPlayState: "paused",
  },
});

const TickerTrack = styled(Box)(({ reverse }) => ({
  display: "flex",
  width: "max-content",
  gap: 12,
  animation: `${reverse ? scrollRight : scrollLeft} 28s linear infinite`,
}));

function SectionLabel({ children }) {
  return (
    <Typography
      variant="overline"
      sx={{ color: "text.secondary", letterSpacing: 2, display: "block", mb: 2.5 }}
    >
      {children}
    </Typography>
  );
}

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* ---------- HEADER ---------- */}
      <Container maxWidth="sm" sx={{ pt: 10, pb: 6, textAlign: "center" }}>
        <Typography variant="h4" sx={{ color: "#fff" }}>
          Sashi Balan E
        </Typography>
        <Typography variant="subtitle1" color="primary" sx={{ mt: 0.5, fontWeight: 500 }}>
          Frontend Developer
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, maxWidth: 420, mx: "auto" }}>
          2+ years building responsive, high-performance web apps with React,
          Next.js, and TypeScript.
        </Typography>
        <Stack direction="row" spacing={1.5} justifyContent="center" sx={{ mt: 3 }}>
          <IconButton
            component={Link}
            href="https://github.com/Sashibalan777"
            target="_blank"
            rel="noreferrer"
            size="small"
            sx={{ border: "1px solid", borderColor: "divider", color: "text.secondary" }}
          >
            <GitHubIcon fontSize="small" />
          </IconButton>
          <IconButton
            component={Link}
            href="https://www.linkedin.com/in/sashi-balan-e-039a5731a/?skipRedirect=true"
            target="_blank"
            rel="noreferrer"
            size="small"
            sx={{ border: "1px solid", borderColor: "divider", color: "text.secondary" }}
          >
            <LinkedInIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Container>

      {/* ---------- SKILLS TICKER ---------- */}
      <Box sx={{ py: 4, borderTop: 1, borderBottom: 1, borderColor: "divider" }}>
        <Stack spacing={1.5}>
          <TickerRow className="ticker-row">
            <TickerTrack className="ticker-track">
              {[...SKILLS_ROW_1, ...SKILLS_ROW_1].map((s, i) => (
                <Chip
                  key={`r1-${i}`}
                  label={s}
                  variant="outlined"
                  sx={{ color: "text.secondary", borderColor: "divider" }}
                />
              ))}
            </TickerTrack>
          </TickerRow>
          <TickerRow className="ticker-row">
            <TickerTrack className="ticker-track" reverse>
              {[...SKILLS_ROW_2, ...SKILLS_ROW_2].map((s, i) => (
                <Chip
                  key={`r2-${i}`}
                  label={s}
                  variant="outlined"
                  sx={{ color: "text.secondary", borderColor: "divider" }}
                />
              ))}
            </TickerTrack>
          </TickerRow>
        </Stack>
      </Box>

      {/* ---------- EXPERIENCE ---------- */}
      <Container maxWidth="sm" sx={{ py: 7 }}>
        <SectionLabel>Experience</SectionLabel>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ sm: "baseline" }}
          sx={{ mb: 1.5 }}
        >
          <Typography sx={{ color: "#fff", fontWeight: 500 }}>
            {EXPERIENCE.role}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {EXPERIENCE.period}
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {EXPERIENCE.company}
        </Typography>
        <Stack spacing={1.2}>
          {EXPERIENCE.points.map((point, i) => (
            <Stack key={i} direction="row" spacing={1.2}>
              <Typography color="primary">–</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                {point}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Container>

      <Divider sx={{ maxWidth: "sm", mx: "auto" }} />

      {/* ---------- PROJECTS ---------- */}
      <Container maxWidth="sm" sx={{ py: 7 }}>
        <SectionLabel>Projects</SectionLabel>
        <Stack spacing={1.5}>
          {PROJECTS.map((p) => (
            <Paper
              key={p.name}
              variant="outlined"
              sx={{
                p: 2,
                bgcolor: "rgba(255,255,255,0.03)",
                borderColor: "divider",
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
                <Typography variant="body2" sx={{ color: "#fff", fontWeight: 500 }}>
                  {p.name}
                </Typography>
                {p.link && (
                  <IconButton
                    component={Link}
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    size="small"
                    sx={{ color: "text.secondary" }}
                  >
                    <OpenInNewIcon fontSize="inherit" />
                  </IconButton>
                )}
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.7 }}>
                {p.description}
              </Typography>
            </Paper>
          ))}
        </Stack>
      </Container>

      <Divider sx={{ maxWidth: "sm", mx: "auto" }} />

      {/* ---------- EDUCATION ---------- */}
      <Container maxWidth="sm" sx={{ py: 7 }}>
        <SectionLabel>Education</SectionLabel>
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <SchoolIcon color="primary" fontSize="small" sx={{ mt: 0.3 }} />
          <Box>
            <Typography variant="body2" sx={{ color: "#fff", fontWeight: 500 }}>
              B.E. Computer Science
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Hindustan College of Engineering & Technology, Coimbatore ·
              2020–2024
            </Typography>
          </Box>
        </Stack>
      </Container>

      {/* ---------- FOOTER ---------- */}
      <Box sx={{ borderTop: 1, borderColor: "divider", py: 3, textAlign: "center" }}>
        <Typography variant="caption" color="text.secondary">
          Sashi Balan E — Frontend Developer
        </Typography>
      </Box>
    </Box>
  );
}