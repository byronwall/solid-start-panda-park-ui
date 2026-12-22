import { AbsoluteCenterDemo } from "./absolute-center";
import { AccordionDemo } from "./accordion";
import { AlertDemo } from "./alert";
import { AvatarDemo } from "./avatar";
import { BadgeDemo } from "./badge";
import { ButtonDemo } from "./button";
import { CardDemo } from "./card";
import { CheckboxDemo } from "./checkbox";
import { CloseButtonDemo } from "./close-button";
import { CodeDemo } from "./code";
import { CollapsibleDemo } from "./collapsible";
import { ComboboxDemo } from "./combobox";
import { DisplayValueDemo } from "./display-value";
import { DialogDemo } from "./dialog";
import { DrawerDemo } from "./drawer";
import { EditableDemo } from "./editable";
import { FieldDemo } from "./field";
import { FileUploadDemo } from "./file-upload";
import { GroupDemo } from "./group";
import { HeadingDemo } from "./heading";
import { HoverCardDemo } from "./hover-card";
import { IconDemo } from "./icon";
import { IconButtonDemo } from "./icon-button";
import { InputDemo } from "./input";
import { KbdDemo } from "./kbd";
import { LinkDemo } from "./link";
import { MenuDemo } from "./menu";
import { PopoverDemo } from "./popover";
import { ProgressDemo } from "./progress";
import { RowListDemo } from "./row-list";
import { ScrollAreaDemo } from "./scroll-area";
import { SegmentGroupDemo } from "./segment-group";
import { SelectDemo } from "./select";
import { SkeletonDemo } from "./skeleton";
import { SimpleDialogDemo } from "./simple-dialog";
import { SimplePopoverDemo } from "./simple-popover";
import { SimpleSelectDemo } from "./simple-select";
import { SpinnerDemo } from "./spinner";
import { SplitterDemo } from "./splitter";
import { SwitchRecipeDemo } from "./switch";
import { TableDemo } from "./table";
import { TabsDemo } from "./tabs";
import { TextDemo } from "./text";
import { TextareaDemo } from "./textarea";
import { ToastDemo } from "./toast";
import { ToggleGroupDemo } from "./toggle-group";
import { TooltipDemo } from "./tooltip";

import { OwnPartsDemo } from "~/ui/demo";
import type { Component } from "solid-js";
import { Dynamic } from "solid-js/web";

export interface DemoComponentProps {
  variantProps?: Record<string, string>;
}

export const DEMO_COMPONENTS: Partial<
  Record<string, Component<DemoComponentProps>>
> = {
  absoluteCenter: AbsoluteCenterDemo,
  accordion: AccordionDemo,
  alert: AlertDemo,
  avatar: AvatarDemo,
  badge: BadgeDemo,
  button: ButtonDemo,
  card: CardDemo,
  checkbox: CheckboxDemo,
  closeButton: CloseButtonDemo,
  code: CodeDemo,
  collapsible: CollapsibleDemo,
  combobox: ComboboxDemo,
  displayValue: DisplayValueDemo,
  dialog: DialogDemo,
  drawer: DrawerDemo,
  editable: EditableDemo,
  field: FieldDemo,
  fileUpload: FileUploadDemo,
  group: GroupDemo,
  heading: HeadingDemo,
  hoverCard: HoverCardDemo,
  icon: IconDemo,
  iconButton: IconButtonDemo,
  input: InputDemo,
  kbd: KbdDemo,
  link: LinkDemo,
  menu: MenuDemo,
  ownParts: OwnPartsDemo,
  popover: PopoverDemo,
  progress: ProgressDemo,
  rowList: RowListDemo,
  scrollArea: ScrollAreaDemo,
  segmentGroup: SegmentGroupDemo,
  select: SelectDemo,
  skeleton: SkeletonDemo,
  simpleDialog: SimpleDialogDemo,
  simplePopover: SimplePopoverDemo,
  simpleSelect: SimpleSelectDemo,
  spinner: SpinnerDemo,
  splitter: SplitterDemo,
  switch: SwitchRecipeDemo,
  switchRecipe: SwitchRecipeDemo,
  table: TableDemo,
  tabs: TabsDemo,
  text: TextDemo,
  textarea: TextareaDemo,
  toast: ToastDemo,
  toggleGroup: ToggleGroupDemo,
  tooltip: TooltipDemo,
};

type RenderDemoComponentProps = DemoComponentProps & {
  demoKey: string;
};

export const RenderDemoComponent = (props: RenderDemoComponentProps) => (
  <Dynamic component={DEMO_COMPONENTS[props.demoKey]} variantProps={props.variantProps} />
);
