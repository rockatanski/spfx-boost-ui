import React from 'react';

import { Popover, Button, PopoverSurface, Input, tokens, MenuButtonProps, SplitButton, PositioningImperativeRef, Menu, MenuTrigger, MenuPopover, MenuList, MenuItem } from '@fluentui/react-components'
import { ImageRegular } from '@fluentui/react-icons'

import { ImageFormatState } from 'roosterjs-content-model-types'
import { insertImage, setImageBorder } from 'roosterjs-content-model-api'
import { useIconStyles } from './useIconStyles';

import { IconButtonProps } from './IconButtons.types';
import boostUiStrings from 'BoostUiStrings'

export type InsertImageButtonProps = IconButtonProps & {
    imageFormat?: ImageFormatState;
}

export const InsertImageButton: React.FC<InsertImageButtonProps> = ({ editor, handleChange, imageFormat, size }) => {

    const [isLinkImporterOpen, setIsLinkImporterOpen] = React.useState(false);

    const popoverTriggerButtonRef = React.useRef<HTMLButtonElement>(null);
    const popoverPositioningRef = React.useRef<PositioningImperativeRef>(null);
    React.useEffect(() => {
        if (popoverTriggerButtonRef.current) {
            popoverPositioningRef.current?.setTarget(popoverTriggerButtonRef.current);
        }
    }, [popoverPositioningRef, popoverTriggerButtonRef]);

    const imageUrlRef = React.useRef<HTMLInputElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const styles = useIconStyles();
    return (
        <>
            <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }}
                onChange={(e) => {
                    const selectedFile = Array.from(e.target.files ?? []);
                    if (selectedFile?.length) {
                        for (const file of selectedFile) {
                            const reader = new FileReader();
                            reader.readAsDataURL(file);
                            reader.onload = () => {
                                insertImage(editor, reader.result as string);
                                handleChange?.();
                            };
                        }
                        // clear the input file
                        setTimeout(() => {
                            if (fileInputRef.current) {
                                fileInputRef.current.value = "";
                            }
                        }, 2000);
                    }
                }} />

            <Menu positioning="below-end">
                <MenuTrigger disableButtonEnhancement>
                    {(triggerProps: MenuButtonProps) => (
                        <SplitButton
                        appearance="subtle"
                            menuButton={triggerProps}
                            primaryActionButton={{
                                icon: <ImageRegular className={styles.icon} />,
                                size: size,
                                onClick: () => {
                                    if (fileInputRef.current) {
                                        fileInputRef.current.click();
                                    }
                                },
                                ref: popoverTriggerButtonRef
                            }}
                        />
                    )}
                </MenuTrigger>

                <MenuPopover>
                    <MenuList>
                        <MenuItem onClick={() => setIsLinkImporterOpen(true)}>{boostUiStrings.FluentEditor.importImage}</MenuItem>
                        <MenuItem 
                            disabled={!imageFormat || imageFormat?.borderWidth === "1px"}
                            onClick={() => {
                            setImageBorder(editor, {
                                style: "solid",
                                width: "1px",
                                color: "black"
                            });
                        }}>{boostUiStrings.FluentEditor.setBorder}</MenuItem>
                        <MenuItem
                            disabled={!imageFormat || imageFormat?.borderWidth !== "1px"}
                            onClick={() => {
                                setImageBorder(editor, {
                                    style: "solid",
                                    width: "0px",
                                    color: "black"
                                });
                            }}>{boostUiStrings.FluentEditor.removeBorder}</MenuItem>
                    </MenuList>
                </MenuPopover>
            </Menu>


            <Popover trapFocus
                open={isLinkImporterOpen}
                onOpenChange={(_, data) => setIsLinkImporterOpen(data.open)}
                positioning={{ positioningRef: popoverPositioningRef }}
            >

                <PopoverSurface>
                    <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingHorizontalS }}>
                        <Input ref={imageUrlRef} type="text" placeholder={boostUiStrings.FluentEditor.imageUrl} />
                        <Button
                            size={size}
                            onClick={() => {
                                const imageUrl = imageUrlRef.current?.value
                                
                                if (imageUrl) {
                                    insertImage(editor, imageUrl)

                                    handleChange?.()

                                    if (imageUrlRef.current) {
                                        imageUrlRef.current.value = ""
                                    }
                   
                                    setIsLinkImporterOpen(false)
                                }
                            }}>{boostUiStrings.FluentEditor.loadImage}</Button>
                    </div>
                </PopoverSurface>
            </Popover>
        </>
    );
}