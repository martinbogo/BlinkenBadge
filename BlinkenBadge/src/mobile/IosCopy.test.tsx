// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { newMessage } from "../badge";

// Apple rejects an app that names another mobile platform, so the App Store
// build must not show the wording the other builds use.
vi.mock("./host", () => ({
  nativeMobile: true,
  mobileHost: true,
  iosHost: true,
}));
import PrivacyNotice from "./PrivacyNotice";
import SendWorkspace from "./SendWorkspace";

afterEach(cleanup);

const OTHER_PLATFORMS = /Android|Google|Nearby Devices/;

describe("the App Store build's wording", () => {
  it("leaves other platforms out of Connection Help", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const { container } = render(
      <SendWorkspace
        project={{ brightness: 100, messages: [newMessage()] }}
        badges={[]}
        badgeId={null}
        busy={null}
        progress={null}
        status={null}
        sent={false}
        usedColumns={0}
        onScan={() => {}}
        onSend={() => {}}
        onChoose={() => {}}
        onEnabled={() => {}}
        onBrightness={() => {}}
        onDone={() => {}}
      />,
    );
    expect(container.textContent).toContain("Allow Bluetooth access when asked.");
    expect(container.textContent).toContain(
      "PIN-protected transfers are not supported",
    );
    expect(container.textContent).not.toMatch(OTHER_PLATFORMS);
  });

  it("leaves other platforms out of the privacy notice", () => {
    const { container } = render(<PrivacyNotice />);
    expect(container.textContent).toContain("Apple may provide");
    expect(container.textContent).toContain("no advertising, analytics, or tracking");
    expect(container.textContent).not.toMatch(OTHER_PLATFORMS);
  });
});
