export const fileToArrayBuffer = async (file: File): Promise<ArrayBuffer> => {
    const buffer = await file.arrayBuffer()
    return new Int8Array(buffer).buffer
}