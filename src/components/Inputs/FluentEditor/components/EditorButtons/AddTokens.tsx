import React from 'react';

import {
  Button,
  Menu,
  MenuTrigger,
  MenuList,
  MenuItem,
  MenuPopover,
} from "@fluentui/react-components";

import { insertToken } from '../../utils/insertToken';
import { IconButtonProps } from './IconButtons.types';

export type AddTokensProps = IconButtonProps & { fontColor: string }

//ToDo: implement token insertion properly
export const AddTokens: React.FC<AddTokensProps> = (props) => {
    const {editor} = props

    return (
        <Menu positioning={{ autoSize: true }}>
            <MenuTrigger disableButtonEnhancement>
            <Button>Tokens</Button>
            </MenuTrigger>

            <MenuPopover>
            <MenuList>
                <MenuItem onClick={() => insertToken(editor, "New")}>New </MenuItem>
                <MenuItem>New Window</MenuItem>
                <MenuItem disabled>Open File</MenuItem>
                <MenuItem>Open Folder</MenuItem>
            </MenuList>
            </MenuPopover>
        </Menu>
    )
}