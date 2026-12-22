import { Monitor, Moon, Sun } from "lucide-solid";
import { Match, Switch, onMount } from "solid-js";
import { IconButton, Tooltip } from "~/components/ui";
import {
  cycleThemePreference,
  syncThemePreference,
  themePreference,
} from "~/lib/app/theme-mode";

/** Steps through system, light and dark. */
export const ThemeToggle = () => {
  onMount(syncThemePreference);
  const label = () => `Theme: ${themePreference()}`;

  return (
    <Tooltip content={label()}>
      <IconButton
        variant="plain"
        size="sm"
        aria-label={label()}
        onClick={cycleThemePreference}
      >
        <Switch fallback={<Monitor />}>
          <Match when={themePreference() === "light"}>
            <Sun />
          </Match>
          <Match when={themePreference() === "dark"}>
            <Moon />
          </Match>
        </Switch>
      </IconButton>
    </Tooltip>
  );
};
