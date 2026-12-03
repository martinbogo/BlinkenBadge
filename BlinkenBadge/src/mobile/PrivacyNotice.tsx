import { iosHost } from "./host";
import privacy from "./privacy.json";

/**
 * A section's `text` is the full notice, as published on the web. `ios`
 * replaces it in the App Store build, which may not name other platforms.
 */
interface Section {
  title: string;
  text: string;
  ios?: string;
}

export default function PrivacyNotice() {
  return (
    <div>
      <p>Updated {privacy.updated}.</p>
      {(privacy.sections as Section[]).map((section) => (
        <section key={section.title}>
          <h3>{section.title}</h3>
          <p>{(iosHost && section.ios) || section.text}</p>
        </section>
      ))}
      <p>
        Contact Martin Bogomolni through the BlinkenBadge repository on GitHub.
      </p>
    </div>
  );
}
