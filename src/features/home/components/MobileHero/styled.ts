import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Link from "next/link";

const INK = "#2B1A14";
const ACCENT = "#C99E57";
const SANS = "'Comfortaa', sans-serif";
const SERIF = "'Playfair Display SC', serif";

export const Hero = styled("section")(({ theme }) => ({
  padding: "0 16px 32px",
  backgroundColor: theme.palette.colors.beige,
  color: INK,
  [theme.breakpoints.up("sm")]: { display: "none" },
}));

// Same height as the fixed menu button's row, so the two line up
export const TopBar = styled(Box)(({ theme }) => ({
  fontFamily: SERIF,
  height: "74px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  margin: "0 10px",
  // Room for the fixed menu button
  paddingRight: "32px",
  whiteSpace: "nowrap",
  borderBottom: `1px solid ${theme.palette.colors.gold}`,
  fontSize: "clamp(15px, 4.8vw, 24px)",
}));

export const City = styled(Typography)({
  display: "flex",
  alignItems: "center",
  gap: "6px",
  margin: "12px 10px 8px",
  fontFamily: SANS,
  fontSize: "14px",
  "& svg": { color: ACCENT, fontSize: "18px" },
});

export const Title = styled("h2")({
  fontFamily: SERIF,
  margin: "0 10px 10px",
  fontWeight: 400,
  fontSize: "clamp(26px, 9vw, 52px)",
  lineHeight: 1.15,
  textTransform: "uppercase",
  "& i": { display: "block" },
});

export const Actions = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "28px",
  margin: "0 6px 12px",
  "& svg": { fontSize: "20px" },
});

export const BookButton = styled("button")({
  flex: "0 1 320px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
  height: "44px",
  borderRadius: "30px",
  backgroundColor: ACCENT,
  color: INK,
  fontFamily: SANS,
  fontWeight: 500,
  fontSize: "17px",
  cursor: "pointer",
});

export const ServicesLink = styled(Link)({
  display: "flex",
  alignItems: "center",
  gap: "4px",
  paddingBottom: "4px",
  borderBottom: `1px solid ${ACCENT}`,
  fontFamily: SANS,
  letterSpacing: "normal",
  color: INK,
});

export const TeamPhoto = styled(Box)({
  position: "relative",
  aspectRatio: "1 / 0.9",
  borderRadius: "28px",
  overflow: "hidden",
  backgroundColor: "#DBDBD9",
  // Shorter frame: shows everyone from the heads down to the knees
  "& img": { objectFit: "cover", objectPosition: "center 30%" },
});

export const Banner = styled(Link)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  minHeight: "112px",
  marginTop: "12px",
  padding: "14px 10px 14px 18px",
  borderRadius: "24px",
  overflow: "hidden",
  letterSpacing: "normal",
  color: INK,
  background:
    'linear-gradient(to right, #F1D9C2 55%, rgba(241,217,194,0) 85%), url("/assets/photos/carousel_1-mobile.webp") right 22% / 55% auto, #F1D9C2',
  "& > svg": { marginLeft: "auto" },
});

export const BannerTitle = styled(Box)({
  fontFamily: SERIF,
  paddingRight: "12px",
  borderRight: `1px solid ${ACCENT}`,
  fontStyle: "italic",
  fontSize: "clamp(16px, 5vw, 26px)",
  lineHeight: 1.25,
  textTransform: "uppercase",
});

export const BannerDiscount = styled(Box)({
  display: "flex",
  flexDirection: "column",
  maxWidth: "170px",
  fontFamily: SANS,
  fontSize: "12px",
  lineHeight: 1.3,
  "& strong": { fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(32px, 10vw, 48px)", lineHeight: 1.1 },
});

export const ServicesTitle = styled(Box)({
  padding: "48px 0 24px",
});

export const ServiceList = styled("ul")(({ theme }) => ({
  margin: "0 10px",
  "& li + li": { borderTop: `1px solid ${theme.palette.colors.gold}` },
  "& a": {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    padding: "11px 14px",
    fontFamily: SANS,
    letterSpacing: "normal",
    color: INK,
  },
}));
