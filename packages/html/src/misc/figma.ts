export function figmaOptionLabel(value: string) {
    return value === 'xsmall' ? 'Extra Small' : value.charAt(0).toUpperCase() + value.slice(1);
}
