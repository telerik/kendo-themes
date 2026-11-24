import { Card, CardFooter, CardHeader } from '../../../src/card';
import { Icon } from '../../../src/icon';
import { Skeleton } from '../../../src/skeleton';
import { Column, Example, Page, PageHeader, Row } from '../../shared/layout';

export default function SkeletonFigmaPage() {
    return (
        <Page name="Skeleton page" gap={96}>
            <PageHeader name="Figma Header" gap={64}>
                <h1 data-figma-name="Title">Skeleton</h1>
            </PageHeader>
            <Column name="Skeleton examples" gap={64}>
                <Example label="Shape" gap={24}>
                    <Row gap={48} align="start">
                        <Example label="Text">
                            <Skeleton
                                animation={false}
                                data-figma-component="Text"
                                data-figma-variant=""
                                data-figma-name="Text"
                                style={{ width: 300, height: 20 }}
                                variant="text"
                            />
                        </Example>
                        <Example label="Circle">
                            <Skeleton
                                animation={false}
                                data-figma-component="Circle"
                                data-figma-variant=""
                                data-figma-name="Circle"
                                style={{ width: 50, height: 50 }}
                                variant="circle"
                            />
                        </Example>
                        <Example label="Rectangle">
                            <Skeleton
                                animation={false}
                                data-figma-component="Rectangle"
                                data-figma-variant=""
                                data-figma-name="Rectangle"
                                style={{ width: 300, height: 100 }}
                                variant="rect"
                            />
                        </Example>
                    </Row>
                </Example>
                <Example label="Card" gap={24}>
                    <Card
                        data-figma-component="Card Skeleton"
                        data-figma-variant=""
                        data-figma-name="Card Skeleton"
                        orientation="vertical"
                        style={{ position: 'relative', width: 350, height: 346 }}
                    >
                        <CardHeader
                            data-figma-name="Card Header"
                            style={{ display: 'flex', alignItems: 'center', gap: 16, height: 77 }}
                        >
                            <Skeleton
                                animation={false}
                                data-figma-name="Circle"
                                style={{ width: 45, height: 45, flex: '0 0 45px' }}
                                variant="circle"
                            />
                            <div
                                data-figma-name="Title and Subtitle"
                                style={{ position: 'relative', width: 255, height: 39, flex: '1 1 auto' }}
                            >
                                <Skeleton
                                    animation={false}
                                    data-figma-name="Text"
                                    style={{ position: 'absolute', top: -4, left: 0, width: 255, height: 20 }}
                                    variant="text"
                                />
                                <Skeleton
                                    animation={false}
                                    data-figma-name="Text"
                                    style={{ position: 'absolute', top: 23, left: 0, width: 102, height: 20 }}
                                    variant="text"
                                />
                            </div>
                        </CardHeader>
                        <Skeleton
                            animation={false}
                            data-figma-name="Rectangle"
                            style={{ width: '100%', height: 223, flex: '0 0 223px' }}
                            variant="rect"
                        />
                        <CardFooter
                            data-figma-name="Card Footer"
                            style={{ position: 'relative', height: 44, flex: '0 0 44px' }}
                        >
                            <Skeleton
                                animation={false}
                                data-figma-name="Text"
                                style={{ position: 'absolute', top: 12, left: 16, width: 316, height: 20 }}
                                variant="text"
                            />
                        </CardFooter>
                        <Icon
                            data-figma-name="image"
                            icon="image"
                            size="xxxlarge"
                            style={{ position: 'absolute', left: 138, top: 147, width: 72, height: 72 }}
                            variant="outline"
                        />
                    </Card>
                </Example>
            </Column>
        </Page>
    );
}
