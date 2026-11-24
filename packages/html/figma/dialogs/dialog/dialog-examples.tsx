import type { CSSProperties } from 'react';
import { Button } from '../../../src/button';
import { Dialog } from '../../../src/dialog';

type DialogPlaceholderContentProps = {
    text: string;
    instance?: string;
    standalone?: boolean;
    textColor?: '--kendo-color-subtle' | '--kendo-color-on-app-surface';
    style?: CSSProperties;
};

export function DialogPlaceholderContent({
    text,
    instance,
    standalone = false,
    textColor = '--kendo-color-subtle',
    style,
}: DialogPlaceholderContentProps) {
    return (
        <div
            className="dialog-placeholder-content"
            data-figma-name="_Base Placeholder"
            {...(instance ? { 'data-figma-instance': instance } : {})}
            {...(standalone ? { 'data-figma-component': '_Base Placeholder' } : {})}
            style={style}
        >
            <span
                data-figma-name="Content"
                data-figma-text="Text"
                data-figma-color={textColor}
                style={{ color: `var(${textColor})` }}
            >
                {text}
            </span>
        </div>
    );
}

export function DialogTitlebarExample() {
    return (
        <div
            className="dialog-titlebar-context"
            data-figma-component="Dialog Bar"
            data-figma-name="Dialog Bar"
        >
            <Dialog
                title="Dialog Title"
                actions={[ 'x' ]}
                modal={false}
                style={{ width: 320, height: 58 }}
                data-figma-component-part=".k-dialog-titlebar"
            />
        </div>
    );
}

export function DialogCompleteExample() {
    return (
        <div className="dialog-native-context">
            <Dialog
                title="Please confirm"
                actions={[ 'x' ]}
                modal={false}
                actionButtonsAlign="stretched"
                actionButtons={
                    <>
                        <Button
                            size="medium"
                            fillMode="solid"
                            themeColor="primary"
                            data-figma-name="Button"
                            data-figma-instance="Button"
                            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Primary, Content=Icon & Text, State=Normal"
                        >
                            Yes
                        </Button>
                        <Button
                            size="medium"
                            fillMode="solid"
                            themeColor="base"
                            data-figma-name="Button"
                            data-figma-instance="Button"
                            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon & Text, State=Normal"
                        >
                            No
                        </Button>
                    </>
                }
                style={{ width: 320, height: 248 }}
                data-figma-component="Dialog"
                data-figma-name="Dialog"
            >
                <DialogPlaceholderContent
                    text="Are you sure you want to continue?"
                    instance="_Base Placeholder"
                    textColor="--kendo-color-on-app-surface"
                />
            </Dialog>
        </div>
    );
}
