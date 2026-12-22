import React from 'react';

import { Popover, Button, PopoverSurface, Input, tokens, Checkbox, useId, PositioningImperativeRef, SplitButton, MenuPopover, Menu, MenuTrigger, MenuButtonProps, MenuList, MenuItem } from '@fluentui/react-components';
import { LinkDismissRegular, LinkRegular } from '@fluentui/react-icons';

import { useIconStyles } from './useIconStyles';

import { insertLink, removeLink } from 'roosterjs-content-model-api';
import { IconButtonProps } from './IconButtons.types';
import boostUiStrings from 'BoostUiStrings'

export type InsertLinkButtonProps = IconButtonProps & {
    canUnlink?: boolean;
}

export const InsertLinkButton: React.FC<InsertLinkButtonProps> = ({ editor, canUnlink, handleChange, size }) => {

    const [isLinkEditorOpen, setIsLinkEditorOpen] = React.useState<boolean>(false);

    // const [link, setLink] = React.useState<string>("");
    // const [altText, setAltText] = React.useState<string>("");
    // const [title, setTitle] = React.useState<string>("");
    // const [inNewWindow, setInNewWindow] = React.useState<boolean>(true);

    const linkRef = React.useRef<HTMLInputElement>(null);
    const altTextRef = React.useRef<HTMLInputElement>(null);
    const titleRef = React.useRef<HTMLInputElement>(null);
    const inNewWindowRef = React.useRef<HTMLInputElement>(null);

    const id = useId("link");

    const popoverTriggerButtonRef = React.useRef<HTMLButtonElement>(null);
    const popoverPositioningRef = React.useRef<PositioningImperativeRef>(null);
    React.useEffect(() => {
        if (popoverTriggerButtonRef.current) {
            popoverPositioningRef.current?.setTarget(popoverTriggerButtonRef.current);
        }
    }, [popoverPositioningRef, popoverTriggerButtonRef]);

    const styles = useIconStyles();
    return (
        <>
            <Popover trapFocus
                positioning={{ positioningRef: popoverPositioningRef }}
                open={isLinkEditorOpen}
                onOpenChange={(_, data) => setIsLinkEditorOpen(data.open)}
            >
                <PopoverSurface>
                    <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingHorizontalS }}>
                        <Input size={"small"} type={"url"} placeholder={boostUiStrings.FluentEditor.link} ref={linkRef} />
                        <Input size={"small"} placeholder={boostUiStrings.FluentEditor.altText} ref={altTextRef} />
                        <Input size={"small"} placeholder={boostUiStrings.FluentEditor.displayText} ref={titleRef} />
                        <Checkbox id={id} defaultChecked={true} ref={inNewWindowRef} label={boostUiStrings.FluentEditor.openInNewTab} />
                        <Button
                            appearance="subtle"
                            onClick={() => {
                                const link = linkRef.current?.value;
                                const altText = altTextRef.current?.value;
                                const title = titleRef.current?.value;
                                const inNewWindow = inNewWindowRef.current?.checked;
                                if (link) {
                                    insertLink(editor, link, altText, title, inNewWindow ? "_blank" : undefined);
                                    handleChange?.();

                                    // clear the input fields
                                    if (linkRef.current) linkRef.current.value = "";
                                    if (altTextRef.current) altTextRef.current.value = "";
                                    if (titleRef.current) titleRef.current.value = "";
                                    if (inNewWindowRef.current) inNewWindowRef.current.checked = true;

                                    setIsLinkEditorOpen(false);
                                }
                            }}
                            size={size}
                        >
                            {boostUiStrings.FluentEditor.insertLink}
                        </Button>
                    </div>
                </PopoverSurface>
            </Popover>
            <Menu positioning="above">
                <MenuTrigger disableButtonEnhancement>
                    {(triggerProps: MenuButtonProps) => (
                        <SplitButton
                            appearance="subtle"
                            menuButton={triggerProps}
                            primaryActionButton={{
                                ref: popoverTriggerButtonRef,
                                icon: <LinkRegular className={styles.icon} />,
                                size: size,
                                onClick: () => setIsLinkEditorOpen(true)
                            }}
                        />
                    )}
                </MenuTrigger>

                <MenuPopover>
                    <MenuList>
                        <MenuItem
                            onClick={() => {
                                removeLink(editor);
                                handleChange?.();
                            }}
                            icon={<LinkDismissRegular />}
                            disabled={!canUnlink}
                        >
                            {boostUiStrings.FluentEditor.removeLink}
                        </MenuItem>
                    </MenuList>
                </MenuPopover>
            </Menu>
        </>
    )
}