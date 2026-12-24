import { Metadata } from "next";

export const metadata: Metadata = {
  title: "iMedia Pro Support | JJCX Inc.",
  description: "Help and contact information for iMedia Pro, a media player for Jellyfin and live TV playlists.",
  alternates: { canonical: "https://www.jjcx.dev/imedia-pro" },
};

export default function IMediaProSupportPage() {
  return (
    <>
      <nav>
        <div className="nav-inner">
          <a className="nav-logo" href="/">
            <svg viewBox="0 0 1558 485" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: "28px", width: "auto", display: "block" }}>
              <path d="M7.65839 397.369L74.8308 311.868H124.233C184.335 311.868 209.269 302.099 209.269 270.002V99.5587H312.539V262.001C312.539 352.339 249.74 397.369 124.233 397.369H7.65839Z" fill="#00878A" />
              <path d="M341.474 397.369L408.646 311.868H458.049C518.151 311.868 543.084 302.099 543.084 270.002V99.5587H646.355V262.001C646.355 352.339 583.555 397.369 458.049 397.369H341.474Z" fill="#00878A" />
              <path d="M870.759 397.369C766.186 397.369 689.152 331.964 689.152 245.533C689.152 158.265 766.186 99.5587 870.759 99.5587H1084.46L1018.59 186.362H870.759C823.125 186.362 792.422 201.527 792.422 245.533C792.422 290.005 823.125 311.868 870.759 311.868H1084.46L1018.59 397.369H870.759Z" fill="#00878A" />
              <path d="M1409.81 397.369L1319.01 305.635L1224.67 397.369H1096.47L1190.43 308.798C1237.6 264.327 1252.77 252.697 1259.84 247.859C1252.67 242.091 1237.6 230.926 1196.67 191.293L1100.93 99.5587H1243.84L1329.34 186.362L1415.67 99.5587H1548.81L1449.08 192.595C1414.84 224.6 1400.14 236.695 1390.74 243.766C1403.67 252.232 1422.37 268.234 1464.15 309.635L1554.95 397.369H1409.81Z" fill="#00878A" />
            </svg>
          </a>
          <ul className="nav-links">
            <li><a href="/#services">Services</a></li>
            <li><a href="/work">Case Studies</a></li>
            <li><a href="/articles">Articles</a></li>
            <li><a href="/#about">About</a></li>
            <li><a href="/#contact" className="nav-cta">Get in touch</a></li>
          </ul>
        </div>
      </nav>

      <div className="article-page">
        <div className="container">
          <div className="article-content">

            <h1 className="article-title">iMedia Pro <span className="article-title-accent">Support</span></h1>

            <p>
              iMedia Pro is a media player for iPhone and Apple TV. It plays media from your own Jellyfin
              server and from M3U playlists you add. It doesn&apos;t include any channels, movies or shows.
            </p>

            <h2>Contact</h2>
            <p>
              For questions, bugs or feature requests, email{" "}
              <a href="mailto:j@jjcx.dev?subject=iMedia%20Pro%20support" style={{ color: "var(--accent-light)" }}>j@jjcx.dev</a>.
            </p>

            <h2>Can&apos;t connect to Jellyfin?</h2>
            <ol>
              <li>Include http:// or https:// in the server address, plus the port if your server uses one.</li>
              <li>Check that the address opens in a browser on the same network.</li>
              <li>If you use Tailscale or another VPN, make sure it&apos;s connected.</li>
              <li>If iMedia Pro asked for local network access and you declined, turn it on in Settings.</li>
            </ol>

            <h2>Live TV not loading?</h2>
            <ol>
              <li>Check that the playlist address opens in a browser.</li>
              <li>In iMedia Pro, open Settings and reload your sources.</li>
              <li>If channels appear without a guide, check the XMLTV guide address.</li>
            </ol>

            <h2>QR code not working?</h2>
            <p>
              Codes stop working after about 10 minutes. Close the pairing screen on your TV, open it again
              and scan the new code.
            </p>

            <h2>Reporting a bug</h2>
            <p>
              Include your device, its iOS or tvOS version, your Jellyfin server version and the error
              message shown.
            </p>

            <h2>Privacy</h2>
            <p>
              Read the <a href="/imedia-pro/privacy" style={{ color: "var(--accent-light)" }}>iMedia Pro privacy policy</a>.
            </p>

            <h2>Test playlist credits</h2>
            <p>
              Our test playlist uses the{" "}
              <a href="https://ireplay.tv" style={{ color: "var(--accent-light)" }}>iReplay.tv</a> stream of Blender Open Movies
              (&copy; Blender Foundation, licensed under Creative Commons Attribution), along with public
              test streams from Mux and Apple.
            </p>

          </div>
        </div>
      </div>

      <footer>
        <div className="footer-inner">
          <span className="footer-left">&copy; 2026 JJCX Inc.</span>
          <div className="footer-right">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="https://linkedin.com/in/justinjchambers" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:j@jjcx.dev">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
