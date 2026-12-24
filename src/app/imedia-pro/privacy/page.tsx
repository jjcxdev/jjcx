import { Metadata } from "next";

export const metadata: Metadata = {
  title: "iMedia Pro Privacy Policy | JJCX Inc.",
  description: "How the iMedia Pro app for iPhone and Apple TV handles your information.",
  alternates: { canonical: "https://www.jjcx.dev/imedia-pro/privacy" },
};

export default function IMediaProPrivacyPage() {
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

            <h1 className="article-title">iMedia Pro <span className="article-title-accent">Privacy</span></h1>
            <p style={{ color: "var(--text-muted)", marginBottom: "48px" }}>Effective December 24, 2026</p>

            <h2>Summary</h2>
            <p>
              iMedia Pro is made by JJCX Inc. The app has no ads, analytics or tracking, and we don&apos;t
              collect or sell your personal information. You don&apos;t need an account with us to use it.
            </p>

            <h2>What stays on your device</h2>
            <p>
              The app saves your Jellyfin server address, username and access token, your playlist and guide
              addresses, and your preferences on your device. It uses your Jellyfin password to sign in and
              doesn&apos;t save it.
            </p>

            <h2>Servers you connect to</h2>
            <p>
              The app connects directly to the Jellyfin server, playlists, guides and streams you add. Your
              Jellyfin server receives your sign-in details, playback progress and a random device ID that the
              app creates. Channel logos and artwork may load from addresses listed in your playlist or guide.
              Those services can see your IP address, and their own privacy policies apply.
            </p>

            <h2>Pairing with a QR code</h2>
            <p>
              On Apple TV, you can scan a QR code and enter your details on your phone. This is optional. Your
              phone encrypts the details, including your Jellyfin password if you enter one, before sending them
              through our relay. The key is only in the QR code, so we can&apos;t read them.
            </p>
            <p>
              The encrypted message is deleted when your TV receives it. If your TV never collects it, it
              expires after 10 minutes and is deleted the next time the relay is used. The relay is hosted by
              Netlify, which may log technical information such as your IP address to run and protect its
              service. Netlify&apos;s privacy policy is at netlify.com/privacy.
            </p>

            <h2>Deleting your information</h2>
            <p>
              Disconnect your server or remove your sources in the app&apos;s settings, or delete the app to remove
              everything it saved on your device. To delete information held by your Jellyfin server, use that
              server or contact the person who runs it.
            </p>

            <h2>If you contact us</h2>
            <p>
              If you email us, we use your address and message to reply. You can ask us to delete them at any
              time.
            </p>

            <h2>Children&apos;s privacy</h2>
            <p>
              iMedia Pro isn&apos;t directed at children, and we don&apos;t knowingly collect information from them.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              We&apos;ll post any changes on this page with a new effective date.
            </p>

            <h2>Contact</h2>
            <p>
              Email <a href="mailto:j@jjcx.dev" style={{ color: "var(--accent-light)" }}>j@jjcx.dev</a> with any privacy questions.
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
