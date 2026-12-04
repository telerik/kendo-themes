import './window.css';
import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import { Window } from '../../../src/window';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';
import { buttonIcon } from '../../buttons/button/button-examples';

const windowCopy = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut facilisis hac neque, sapien orci. Dignissim pulvinar commodo lorem pellentesque ornare dictum egestas feugiat fringilla. Proin facilisis mattis sed accumsan orci velit eget. Eget eu convallis enim volutpat odio nec pulvinar dolor cum. Turpis volutpat hendrerit consequat, facilisi id. Duis eget volutpat eu volutpat malesuada integer egestas. Sapien ipsum id ultricies vel lorem. Tempor elit mi at in tellus diam tellus, vitae. Nisl, dictumst et eros, pellentesque.
Morbi scelerisque aliquam scelerisque laoreet lectus. Purus consequat quam turpis velit in cras facilisi erat dictum. A pretium viverra turpis faucibus. Ut lectus consequat ut vitae, lectus massa nisi.
Tellus sapien, egestas volutpat amet rhoncus cras habitant. Mi sit eget eu pretium mollis faucibus ornare non risus. Tortor amet ut vel in urna pellentesque eget posuere. Convallis laoreet et feugiat amet, id id platea nam egestas. Ac in turpis venenatis ut ipsum nec. Sollicitudin auctor neque non, massa egestas facilisis auctor.
Eu nibh feugiat hendrerit rhoncus proin hac nunc gravida. Nibh elementum sed aliquam etiam elit in. Laoreet quis dignissim id et amet pellentesque integer laoreet. Id semper venenatis lorem quis mattis. Etiam nulla a lacus, amet vitae lectus. Quam cras interdum tellus id facilisi tortor. Varius bibendum elementum, magnis mattis. Penatibus tincidunt sed habitant in arcu nibh metus eget. At lorem eget facilisis mauris diam quam molestie molestie faucibus.
In proin tellus mauris imperdiet leo nec, aenean. Adipiscing nulla tellus sit ultricies enim. Luctus elementum sit turpis urna, malesuada. Commodo egestas sem tellus dui est. Placerat a diam sit tortor quisque. Tempus, congue diam aliquet rhoncus donec ut convallis cras. Sem id lectus vitae amet. Fames diam faucibus in tellus metus vitae sit enim. Pretium adipiscing non fermentum vulputate.
Sed cursus sit cursus volutpat sed lacinia. Malesuada a, mi purus pellentesque ornare mauris sit. Tincidunt et, donec consectetur risus consequat, cursus vestibulum, in feugiat. Purus viverra quis et quam venenatis. Elit at suspendisse porta aliquam a.
Dolor elementum ullamcorper nam erat rhoncus. Sit quam vulputate quis aliquet ut ante. Dignissim imperdiet nisi, in fames tortor, ullamcorper elit consequat faucibus. Eu, morbi senectus porttitor enim fringilla nisi quam ridiculus egestas. In elit lorem eget arcu, non accumsan vel. Tempus, turpis pellentesque vulputate ac turpis diam ac duis enim. Faucibus vel duis id in donec id commodo. Elementum egestas commodo viverra fusce tellus. Morbi enim malesuada vitae, leo posuere lectus leo sed. Ultrices adipiscing rhoncus viverra vel id ullamcorper. Facilisi elit ac nunc et pellentesque laoreet tempus. Morbi natoque lobortis tellus dui velit pretium penatibus. Neque, consectetur purus posuere dui. Lorem condimentum et lectus lectus. Non commodo nunc eu turpis condimentum non volutpat, aliquam.`;

const actions = [ 'window-minimize', 'window', 'x' ];
const restoreActions = [ 'window', 'x' ];
const actionButtons = (
    <>
        <Button
            icon={buttonIcon('Icon Before', false, 'check')}
            fillMode="solid"
            themeColor="primary"
            data-figma-instance="Button"
            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Primary, Content=Icon & Text, State=Normal"
            data-figma-name="Button"
        >
            Update
        </Button>
        <Button
            icon={buttonIcon('Icon Before', false, 'cancel')}
            fillMode="solid"
            data-figma-instance="Button"
            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon & Text, State=Normal"
            data-figma-name="Button"
        >
            Cancel
        </Button>
    </>
);

const windowStates = [
    { state: 'Normal', width: 760, height: 205, actions },
    { state: 'Focus', width: 760, height: 205, actions, className: 'k-focus' },
    { state: 'Minimized', width: 760, height: 60, actions: restoreActions, minimized: true },
    { state: 'Maximized', width: 980, height: 203, actions: restoreActions, className: 'k-window-maximized' },
];

export default function WindowFigmaPage() {
    return (
        <Page name="Window page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-instance="Figma Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="Window schematic placeholder"
                        align="center"
                        style={{
                            width: 496.923,
                            height: 266,
                            boxSizing: 'border-box',
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Window</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/dialogs/window/"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                width: 'fit-content',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                size="small"
                                data-figma-name="hyperlink-open"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                                data-figma-swap="Instance"
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </a>
                        <p data-figma-name="Description">
                            The Window component provides a movable and resizable container for displaying temporary or additional content in a separate window on the screen.
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt 50%"
                    data-figma-stroke-weight="2"
                    data-figma-stretch=""
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <Frame name="Window examples" gap={64} align="start">
                <ComponentSet name="Window" layout="column" gap={32} padding={24}>
                    {windowStates.map(({ state, width, height, actions: windowActions, minimized, className }) => (
                        <Example key={state} label={state}>
                            <Window
                                title="Window Title"
                                actions={windowActions}
                                minimized={minimized}
                                className={className}
                                style={{ position: 'relative', width, height }}
                                data-figma-name="Window"
                                data-figma-component="Window"
                                data-figma-variant={`State=${state}`}
                                {...(state === 'Minimized' ? {} : { actionButtons })}
                            >
                                <span style={{ whiteSpace: 'pre-line' }}>{windowCopy}</span>
                            </Window>
                        </Example>
                    ))}
                </ComponentSet>

                <Example label="Window Bar">
                    <Window
                        title="Window Title"
                        actions={actions}
                        minimized
                        style={{ position: 'relative', width: 760 }}
                        data-figma-name="Window Bar / Light"
                        data-figma-component-part=".k-window-titlebar"
                    />
                </Example>
            </Frame>
        </Page>
    );
}
