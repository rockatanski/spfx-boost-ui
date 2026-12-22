import React from 'react';
import ReactDOM from 'react-dom';

import {
    IPropertyPaneField,
    PropertyPaneFieldType
} from '@microsoft/sp-property-pane';

import { SpWebContext, SpContextProvider, SpFluentProvider } from '@/services';

export class CustomPropertyPaneBuilder<T> implements IPropertyPaneField<T> {
    public targetProperty: string;
    public type: PropertyPaneFieldType = PropertyPaneFieldType.Custom;
    public properties: any;
    public component: React.FC<any> | React.ComponentClass<any, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
    
    private _onChangeCallback: (targetProperty?: string, newValue?: any) => void; // eslint-disable-line @typescript-eslint/no-explicit-any

    public constructor(_targetProperty: string, _properties: any, component: React.FC<any> | React.ComponentClass<any, any> = null) { // eslint-disable-line @typescript-eslint/no-explicit-any
        this.targetProperty = _targetProperty;
        this.properties = _properties;
        this.component = component;

        this.properties.onRender = this._render.bind(this);
        this.properties.onDispose = this._dispose.bind(this);
    }

    private _render(elem: HTMLElement, context?: SpWebContext, changeCallback?: (targetProperty?: string, newValue?: any) => void): void { // eslint-disable-line @typescript-eslint/no-explicit-any

        const { component, ...props} = this.properties; // eslint-disable-line @typescript-eslint/no-explicit-any

        // context passed in the properties (this.context of the web part) wins over the one of the property pane
        const spContext: SpWebContext = props.context ?? context;

        const field = React.createElement(this.component, {
            ...props,
            context: spContext,
            onChange: this._onChange.bind(this)
        });

        // the property pane is rendered outside of the web part: provide Fluent UI v9 and the SharePoint context again,
        // so Boost UI components (SpListSelect, SpPeoplePicker, ...) work inside the field
        const element = (
            <SpFluentProvider id={`pp-${this.targetProperty}`} isDarkTheme={props.isDarkTheme} theme={props.fluentTheme}>
                {spContext?.pageContext
                    ? <SpContextProvider context={spContext} web={spContext.pageContext.web.absoluteUrl}>{field}</SpContextProvider>
                    : field}
            </SpFluentProvider>
        );

        ReactDOM.render(element, elem);

        if (changeCallback) {
            this._onChangeCallback = changeCallback;
        }
    }

    private _dispose(elem: HTMLElement): void {
        ReactDOM.unmountComponentAtNode(elem);
    }

    private _onChange(targetProperty: string, value: boolean): void {
        if (this._onChangeCallback) {
            this._onChangeCallback(targetProperty, value);
        }
    }
}