import { Icon } from '../../../src/icon';
import { Upload, UploadFile } from '../../../src/upload';
import type { KendoUploadFileProps, KendoUploadProps } from '../../../src/upload';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './upload.css';

type UploadStatus = NonNullable<KendoUploadProps['status']>;
type UploadFileStatus = NonNullable<KendoUploadFileProps['status']>;

interface DropZoneVariant {
    label: string;
    status: UploadStatus;
    disabled?: boolean;
}

interface FileVariant {
    label: string;
    uploadStatus: UploadStatus;
    fileStatus: UploadFileStatus;
    validationMsg?: string;
}

const dropZoneVariants: DropZoneVariant[] = [
    { status: 'upload', label: 'Empty' },
    { status: 'uploading', label: 'Uploading' },
    { status: 'done', label: 'Successful Upload' },
    { status: 'failed', label: 'Failed Upload' },
    { status: 'upload', label: 'Empty Disabled', disabled: true },
];

const uploadFileVariants: FileVariant[] = [
    {
        label: 'Uploading',
        uploadStatus: 'uploading',
        fileStatus: 'progress',
    },
    {
        label: 'Successful Upload',
        uploadStatus: 'done',
        fileStatus: 'success',
        validationMsg: 'File(s) Successfully Uploaded.',
    },
    {
        label: 'Failed upload',
        uploadStatus: 'failed',
        fileStatus: 'error',
        validationMsg: 'File(s) Failed To Upload.',
    },
];

function UploadFileRow({
    status,
    variant,
    validationMsg,
    instance = false,
}: {
    status: UploadFileStatus;
    variant: string;
    validationMsg?: string;
    instance?: boolean;
}) {
    return (
        <UploadFile
            status={status}
            progress={status === 'progress' ? '28' : undefined}
            name="Document.txt"
            icon="file-pdf"
            size={status === 'progress' ? '225.68 KB' : undefined}
            validationMsg={validationMsg}
            {...(instance ? {
                'data-figma-instance': 'Upload File(s)',
                'data-figma-instance-variant': `Status=${variant}`,
                'data-figma-name': 'Upload File(s)',
            } : {})}
        />
    );
}

function ExternalDropZoneExamples() {
    return (
        <ComponentSet name="ExternalDropZone" layout="column" gap={24}>
            {dropZoneVariants.map(({ status, label, disabled }) => (
                <Example key={label} label={label}>
                    <Upload
                        async
                        status={status}
                        disabled={disabled}
                        data-figma-component="ExternalDropZone"
                        data-figma-variant={`Status=${label}`}
                        data-figma-name="ExternalDropZone"
                        style={{ width: 600 }}
                    />
                </Example>
            ))}
        </ComponentSet>
    );
}

function UploadFileExamples() {
    return (
        <ComponentSet name="Upload File(s)" layout="column" gap={24}>
            {uploadFileVariants.map(({ label, uploadStatus, fileStatus, validationMsg }) => (
                <Example key={label} label={label}>
                    <Upload
                        async
                        status={uploadStatus}
                        data-figma-component="Upload File(s)"
                        data-figma-variant={`Status=${label}`}
                        data-figma-name="Upload File(s)"
                        data-figma-component-part=".k-file"
                        style={{ width: 600 }}
                    >
                        <UploadFileRow key={label} status={fileStatus} variant={label} validationMsg={validationMsg} />
                    </Upload>
                </Example>
            ))}
        </ComponentSet>
    );
}

function UploadExamples() {
    return (
        <ComponentSet name="Upload" layout="column" gap={24}>
            <Example label="Single File Upload">
                <Upload
                    async
                    status="uploading"
                    data-figma-component="Upload"
                    data-figma-variant="Upload=Single"
                    style={{ width: 600 }}
                >
                    <UploadFileRow key="Uploading" status="progress" variant="Uploading" instance />
                </Upload>
            </Example>
            <Example label="Multiple Files Upload">
                <Upload
                    async
                    status="uploading"
                    data-figma-component="Upload"
                    data-figma-variant="Upload=Multiple"
                    style={{ width: 600 }}
                >
                    <UploadFileRow key="Failed upload" status="error" variant="Failed upload" validationMsg="File(s) Failed To Upload." instance />
                    <UploadFileRow key="Successful Upload" status="success" variant="Successful Upload" validationMsg="File(s) Successfully Uploaded." instance />
                    <UploadFileRow key="Uploading" status="progress" variant="Uploading" instance />
                </Upload>
            </Example>
        </ComponentSet>
    );
}

function DragAndDropExample() {
    return (
        <Example label="Drag & Drop">
            <Column name="Drag and drop specimens" gap={24}>
                <Frame
                    name="Drop Zone - Inner"
                    layout="column"
                    gap={24}
                    align="center"
                    style={{
                        boxSizing: 'border-box',
                        width: 745,
                        height: 208,
                        padding: 24,
                        border: '1px solid var(--kendo-color-border)',
                        borderRadius: 16,
                        background: 'var(--kendo-color-app-surface)',
                    }}
                >
                    <Icon
                        icon="upload"
                        size="xxxlarge"
                        data-figma-name="Upload Icon"
                        style={{ width: 48, height: 48, color: 'var(--kendo-color-subtle)' }}
                    />
                    <Column
                        name="Hint"
                        gap={8}
                        align="center"
                        style={{ width: '100%', fontFamily: 'Inter, sans-serif', textAlign: 'center' }}
                    >
                        <div
                            data-figma-name="Drag And Drop Files Here To Upload."
                            style={{ color: 'var(--kendo-color-on-app-surface)', fontSize: 14, lineHeight: '22px' }}
                        >
                            Drag And Drop Files Here To Upload.
                        </div>
                        <div
                            data-figma-name="Only JPEG, PNG And SVG Files Are Allowed."
                            style={{ color: 'var(--kendo-color-subtle)', fontSize: 12, lineHeight: '20px' }}
                        >
                            Only JPEG, PNG And SVG Files Are Allowed.
                        </div>
                    </Column>
                </Frame>
                <Upload
                    async
                    status="upload"
                    data-figma-instance="ExternalDropZone"
                    data-figma-instance-variant="Status=Empty"
                    data-figma-name="ExternalDropZone"
                    style={{ width: 745 }}
                />
                <Upload
                    async
                    status="upload"
                    hover
                    data-figma-instance="ExternalDropZone"
                    data-figma-instance-variant="Status=Empty"
                    data-figma-name="ExternalDropZone"
                    style={{ width: 745 }}
                />
            </Column>
        </Example>
    );
}

export default function UploadFigmaPage() {
    return (
        <Page name="Upload page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Header illustration placeholder"
                            aria-hidden="true"
                            style={{
                                width: 496.923,
                                height: 266,
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">Upload</h1>
                            <Row
                                name="Documentation"
                                gap={8}
                                align="center"
                                style={{
                                    height: 28,
                                    color: 'var(--kendo-color-secondary)',
                                    fontSize: 20,
                                    lineHeight: '28px',
                                    textDecoration: 'underline',
                                    textTransform: 'uppercase',
                                }}
                            >
                                <Frame
                                    name="Documentation icon frame"
                                    align="center"
                                    style={{ width: 24, height: 24, justifyContent: 'center' }}
                                >
                                    <Icon
                                        icon="hyperlink-open"
                                        size="large"
                                        data-figma-name="Icon"
                                        style={{ width: 24, height: 24, color: 'var(--kendo-color-secondary)' }}
                                    />
                                </Frame>
                                <span data-figma-name="Label" data-figma-text="DOCUMENTATION">Documentation</span>
                            </Row>
                            <p data-figma-name="Description">
                                The Upload component allows users to transfer files from their devices to a web application by displaying progress and supporting various formats.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <LayoutGrid name="Upload examples" columns={2} gap={64}>
                <Column name="Drop zones and file statuses" gap={64}>
                    <ExternalDropZoneExamples />
                    <UploadFileExamples />
                </Column>
                <Column name="Upload and drag-and-drop examples" gap={64}>
                    <UploadExamples />
                    <DragAndDropExample />
                </Column>
            </LayoutGrid>
        </Page>
    );
}
