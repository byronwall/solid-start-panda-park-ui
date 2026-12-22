import { Monitor, Moon, Sun } from "lucide-solid";
import { Match, Switch, onMount } from "solid-js";
import { IconButton } from "~/ui";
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
    <IconButton label={label()} onClick={cycleThemePreference}>
      <Switch fallback={<Monitor size={16} />}>
        <Match when={themePreference() === "light"}>
          <Sun size={16} />
        </Match>
        <Match when={themePreference() === "dark"}>
          <Moon size={16} />
        </Match>
      </Switch>
    </IconButton>
  );
};
