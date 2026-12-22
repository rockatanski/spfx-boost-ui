import React from 'react';

import {
    IPropertyPaneField,
} from '@microsoft/sp-property-pane';

import { CustomPropertyPaneBuilder } from './CustomPropertyPaneBuilder';
import { CustomPropertyPaneComponent } from './CustomPropertyPane.types';

/**
 * Helper method to create a Custom PropertyPane component.
 */
export function CustomPropertyPane<T>(targetProperty: string, properties: T & {key: string}, component: React.FC<T & CustomPropertyPaneComponent> | React.ComponentClass<T & CustomPropertyPaneComponent, any>): IPropertyPaneField<T> {
    return new CustomPropertyPaneBuilder<T>(targetProperty, {
        ...properties,
        onRender: null,
        onDispose: null
    }, component);
}