import { getFileExtension } from '@/utilities'

/**
 * File type groups that can be used in "accept" instead of single extensions
 */
export const SP_FILE_PICKER_TYPES = {
    image: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg', 'webp', 'tif', 'tiff', 'heic'],
    video: ['mp4', 'mov', 'wmv', 'avi', 'mkv', 'webm', 'm4v'],
    audio: ['mp3', 'wav', 'm4a', 'wma', 'aac', 'ogg'],
    pdf: ['pdf'],
    word: ['doc', 'docx', 'docm', 'dot', 'dotx', 'rtf', 'odt'],
    excel: ['xls', 'xlsx', 'xlsm', 'xlsb', 'csv', 'ods'],
    powerpoint: ['ppt', 'pptx', 'pptm', 'pps', 'ppsx', 'odp'],
    office: [] as string[],
    text: ['txt', 'md', 'json', 'xml', 'log'],
    archive: ['zip', '7z', 'rar', 'tar', 'gz'],
}

SP_FILE_PICKER_TYPES.office = [...SP_FILE_PICKER_TYPES.word, ...SP_FILE_PICKER_TYPES.excel, ...SP_FILE_PICKER_TYPES.powerpoint]

export type SpFilePickerFileType = keyof typeof SP_FILE_PICKER_TYPES

/**
 * Normalizes "accept" to lowercase extensions without dot:
 * ['image', '.PDF', 'jpeg', 'image/*'] -> ['jpg', 'jpeg', 'png', ..., 'pdf']
 */
export const getAcceptedExtensions = (accept?: (SpFilePickerFileType | string)[]): string[] => {
    const extensions = (accept ?? []).flatMap(entry => {
        const value = String(entry ?? '').trim().toLowerCase().replace(/^\./, '').replace(/\/\*$/, '')

        return SP_FILE_PICKER_TYPES[value as SpFilePickerFileType] ?? (value ? [value] : [])
    })

    return Array.from(new Set(extensions))
}

/**
 * No accepted extensions = all files are allowed
 */
export const isSpFileAccepted = (fileName: string, acceptedExtensions: string[]): boolean =>
    acceptedExtensions.length === 0 || acceptedExtensions.includes((getFileExtension(fileName) ?? '').toLowerCase())
