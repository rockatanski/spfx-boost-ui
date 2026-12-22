import React from "react"
import { createContext, ReactNode } from "react"
import { IEditor } from "roosterjs-content-model-types"

export type EditorContextType = {
    editor: IEditor | undefined
};

export const EditorContext = createContext<EditorContextType | undefined>(null);

interface EditorContextProviderProps {
    children: ReactNode;
    editor: IEditor | undefined;
}

export const EditorContextProvider: React.FC<EditorContextProviderProps> = ({ children, editor }) => {
    return (
        <EditorContext.Provider value={{ editor }}>
            {children}
        </EditorContext.Provider>
    );
};