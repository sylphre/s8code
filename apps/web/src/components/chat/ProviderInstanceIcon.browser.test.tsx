// SPDX-License-Identifier: MIT
// Copyright (c) 2014-2026 Laurier Sylph.
import { ProviderDriverKind } from "@s8code/contracts";
import { describe, expect, it } from "vite-plus/test";

import "~/index.css";
import { render } from "../../../test/render";
import { ProviderInstanceIcon } from "./ProviderInstanceIcon";

const OPENCODE_TILE_PATH = "M24 32H8V16H24V32Z";
const CUSTOM_PROVIDER_TILE_PATH = "M5 19V5h4.5a2.5 2.5 0 1 1 5 0H19v4.5a2.5 2.5 0 0 0 0 5V19Z";

const pathData = (container: HTMLElement): ReadonlyArray<string> =>
  [...container.querySelectorAll("path")].map((path) => path.getAttribute("d") ?? "");

describe("<ProviderInstanceIcon>", () => {
  it("shows the custom provider mark instead of the OpenCode logo for a Kilo instance", async () => {
    await using screen = await render(
      <ProviderInstanceIcon
        driverKind={ProviderDriverKind.make("opencode")}
        displayName="Laurier Relay"
        isCustomProvider
      />,
    );
    expect(pathData(screen.container)).toContain(CUSTOM_PROVIDER_TILE_PATH);
    expect(pathData(screen.container)).not.toContain(OPENCODE_TILE_PATH);
  });

  it("keeps the OpenCode logo for a plain OpenCode instance", async () => {
    await using screen = await render(
      <ProviderInstanceIcon
        driverKind={ProviderDriverKind.make("opencode")}
        displayName="OpenCode"
      />,
    );
    expect(pathData(screen.container)).toContain(OPENCODE_TILE_PATH);
    expect(pathData(screen.container)).not.toContain(CUSTOM_PROVIDER_TILE_PATH);
  });
});
