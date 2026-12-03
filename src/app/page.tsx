import Link from "next/link";
import Game from "@/components/Game";

export default function Home() {
  return (
    <>
      <Game />
      <noscript>
        <p style={{ position: "fixed", inset: 0, padding: 24, background: "#0b1020", color: "#fff" }}>
          This portfolio is an interactive town and needs JavaScript. <Link href="/cv">Read the plain CV instead.</Link>
        </p>
      </noscript>
    </>
  );
}
