import { IEditor } from "roosterjs-content-model-types";

export type IconButtonProps = {
  editor: IEditor;
  handleChange: () => void;
  size?: 'small' | 'medium' | 'large';
  tooltipShowDelay?: number;
}
