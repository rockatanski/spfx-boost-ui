import { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'


export type LoopScrollSlots = {
    root: NonNullable<Slot<'div'>>;
}

export type LoopScrollProps = Omit<ComponentProps<Partial<LoopScrollSlots>>, 'children'> & {
    /**
     * How many copies of the content should be rendered
     * Be careful with this prop, too high values can cause performance issues
     * @default 1
     */
    surroundingBackup?: number;
    /**
     * The index of the item that should be scrolled to
     * @default 0
     */
    scrollIndex?: number;
    /**
     * If true, the component will scroll to the clicked item
     * @default true
     */
    scrollOnClick?: true;
    onClickItem?: (ev: React.MouseEvent<Element> , index: number) => void;
    children?: React.ReactNode[],
}

export type LoopScrollInternalSlots = {
    content: NonNullable<Slot<'div'>>;
}

export type LoopScrollState = ComponentState<LoopScrollSlots> & 
    ComponentState<LoopScrollInternalSlots> & 
    Pick<LoopScrollProps, 'surroundingBackup'>