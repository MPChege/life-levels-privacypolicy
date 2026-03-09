import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>LifeLevels</h1>
        <p>Privacy Policy</p>
      </header>

      <main className="content">
        <section>
          <p><strong>Effective Date:</strong> March 9, 2026</p>
          <p>
            LifeLevels ("we", "our", "us") is committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, and safeguard your
            information when you use our mobile application.
          </p>
        </section>

        <section>
          <h2>Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul>
            <li>
              <strong>Account Information:</strong> Name, email address, and profile
              details you provide when creating an account.
            </li>
            <li>
              <strong>Camera &amp; Media:</strong> Photos and videos you capture or
              upload when creating stories or updating your profile. We only access
              your camera when you explicitly choose to take a photo or record a video.
            </li>
            <li>
              <strong>Usage Data:</strong> App interactions, feature usage, and
              analytics to improve your experience.
            </li>
            <li>
              <strong>Device Information:</strong> Device type, operating system, and
              unique device identifiers.
            </li>
          </ul>
        </section>

        <section>
          <h2>How We Use Your Information</h2>
          <ul>
            <li>To provide and maintain the LifeLevels app and its features.</li>
            <li>To personalize your experience and deliver relevant content.</li>
            <li>To enable social features such as stories, feeds, and friend connections.</li>
            <li>To send notifications related to your account and activity.</li>
            <li>To analyze usage patterns and improve our services.</li>
          </ul>
        </section>

        <section>
          <h2>Camera Permission</h2>
          <p>
            LifeLevels requests camera access to allow you to take photos and record
            videos for stories and profile pictures. Camera access is only activated
            when you initiate it. We do not access your camera in the background.
          </p>
        </section>

        <section>
          <h2>Data Sharing</h2>
          <p>We do not sell your personal information. We may share data with:</p>
          <ul>
            <li>
              <strong>Service Providers:</strong> Trusted third parties that help us
              operate the app (e.g., cloud hosting, analytics).
            </li>
            <li>
              <strong>Legal Requirements:</strong> When required by law or to protect
              our rights and safety.
            </li>
          </ul>
        </section>

        <section>
          <h2>Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect
            your personal information. However, no method of transmission over the
            internet is 100% secure.
          </p>
        </section>

        <section>
          <h2>Data Retention</h2>
          <p>
            We retain your information for as long as your account is active or as
            needed to provide our services. You may request deletion of your account
            and associated data at any time.
          </p>
        </section>

        <section>
          <h2>Your Rights</h2>
          <ul>
            <li>Access, update, or delete your personal information.</li>
            <li>Withdraw consent for data processing.</li>
            <li>Request a copy of your data.</li>
          </ul>
        </section>

        <section>
          <h2>Children's Privacy</h2>
          <p>
            LifeLevels is not intended for children under 13. We do not knowingly
            collect information from children under 13.
          </p>
        </section>

        <section>
          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be
            posted on this page with an updated effective date.
          </p>
        </section>

        <section>
          <h2>Contact Us</h2>
          <p>If you have questions about this Privacy Policy, contact us at:</p>
          <p>
            <a href="mailto:support@lifelevels.com">support@lifelevels.com</a>
          </p>
        </section>
      </main>

      <footer className="footer">
        &copy; 2026 LifeLevels. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
