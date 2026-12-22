import { Pencil, Pin, Trash2 } from "lucide-solid";
import { createSignal, For, type JSX } from "solid-js";
import { css } from "styled-system/css";
import { Button, IconButton, Row, Text } from "./index";

const stack = css({ display: "grid", gap: "6", maxW: "2xl" });
const section = css({ display: "grid", gap: "2" });
const line = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
});

const Section = (props: { title: string; children: JSX.Element }) => (
  <section class={section}>
    <Text as="h3" size="xs" tone="muted" weight="semibold">
      {props.title}
    </Text>
    {props.children}
  </section>
);

const VARIANTS = ["outline", "ghost", "primary", "text"] as const;
const SIZES = ["sm", "md", "lg"] as const;
const FILTERS = ["All notes", "Drafts", "Archived"];

/** Every look of the parts in this folder. */
export const OwnPartsDemo = () => {
  const [pinned, setPinned] = createSignal(true);
  const [filter, setFilter] = createSignal(FILTERS[0]);

  return (
    <div class={stack}>
      <Section title="Button">
        <For each={VARIANTS}>
          {(variant) => (
            <div class={line}>
              <Button variant={variant}>Save {variant}</Button>
              <Button variant={variant} danger>
                Delete
              </Button>
              <Button variant={variant} loading>
                Saving
              </Button>
              <Button variant={variant} disabled>
                Disabled
              </Button>
            </div>
          )}
        </For>
      </Section>
      <Section title="Sizes">
        <div class={line}>
          <For each={SIZES}>
            {(size) => <Button size={size}>Size {size}</Button>}
          </For>
        </div>
      </Section>
      <Section title="IconButton">
        <div class={line}>
          <IconButton label="Edit">
            <Pencil size={16} />
          </IconButton>
          <IconButton label="Delete" variant="outline" danger>
            <Trash2 size={16} />
          </IconButton>
          <IconButton
            label="Pin"
            selected={pinned()}
            onClick={() => setPinned(!pinned())}
          >
            <Pin size={16} />
          </IconButton>
        </div>
      </Section>
      <Section title="Row">
        <div>
          <For each={FILTERS}>
            {(name) => (
              <Row
                class={css({ py: "1" })}
                selected={filter() === name}
                onClick={() => setFilter(name)}
              >
                <Text as="span" size="sm">
                  {name}
                </Text>
              </Row>
            )}
          </For>
        </div>
      </Section>
      <Section title="Text">
        <Text size="sm">Body text, 14 on 20 px</Text>
        <Text size="xs" tone="muted">
          Meta text, 12 on 18 px, muted
        </Text>
        <Text size="xs" tone="subtle" mono>
          subtle, mono
        </Text>
        <Text size="sm" tone="danger" weight="medium">
          Danger, medium weight
        </Text>
      </Section>
    </div>
  );
};
