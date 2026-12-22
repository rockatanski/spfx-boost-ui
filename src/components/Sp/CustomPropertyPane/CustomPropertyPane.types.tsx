import { SpWebContext } from '@/services';

export type CustomPropertyPaneComponent = {
    key: string;
    context?: SpWebContext; // eslint-disable-line @typescript-eslint/no-explicit-any
    onChange?: (targetProperty: string, value: any) => void; // eslint-disable-line @typescript-eslint/no-explicit-any
}